// Dead Block: shared keyboard/mouse/touch input. No synthetic keyboard events.
window.deadblockBoot?.initializing();
const coarseTouch = () => navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches;
let qualityMode = coarseTouch() ? 'low' : 'standard';
const qualityListeners = new Set();
export const quality = {
  get mode() { return qualityMode; },
  get effectiveDpr() { return Math.min(window.devicePixelRatio || 1, qualityMode === 'low' ? 1 : 2); },
  get shadows() { return qualityMode === 'standard'; },
  setMode(mode) {
    if (!['low', 'standard'].includes(mode)) return;
    qualityMode = mode;
    for (const listener of qualityListeners) listener();
  },
  onChange(listener) { qualityListeners.add(listener); return () => qualityListeners.delete(listener); },
  getState() { return { mode: qualityMode, dpr: this.effectiveDpr, shadows: this.shadows }; }
};
export const viewport = {
  get() {
    const v = window.visualViewport;
    return { width: Math.round(v?.width || innerWidth), height: Math.round(v?.height || innerHeight), left: v?.offsetLeft || 0, top: v?.offsetTop || 0 };
  }
};

export function createMobileControls({ game, ui, renderer, camera }) {
  const $ = selector => document.querySelector(selector);
  const body = document.body;
  const canvas = $('#game');
  const player = game.player;
  let mode = coarseTouch() ? 'touch' : 'pc';
  let manualMode = false;
  let focused = !document.hidden;
  let toolsOpen = false;
  let previousModal = false;
  let previousDead = false;
  let previousEnded = false;
  let lockSnapshot = null;
  let returnFocus = null;
  let rightDrag = false;
  let lastRelease = 'initial';
  let activeMovement = 'keyboard';
  const keys = new Set();
  const owners = new Map();
  const held = { attack: new Set(), jump: new Set(), sprint: new Set() };
  const moveKeys = new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','ControlLeft','ControlRight']);
  const knownKeys = new Set([...moveKeys,'Space','ShiftLeft','ShiftRight','KeyC','Digit1','Digit2','Digit3','KeyR','KeyF','KeyE','KeyH','KeyI','Tab','KeyJ','KeyM','Escape']);

  const button = (id, label, extra = '') => `<button type="button" id="${id}" ${extra}>${label}</button>`;
  const layer = document.createElement('div');
  layer.id = 'mobile-controls';
  layer.innerHTML = `
    <div id="touch-look" aria-hidden="true"></div>
    <nav id="game-tools-nav" aria-label="游戏界面">${button('open-map','地图')}${button('open-tools','工具', 'aria-haspopup="dialog"')}</nav>
    <div id="touch-play-controls">
      <div id="touch-stick" role="group" aria-label="移动摇杆"><span id="touch-stick-thumb"></span><span class="stick-caption">移动</span></div>
      ${button('touch-sprint','冲刺', 'aria-pressed="false"')}
      <div id="touch-combat">
        ${button('touch-attack','攻击', 'aria-pressed="false"')}
        ${button('touch-crouch','蹲伏', 'aria-pressed="false"')}
        ${button('touch-jump','跳跃', 'aria-pressed="false"')}
        ${button('touch-reload','换弹')}
        ${button('touch-weapon','<span id="touch-weapon-name">1 手枪 ›</span><strong id="touch-ammo">12 / 48</strong>', 'aria-label="切换武器"')}
      </div>
      ${button('touch-interact','交互', 'hidden')}
    </div>`;
  body.append(layer);
  const backdrop = document.createElement('div');
  backdrop.id = 'game-ui-backdrop';
  backdrop.hidden = true;
  body.append(backdrop);
  const tools = document.createElement('section');
  tools.id = 'mobile-tools';
  tools.className = 'game-sheet';
  tools.hidden = true;
  tools.setAttribute('role', 'dialog');
  tools.setAttribute('aria-modal', 'true');
  tools.setAttribute('aria-labelledby', 'tools-heading');
  tools.innerHTML = `<header class="sheet-heading"><h2 id="tools-heading">随身工具</h2>${button('close-tools','关闭')}</header>
    <div class="sheet-body">
      <p class="world-live-note">界面打开时，周围的危险仍在继续。</p>
      <div class="tool-actions">${button('tool-flashlight','手电 · 关', 'aria-pressed="false"')}${button('tool-medkit','医疗包 · 1')}${button('tool-inventory','背包')}${button('tool-quest','任务日志')}</div>
      <fieldset><legend>切换武器</legend><div class="tool-actions weapon-choices">${button('tool-weapon-0','1 手枪')}${button('tool-weapon-1','2 步枪')}${button('tool-weapon-2','3 撬棍')}</div></fieldset>
      <fieldset><legend>操作方式</legend><div class="tool-actions">${button('mode-pc','键鼠', 'aria-pressed="false"')}${button('mode-touch','触控', 'aria-pressed="false"')}</div></fieldset>
      <fieldset><legend>画面</legend><div class="tool-actions">${button('quality-standard','标准', 'aria-pressed="false"')}${button('quality-low','省电', 'aria-pressed="false"')}</div><p class="setting-note">省电降低分辨率并关闭实时阴影。</p></fieldset>
    </div>`;
  body.append(tools);

  // Upgrade existing business panels without replacing their content nodes.
  for (const [id, label] of [['panel-inventory','背包'], ['panel-quest','任务日志']]) {
    const panel = $('#' + id);
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-modal','true');
    panel.setAttribute('aria-label',label);
    const heading = document.createElement('header');
    heading.className = 'sheet-heading';
    const title = panel.querySelector('.panel-title');
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'panel-close'; close.textContent = '关闭';
    close.id = id + '-close'; close.setAttribute('aria-label','关闭' + label);
    heading.append(title, close);
    const content = document.createElement('div'); content.className = 'sheet-body';
    while (panel.firstChild) content.append(panel.firstChild);
    panel.append(heading, content);
    panel.querySelector('.panel-hint').textContent = '留意周围 · 关闭后继续探索';
    close.addEventListener('click', () => actions.closeUI());
  }
  const dialog = $('#dialog');
  dialog.setAttribute('role','dialog'); dialog.setAttribute('aria-modal','true');
  dialog.setAttribute('aria-labelledby','dialog-speaker');
  const dialogActions = document.createElement('div'); dialogActions.className = 'dialog-actions';
  dialogActions.innerHTML = button('dialog-continue','继续') + button('dialog-dismiss','收起对话');
  dialog.append(dialogActions);
  $('#dialog-hint').textContent = '继续阅读，或收起后再交谈';
  const mapClose = $('.sequel-map-close');
  mapClose.textContent = '关闭';
  mapClose.addEventListener('click', () => sync());

  const entry = $('#lock-overlay');
  entry.setAttribute('role','dialog'); entry.setAttribute('aria-label','进入死区');
  const start = $('#start-game');
  const entryOptions = document.createElement('div'); entryOptions.className = 'entry-mode';
  entryOptions.innerHTML = button('entry-mode-pc','键鼠') + button('entry-mode-touch','触控');
  const entryHelp = entry.querySelector('.small'); entryHelp.id = 'entry-controls-help';
  entry.querySelector('.card').append(entryOptions);
  start.addEventListener('click', event => { event.stopPropagation(); actions.enter(); });
  entry.addEventListener('pointerdown', event => {
    if (!manualMode && event.pointerType === 'touch') setMode('touch', false);
  });
  // The original entry click handler is removed in the anchored patch.
  entry.addEventListener('click', event => {
    if (event.target.closest('button')) return;
    actions.enter();
  });
  entry.addEventListener('keydown', event => {
    if (event.code === 'Enter' && event.target === entry) actions.enter();
  });

  const tracker = $('#quest-tracker');
  const trackerToggle = tracker.querySelector('.quest-tracker-toggle');
  const trackerBody = tracker.querySelector('.quest-tracker-body');
  const trackerCollapsed = { pc: tracker.classList.contains('collapsed'), touch: true };
  trackerBody.id = 'quest-tracker-details';
  trackerToggle.setAttribute('aria-controls', trackerBody.id);
  function syncTracker() {
    const collapsed = tracker.classList.contains('collapsed');
    trackerToggle.setAttribute('aria-expanded', String(!collapsed));
    trackerToggle.setAttribute('aria-label', collapsed ? '展开任务目标与距离' : '收起任务目标与距离');
    trackerToggle.textContent = mode === 'touch' ? (collapsed ? '＋' : '−') : (collapsed ? '▸' : '▾');
  }
  trackerToggle.addEventListener('click', () => {
    trackerCollapsed[mode] = tracker.classList.contains('collapsed');
    syncTracker();
  });

  function baseAllowed() { return focused && !document.hidden && game.entry.active && !game.stats.dead && !game.sequel.getState().ended; }
  function modalOpen() { return toolsOpen || ui.isModalOpen() || game.map.isOpen(); }
  function worldAllowed() { return baseAllowed() && !modalOpen(); }
  function setText(node, text) { if (node.textContent !== String(text)) node.textContent = String(text); }
  function markHeld(kind) { $('#' + ({attack:'touch-attack',jump:'touch-jump',sprint:'touch-sprint'}[kind])).setAttribute('aria-pressed',String(held[kind].size > 0)); }
  function releaseHeld(kind, owner) {
    if (!held[kind].delete(owner)) return;
    if (!held[kind].size) {
      if (kind === 'attack') game.weapons.releasePrimary();
      if (kind === 'jump') player.jumpRelease();
      if (kind === 'sprint') player.setSprintHeld(false);
    }
    markHeld(kind);
  }
  function pressHeld(kind, owner) {
    if (!worldAllowed()) return false;
    sync();
    const empty = held[kind].size === 0;
    held[kind].add(owner);
    if (empty) {
      if (kind === 'attack') game.weapons.pressPrimary();
      if (kind === 'jump') player.jumpPress();
      if (kind === 'sprint') player.setSprintHeld(true);
    }
    markHeld(kind); return true;
  }
  function releasePointer(id) {
    const owner = owners.get(id); if (!owner) return;
    owners.delete(id);
    if (owner.role === 'move') {
      player.setMoveVector(0,0); $('#touch-stick-thumb').style.transform = '';
    } else if (owner.role in held) releaseHeld(owner.role, 'pointer:' + id);
    if (owner.element.hasPointerCapture?.(id)) owner.element.releasePointerCapture(id);
  }
  function releaseAll(reason = 'manual') {
    lastRelease = reason;
    for (const id of [...owners.keys()]) releasePointer(id);
    for (const kind of Object.keys(held)) {
      for (const owner of [...held[kind]]) releaseHeld(kind, owner);
    }
    keys.clear(); player.clearHeldInput(); game.weapons.releasePrimary(); rightDrag = false;
  }
  function showTools(value) {
    toolsOpen = value; tools.hidden = !value; body.dataset.toolsOpen = String(value);
  }
  function sync() {
    const modal = modalOpen();
    const closedModal = !modal && previousModal;
    if (modal && !previousModal) {
      returnFocus = document.activeElement;
      lockSnapshot = game.entry.capture();
      releaseAll('modal');
      game.entry.releaseForModal();
    }
    previousModal = modal;
    // Synchronous: a close followed by a key/pointer in the same frame is accepted.
    player.setInputEnabled(worldAllowed());
    backdrop.hidden = !modal;
    body.dataset.gameModal = String(modal);
    body.dataset.playing = String(game.entry.active && !game.stats.dead && !game.sequel.getState().ended);
    if (!modal && lockSnapshot) {
      const snapshot = lockSnapshot; lockSnapshot = null;
      if (mode === 'pc' && baseAllowed()) game.entry.restoreFrom(snapshot);
    }
    if (closedModal) {
      if (returnFocus?.isConnected && returnFocus.getClientRects().length) returnFocus.focus({preventScroll:true});
      else canvas.focus({preventScroll:true});
      returnFocus = null;
    }
  }
  function focusSheet(element) {
    element.querySelector('button')?.focus({preventScroll:true});
  }
  function suspendDialog(feedback = false) {
    ui.suspendDialog();
    if (feedback && mode === 'pc' && baseAllowed() && game.quests.getState().dialogOpen) ui.toast('已收起，按E继续');
  }
  function closeUI({ restore = true } = {}) {
    showTools(false); ui.closePanels(); game.map.close(); suspendDialog(restore);
    if (!restore) lockSnapshot = null;
    sync();
  }
  function openPanel(name) {
    if (!baseAllowed()) return;
    releaseAll('panel');
    showTools(false); ui.suspendDialog(); game.map.close();
    ui.openPanel(name); sync();
    focusSheet($('#panel-' + name));
  }
  function setMode(next, manual = true) {
    if (!['pc','touch'].includes(next)) return;
    releaseAll('mode'); mode = next; if (manual) manualMode = true;
    body.dataset.inputMode = mode;
    tracker.classList.toggle('collapsed', trackerCollapsed[mode]);
    syncTracker();
    if (mode === 'touch') { game.entry.releaseForModal(); lockSnapshot = null; }
    setText(entryHelp, mode === 'touch' ? '左侧摇杆 移动 · 右侧拖动 视角 · 独立攻击键\n地图查看路线 · 展开任务查看目标与距离\n横屏视野更开阔，竖屏也可游玩' : 'WASD 移动 · Shift 冲刺 · 空格 跳跃 · Ctrl/C 下蹲\n1/2/3 或滚轮 切换武器 · 左键 攻击 · R 换弹 · F 手电\nE 交互 · Tab/I 背包 · J 任务 · M 地图 · H 医疗\n点击开始锁定鼠标；无法锁定时按住右键拖动视角');
    for (const id of ['mode-pc','entry-mode-pc']) $('#' + id).setAttribute('aria-pressed',String(mode === 'pc'));
    for (const id of ['mode-touch','entry-mode-touch']) $('#' + id).setAttribute('aria-pressed',String(mode === 'touch'));
    sync();
  }
  const actions = {
    enter() { if (window.deadblockBoot?.getState() !== 'ready') return; focused = true; game.entry.enter(); sync(); canvas.focus({preventScroll:true}); },
    move(x, forward) {
      sync(); if (!worldAllowed()) return false;
      activeMovement = 'touch'; player.useAnalogInput(true); player.setMoveVector(x,forward); return true;
    },
    look(dx, dy) {
      sync(); if (!worldAllowed()) return false;
      game.cameraRig.setYaw(game.cameraRig.getYaw() - dx * (mode === 'touch' ? 0.004 : 0.0022));
      game.cameraRig.setPitch(game.cameraRig.getPitch() - dy * (mode === 'touch' ? 0.004 : 0.0022)); return true;
    },
    press(kind, owner = 'api') { sync(); return pressHeld(kind, owner); },
    release(kind, owner = 'api') { releaseHeld(kind, owner); },
    crouch() { sync(); if (worldAllowed()) player.toggleCrouch(); },
    reload() { sync(); if (worldAllowed()) game.weapons.reload(); },
    switchWeapon(slot) { sync(); if (worldAllowed()) { for (const id of [...held.attack]) releaseHeld('attack',id); game.weapons.switchTo(slot); } },
    flashlight() { sync(); if (worldAllowed()) game.flashlight.toggle(); },
    medkit() { sync(); if (worldAllowed()) ui.useMedkit(); },
    interact() {
      sync(); if (!baseAllowed() || toolsOpen || ui.getState().activePanel || game.map.isOpen()) return;
      ui.interact(); ui.refreshDialog(); sync();
      if ($('#dialog').classList.contains('show')) focusSheet(dialog);
    },
    openPanel,
    closeUI,
    map() {
      if (!baseAllowed()) return;
      releaseAll('map'); showTools(false); ui.suspendDialog(); ui.closePanels();
      game.map.toggle(); sync(); if (game.map.isOpen()) focusSheet($('.sequel-map'));
    },
    tools() {
      if (!baseAllowed()) return;
      releaseAll('tools'); ui.closePanels(); ui.suspendDialog(); game.map.close();
      showTools(!toolsOpen); sync(); if (toolsOpen) focusSheet(tools);
    },
    suspendDialog() { suspendDialog(true); sync(); },
    releaseAll,
    sync
  };

  $('#open-map').addEventListener('click', actions.map);
  $('#open-tools').addEventListener('click', actions.tools);
  $('#close-tools').addEventListener('click', () => closeUI());
  backdrop.addEventListener('click', () => closeUI());
  $('#dialog-continue').addEventListener('click', actions.interact);
  $('#dialog-dismiss').addEventListener('click', actions.suspendDialog);
  $('#touch-interact').addEventListener('click', actions.interact);
  $('#touch-crouch').addEventListener('click', actions.crouch);
  $('#touch-reload').addEventListener('click', actions.reload);
  $('#touch-weapon').addEventListener('click', () => actions.switchWeapon((game.weapons.getState().active + 1) % 3));
  for (const id of ['mode-pc','entry-mode-pc']) $('#' + id).addEventListener('click',event => { event.stopPropagation(); setMode('pc'); });
  for (const id of ['mode-touch','entry-mode-touch']) $('#' + id).addEventListener('click',event => { event.stopPropagation(); setMode('touch'); });
  for (const name of ['standard','low']) $('#quality-' + name).addEventListener('click', () => quality.setMode(name));
  $('#tool-inventory').addEventListener('click', () => openPanel('inventory'));
  $('#tool-quest').addEventListener('click', () => openPanel('quest'));
  $('#tool-flashlight').addEventListener('click', () => { closeUI(); actions.flashlight(); });
  $('#tool-medkit').addEventListener('click', () => { closeUI(); actions.medkit(); });
  for (let slot = 0; slot < 3; slot++) $('#tool-weapon-' + slot).addEventListener('click', () => { closeUI(); actions.switchWeapon(slot); });
  for (const panel of [tools,dialog,$('#panel-inventory'),$('#panel-quest'),$('.sequel-map')]) {
    for (const event of ['pointerdown','mousedown','click','wheel','contextmenu']) panel.addEventListener(event,event => event.stopPropagation());
  }

  function bindPointer(element, role) {
    element.addEventListener('pointerdown', event => {
      if (mode !== 'touch' || event.pointerType === 'mouse' || !worldAllowed()) return;
      if ([...owners.values()].some(owner => owner.role === role)) return;
      event.preventDefault(); event.stopPropagation(); sync();
      const rect = element.getBoundingClientRect();
      owners.set(event.pointerId, {role,element,x:event.clientX,y:event.clientY,cx:rect.left+rect.width/2,cy:rect.top+rect.height/2});
      element.setPointerCapture(event.pointerId);
      if (role in held) pressHeld(role,'pointer:' + event.pointerId);
      if (role === 'move') updateMove(event);
    });
    element.addEventListener('pointermove',event => {
      const owner = owners.get(event.pointerId); if (!owner) return;
      event.preventDefault();
      if (role === 'move') updateMove(event);
      if (role === 'look') { actions.look(event.clientX-owner.x,event.clientY-owner.y); owner.x=event.clientX; owner.y=event.clientY; }
    });
    for (const event of ['pointerup','pointercancel','lostpointercapture']) element.addEventListener(event,event => releasePointer(event.pointerId));
    if (role in held) element.addEventListener('click', event => {
      // Keyboard/assistive activation is a short press; touch compatibility clicks do not repeat it.
      if (event.detail === 0 && !event.pointerType) { const owner='accessible:' + role; if (pressHeld(role,owner)) setTimeout(() => releaseHeld(role,owner),120); }
    });
  }
  function updateMove(event) {
    const owner=owners.get(event.pointerId); if (!owner || owner.role !== 'move') return;
    const radius=owner.element.clientWidth * 0.36;
    let x=(event.clientX-owner.cx)/radius, y=(owner.cy-event.clientY)/radius;
    const length=Math.hypot(x,y), clamped=Math.min(1,length);
    const amplitude=clamped <= 0.12 ? 0 : (clamped-0.12)/0.88;
    if (length) { x=x/length*amplitude; y=y/length*amplitude; }
    actions.move(x,y);
    $('#touch-stick-thumb').style.transform=`translate(${x*radius}px,${-y*radius}px)`;
  }
  bindPointer($('#touch-stick'),'move'); bindPointer($('#touch-look'),'look');
  bindPointer($('#touch-attack'),'attack'); bindPointer($('#touch-jump'),'jump'); bindPointer($('#touch-sprint'),'sprint');

  function keydown(event) {
    if (!knownKeys.has(event.code) || event.altKey || event.metaKey) return;
    if (event.target.matches('input,textarea,select')) return;
    if (!game.entry.active) return;
    if (event.code === 'Space' && dialog.classList.contains('show')) {
      // A focused Continue button must not turn the jump key into dialogue input.
      event.preventDefault(); return;
    }
    if (event.code === 'Space' && event.target.closest('button')) return;
    if (event.code === 'Tab' && (toolsOpen || game.map.isOpen() || dialog.classList.contains('show'))) {
      const panel=toolsOpen?tools:game.map.isOpen()?$('.sequel-map'):dialog;
      const focusable=[...panel.querySelectorAll('button:not([disabled])')].filter(element=>element.getClientRects().length);
      const index=focusable.indexOf(document.activeElement);
      focusable[(index+(event.shiftKey?-1:1)+focusable.length)%focusable.length]?.focus({preventScroll:true});
      event.preventDefault(); return;
    }
    event.preventDefault();
    if (event.repeat) return;
    sync();
    if (event.code === 'Escape') return closeUI();
    if (event.code === 'Tab' || event.code === 'KeyI') return openPanel('inventory');
    if (event.code === 'KeyJ') return openPanel('quest');
    if (event.code === 'KeyM') return actions.map();
    if (event.code === 'KeyE') return actions.interact();
    if (!worldAllowed()) return;
    keys.add(event.code);
    if (moveKeys.has(event.code)) { activeMovement='keyboard'; player.useAnalogInput(false); player.keyDown(event.code); }
    if (event.code === 'Space') pressHeld('jump','key:' + event.code);
    if (event.code.startsWith('Shift')) pressHeld('sprint','key:' + event.code);
    if (event.code === 'KeyC') actions.crouch();
    if (/^Digit[123]$/.test(event.code)) actions.switchWeapon(Number(event.code.at(-1))-1);
    if (event.code === 'KeyR') actions.reload();
    if (event.code === 'KeyF') actions.flashlight();
    if (event.code === 'KeyH') actions.medkit();
  }
  window.addEventListener('keydown',keydown);
  window.addEventListener('keyup',event => {
    keys.delete(event.code); player.keyUp(event.code);
    if (event.code === 'Space') releaseHeld('jump','key:' + event.code);
    if (event.code.startsWith('Shift')) releaseHeld('sprint','key:' + event.code);
  });
  canvas.addEventListener('mousedown',event => {
    if (mode !== 'pc') return;
    sync();
    if (event.button === 0) pressHeld('attack','mouse');
    if (event.button === 2 && worldAllowed()) { rightDrag=true; event.preventDefault(); }
  });
  window.addEventListener('mouseup',event => { if (event.button === 0) releaseHeld('attack','mouse'); if (event.button === 2) rightDrag=false; });
  document.addEventListener('mousemove',event => {
    if (mode === 'pc' && (rightDrag || document.pointerLockElement === canvas)) actions.look(event.movementX,event.movementY);
  });
  canvas.addEventListener('contextmenu',event => event.preventDefault());
  canvas.addEventListener('click',() => { if (mode === 'pc' && worldAllowed() && game.entry.mode === 'drag') game.entry.requestLock(); });
  canvas.addEventListener('wheel',event => {
    if (mode !== 'pc' || !worldAllowed()) return;
    event.preventDefault(); actions.switchWeapon(game.weapons.getState().active + (event.deltaY > 0 ? 1 : -1));
  },{passive:false});
  window.addEventListener('blur',() => { focused=false; releaseAll('blur'); sync(); });
  window.addEventListener('focus',() => { focused=true; sync(); });
  document.addEventListener('visibilitychange',() => { focused=!document.hidden; if (!focused) releaseAll('hidden'); sync(); });
  window.addEventListener('pagehide',() => { focused=false; releaseAll('pagehide'); });
  document.addEventListener('pointerdown',event => {
    if (document.hidden) return;
    focused=true;
    if (!manualMode && event.pointerType === 'touch' && mode !== 'touch') setMode('touch',false);
  },true);

  let lastViewport = '';
  function resize() {
    const size=viewport.get(), signature=JSON.stringify(size);
    if (signature !== lastViewport) { releaseAll('resize'); lastViewport=signature; }
    const style=document.documentElement.style;
    style.setProperty('--view-w',size.width+'px'); style.setProperty('--view-h',size.height+'px');
    style.setProperty('--view-left',size.left+'px'); style.setProperty('--view-top',size.top+'px');
    camera.aspect=size.width/size.height; camera.updateProjectionMatrix();
    renderer.setPixelRatio(quality.effectiveDpr); renderer.setSize(size.width,size.height,false);
    canvas.style.width=size.width+'px'; canvas.style.height=size.height+'px';
    renderer.shadowMap.enabled=quality.shadows;
  }
  window.addEventListener('resize',resize); window.addEventListener('orientationchange',() => { releaseAll('orientation'); resize(); });
  window.visualViewport?.addEventListener('resize',resize); window.visualViewport?.addEventListener('scroll',resize);
  quality.onChange(() => {
    resize();
    for (const name of ['standard','low']) $('#quality-' + name).setAttribute('aria-pressed',String(quality.mode===name));
  });
  game.player.onDeath(() => { releaseAll('death'); closeUI({restore:false}); previousDead=true; });
  game.player.onRespawn(() => { releaseAll('respawn'); closeUI({restore:false}); previousDead=false; });
  $('#ending-restart').addEventListener('click',() => { releaseAll('restart'); closeUI({restore:false}); });
  const api = {
    actions, quality, viewport,
    canPlay: worldAllowed,
    canSimulate: () => focused && !document.hidden && game.entry.active,
    get mode() { return mode; }, setMode,
    releaseAllHeldInputs: releaseAll,
    sync,
    tick() {
      const dead=game.stats.dead, ended=game.sequel.getState().ended;
      if (dead !== previousDead || ended !== previousEnded) { releaseAll(dead?'death':ended?'ended':'reset'); closeUI({restore:false}); }
      previousDead=dead; previousEnded=ended;
      sync();
      const allowed=worldAllowed();
      const touchPlaying=mode==='touch' && baseAllowed() && !modalOpen();
      $('#touch-play-controls').hidden=!touchPlaying; $('#touch-look').hidden=!touchPlaying;
      $('#game-tools-nav').hidden=!game.entry.active || dead || ended;
      const state=game.weapons.getHUD();
      setText($('#touch-weapon-name'),state.slot+' '+state.name+' ›');
      setText($('#touch-ammo'),state.reloading?'换弹中…':state.ammo+' / '+state.reserve);
      $('#touch-crouch').setAttribute('aria-pressed',String(player.getState().crouched));
      const quest=game.quests.getState(), suspended=ui.getState().dialogSuspended;
      const interaction=game.interactions.getInteraction();
      const context=$('#touch-interact');
      context.hidden=!(touchPlaying && (interaction.id || quest.dialogOpen && suspended));
      setText(context,quest.dialogOpen && suspended?'继续交谈':interaction.available?'交互 · '+interaction.label:'查看 · '+(interaction.label||'交互'));
      $('#tool-flashlight').setAttribute('aria-pressed',String(game.flashlight.getState().on));
      setText($('#tool-flashlight'),'手电 · '+(game.flashlight.getState().on?'开':'关'));
      const medkits=game.inventory.getState().items.find(item => item.id==='medkit')?.qty || 0;
      setText($('#tool-medkit'),'医疗包 · '+medkits);
      for(let slot=0;slot<3;slot++) $('#tool-weapon-'+slot).setAttribute('aria-pressed',String(game.weapons.getState().active===slot));
      // HUD readout is intentionally separate from gate state; both are inspectable.
      body.dataset.worldInput=String(allowed);
    },
    getState() {
      return { mode, manualMode, focused, worldAllowed:worldAllowed(), modalOpen:modalOpen(), toolsOpen, activeMovement,
        pointers:[...owners.entries()].map(([id,owner])=>({id,role:owner.role})),
        held:Object.fromEntries(Object.entries(held).map(([key,value])=>[key,[...value]])),
        keys:[...keys],rightDrag,lastRelease,quality:quality.getState(),viewport:viewport.get() };
    }
  };
  setMode(mode,false); resize();
  for(const name of ['standard','low']) $('#quality-'+name).setAttribute('aria-pressed',String(quality.mode===name));
  api.tick();
  return api;
}
