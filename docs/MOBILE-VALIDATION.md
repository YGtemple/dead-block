# 移动端适配独立验证记录

> 记录截点：2026-12-06。本次文档依据已存报告整理，文档编辑阶段未额外执行产品、网络或浏览器测试；不同日期、候选与阶段的 PASS 数不合并，原始 FAIL 与工具超时继续保留。

## 当前结论

<!-- current-iteration-status:start -->
**2026-12-06：优化已发布，分项证据与未覆盖范围保留。** 本地 normal 99.740 秒、faults 101.150 秒均 exit 0，覆盖四尺寸、两组旋转、任务/面板、多指、慢流、JS/CSS 404、WebGL 初始化拒绝和真实 Retry；normal/恢复阶段错误为 0，故障期预期错误单列。基于同一 HTML/JS 的两行 CSS 面板补修另通过四触控尺寸 + PC focused 本地验收（197×64 fixture，104.3 秒、exit 0），不能将 fixture 称为线上证据。

修改前 PC 为独立 20+2 PASS；本轮原 PC 两次仍是 **19 PASS / 1 FAIL**。自然死亡复活已另做**独立专项 PASS**，不能拼成一次新的 20 项全 PASS。pending 5/5 PASS；原生 blur 仅 iteration 1 完整通过、整体 exit 1，真实 hidden 未覆盖。

游戏代码 `7015d60814a05bfb27402ff9100fe8019ff1fa41` 已发布。真实 Netlify iframe 下，568×320 的 12/12 工具按钮滚达、60/60 原生命中、最小 48×48px、裁切与徽章零交集检查，以及撬棍/画质/返回点击通过。随后自然死亡重生关闭面板，中断背包流程：整个补验保持 **PARTIAL / 严格 FAIL（两轮均 exit 1）**，其余三尺寸 NOT_RUN，HTML inspector 缓存驱逐亦为 PARTIAL。未将其改写成全套线上 PASS；完整发布、传输和前次线上失败见[本轮托管状态](HOSTING.md#本轮发布与验收2026-12-06)。
<!-- current-iteration-status:end -->

## 2026-12-06 本轮候选实证

本节使用的工作区相对证据路径如下；它们不是站点内链接，也不随站点发布。

```text
M1  .deadblock-iteration-mobile-check/repair-result.json
M2  .deadblock-iteration-mobile-check/repair-scope.json
M3  .deadblock-iteration-mobile-check/repair-normal-recheck/report.json
M4  .deadblock-iteration-mobile-check/repair-faults-recheck/report.json
S1  .deadblock-iteration-simulation/simulation-report.json
S2  .deadblock-iteration-simulation/native-separate-focus-report.json
N1  .deadblock-iteration-natural/execution-summary.json
N2  .deadblock-iteration-natural/tool-clock-correction.json
I1  .deadblock-iteration-screenshots/mobile-images-manifest.json
```

### 启动、触控与资源完整性

| 分组 | 实际结果 | 证据与边界 |
| --- | --- | --- |
| 早期 loading 与就绪门禁 | PASS（本地） | 约 17 MB 大 module 已后移，HTML 前约 21 KB 有可见 loading；M4 只先送 24 KiB 时可见 resources，Start 禁用。状态为 resources → initializing → 实际 render ready，Start 到 ready 才启用；15 秒仅慢提示，不据此失败。 |
| normal 完整复跑 | exit 0 / 99.740 秒 | M3 四尺寸 390×844、844×390、320×568、568×320 均 PASS；任务默认折叠高 46 CSS px，可真实展开/收起；四类面板、至少 44 CSS px 的控件与 native hit 通过。 |
| 多指与旋转 | PASS（本地） | 独立 move + look + attack，分别释放与 cancel 通过；390×844↔844×390、320×568↔568×320 两组旋转往返通过，canvas CSS、backing/drawing buffer 与实际 effective DPR 一致。568×320 武器与小地图交集为 0。 |
| faults 完整复跑 | exit 0 / 101.150 秒 | M4 覆盖 slow prefix 24 KiB、JS 404、CSS 404、WebGL 初始化拒绝；可读故障与用户真实点击 Retry 后恢复均 PASS，不复用修正前故障报告。 |
| 错误与清理 | PASS（本地） | M1/M3/M4 normalErrors 与 recoveryErrors 为空；M4 共 6 条记录均为 fault 阶段注入预期错误，未写成总 errors=0。Browser/Server 关闭、端口拒绝、sourceBefore/sourceAfter 三文件 SHA-256 相同。截图清理超时仍单列保留，见下节。 |
| 内嵌资源与语法 | PASS（独立静态检查） | M1 的 34 URI（13 JPEG、21 GLB）、解码 12,186,307 bytes、43 个大 literal 保持；素材顺序、素材多重集合、43 literal 多重集合及语法均 PASS。该分组不与浏览器断言累加。 |

下表封存的是中间发布 `3342234` 的候选指纹，来自 M1/M2，M3/M4 前后也相同；不是最终 CSS 的指纹。最终 `7015d60` 的 HTML/JS 原字节未变，CSS 仅增加触控面板限高与避让规则。HTML 仍约 17 MB，前置 loading 不代表资源体积缩小。

| 文件 | 字节数 | 本轮候选 SHA-256 |
| --- | ---: | --- |
| [index.html](../index.html) | 17,310,610 | `c2872e126990e977945bb57ff59b4d1768817a48c8e1c8028b997bd874f4ddfd` |
| [mobile-controls.js](../mobile-controls.js) | 27,783 | `5ff638de2824a0b9d37f8fddcb4b3c6a530cb6af1c34486cc157cc582ccd9cdd` |
| [mobile-controls.css](../mobile-controls.css) | 14,121 | `da82fd9998aa566b8aa829002bfb502b4da6543812fe0671ef290b7e61a0e4a3` |

### 最终面板补修与指纹

最终 `7015d60` 的 CSS 为 **14,468 B**，SHA-256 `e926a5f82029789cd77500ab4bb234ed698cb885537a3a34669f1b0250979836`；HTML/JS 使用上表原字节。两行规则将触控面板放在预留的 72px 平台区域之上，保留原生正文滚动，PC 规则未变。

本地 `.deadblock-iteration-panel/summary.json` 为四触控尺寸与 PC 的 PASS_LOCAL_FIXTURE；568×320 面板 y18–230、徽章 y256 起，正文 153/482px，自然触摸滚至 329px，12 个工具按钮及背包任务等点击通过。线上 `.deadblock-iteration-panel/online-final-summary.json` 则为 PARTIAL / strict FAIL：真实徽章下 12/12、60/60 检查和撬棍/画质/返回已完成，后续自然死亡令背包任务流程中断；不混合为四尺寸 ONLINE PASS。HTML 缓存驱逐、首轮启动编排失败、一次工具修正及两轮 exit 1 原样保留；两轮浏览器 72.238 秒，整体墙钟超过 300 秒预算。产品、旧证据前后 hash 不变，清理完成。

### 世界冻结与面板语义

pending、实际 blur、hidden 的实现门禁会冻结世界，恢复首帧不补算离开期间的步进；页面 focused 且已经开始时，打开背包、工具、任务、地图仍保留 AI 与 combat 继续，只门禁玩家输入，不是全暂停。实现语义与已完成事件覆盖分开列示：

- S1 实际 pending 为 **5/5 PASS**，不是借用旧基线。该阶段早于本轮两个布局插入修正：HTML 指纹与当前相同，JS/CSS 属修正前版本；M2 仅证明最后修正的范围，不冒称整份 S1 在最终三 hash 上重跑。
- S2 只有 **iteration 1 原生 blur 约 2 秒冻结 + 恢复首帧 PASS**。报告整体 exit 1，iteration 2 在编排等待处 10 秒超时；不能写 whole PASS，也不能写 hidden 全覆盖。
- 真实 hidden、Android/iOS/WebView 真机及真实手机自然生命周期仍待核验。

### PC 自然死亡复活独立补验

N1 实际命令如下，运行 103.478 秒、exit 0；它独立补齐自然死亡复活，不重写先前两次 PC 原始 19/20 结果，也不与移动 normal/faults 或旧 20+2 合计。

```powershell
& 'D:\NODEjs\node.exe' 'D:\seepseek 工作区\.deadblock-iteration-natural\run-natural.cjs' --candidate 'D:\seepseek 工作区\dead-block'
```

进入后 24.847 秒建立真实 contact，生命由 100 → 85 → 70 → 55 → 40 → 25 → 10 → 0；随后实际 dead=true，初始 respawnIn=1.369，45 个倒计时帧降至约 0.0174。单调时钟观测 1.4214 秒后自动恢复 100 HP，deaths 0→1，位置回到 [0,0,16]，spawnDistance=0。1057 个 active 帧均 focused，捕获 76 条可信 keydown/up；pageerror/requestfailed 为 0，cleanup、portRefused 与候选三 hash 均一致。

首跑 **49.751 秒、exit 1** 仍保留：工具跨自动复活相减 worldSeconds，但复活会把世界时钟 reset 为 0，产生时长误判。N2 只作一次有限工具修正，改用已观测的 performance.now 单调时钟，原 **1.1..1.75 秒**阈值及其他条件不变；随后另跑得到上述 PASS，首跑不改判。手机自然死亡链、自然 NPC 对话、完整主线/结局不由本专项覆盖。

### 本轮原始失败与工具边界

- 旧旋转失败曾出现 CSS 仍为 390×844，而 backing 已为 844×390；M1 保留 before/after，最终 M3 两组旋转往返另行通过。
- 旧 568×320 小地图与武器区交集为 **1536 CSS px²**；最终为 **0**。旧失败保留，补验 PASS 属新阶段。
- 工具触点协议问题、首轮 6 秒帧等待失败、后续等待调整、cleanup 截图等待超时及 S2 的 10 秒编排超时均不删改，不合并成产品 FAIL 或新 PASS 总数。最终退出码、断言、清理与端口状态分别报告。
- Oracle 审查未发现阻断项；ready 后 WebGL contextlost 仍无专门恢复 UI，列为已知限制，不扩展成初始化故障 Retry 之外的恢复保证。

### 本轮展示图与未覆盖范围

I1 证实横屏 844×390 与竖屏 320×568 的折叠任务截图均来自 M3 成功本地候选，完整视口、逐字节复制、未裁剪/缩放/拼接；真实 PNG 分别为 1688×780、640×1136，截图 DPR 2，renderer effective DPR 1。宿主是 Chrome 158.0.8127.88 / Intel UHD 桌面触控仿真；不是 12-05 线上 DPR 3、不是 physical phone。本地 fixture 不含平台徽章，线上徽章为 NOT_APPLICABLE，不能作为线上避让 PASS。

除上文真实 hidden 与真机边界外，动态安全区/地址栏、长时低端设备性能、地图自然滚动、手机自然面板/死亡链、自然 NPC 与完整任务链/北门撤离/结局/重新开局仍未覆盖。本节不提供 Netlify/Pages 发布、生产资源一致性、线上浏览器可玩性或实际平台徽章的结论，发布字段以[本轮托管状态](HOSTING.md#本轮发布与验收2026-12-06)为准；历史线上通过不迁移到本轮。

## 2026-12-05 结论快照（历史）

以下至文末保留 2026-12-04/05 的原阶段记录；「最新」「当前」「尚未覆盖」均指当时截点，不取代上方 2026-12-06 候选结论，尤其不把旧线上 PASS、旧真实失焦缺口或旧资源指纹当作本轮最终状态。

<!-- historical-validation-status-2026-12-05:start -->
**2026-12-05：移动适配已上线，代码 `6e13812` 的 Netlify 线上触控仿真验收 PASS。** 最新运行实际退出码为 0，site/browser 均为 pass，32 个顶层布尔断言全部为 true；四尺寸布局、实际平台徽标避让及核心多指触控均通过。PC 独立基线保留为 20 PASS / 0 FAIL / 0 NOT_RUN，不与本轮断言合计。Pages 上轮完整 HTML/JS/CSS 核验通过，但浏览器导航仍在 120 秒超时，可玩性尚未验证，也不继承 Netlify 的通过结果。现有移动证据来自桌面 Chrome 仿真，真机与其余未覆盖范围见下文。
<!-- historical-validation-status-2026-12-05:end -->

## 2026-12-05 修正版发布与复核

最终代码提交为 `6e1381285efcaa34e60ed5b4a3403e2fe087c770`，父提交为 `4fb927d9cf4113c737e38f053ff4df4d30b357cf`。该代码修正仅修改 CSS（5 行新增、4 行删除），HTML/JS 未变；旧版玩法记录保留在各自阶段，不计为本轮完整线上复跑。

| 阶段 | 结果 | 已确认内容 / 限制 |
| --- | --- | --- |
| 最终 CSS 本地徽标 fixture | 通过（本地） | 使用 196×63 徽标的 iframe fixture，844×390、390×844、568×320、320×568 四种触控视口及 568×720 fine 窄 PC 布局均无按钮相交、徽标相交或页面错误。此阶段为本地几何证据，线上结果独立列于下方。 |
| GitHub 与部署关联 | 已发布 | 代码发布时 GitHub `main` 为上述提交，GitDatabase 对象 SHA 一致，ref 更新使用 `force:false`；Pages run [47475881516](https://github.com/YGtemple/dead-block/actions/runs/47475881516) 为 completed / success。Netlify deploy `6b138b3d4533d079adc63d94` 为 production / main / ready，`published_at` 为 `2026-12-05T03:55:50.487Z`，提交和仓库匹配。 |
| 两站完整资源 | 通过（分次核验） | Pages 的 03-58 运行与 Netlify 的最新 05-14 运行中，完整 HTML、JS、CSS 均 HTTP 200，字节数与 SHA-256 精确匹配下方修正版指纹；Netlify 无需剥离 HUD 尾部。 |
| Pages 浏览器导航 | 未完成验证 | 03-58 运行中，844×390、DPR 3 触控仿真导航等待 `domcontentloaded` 在 120 秒超时；完整 HTML 独立下载成功，可玩性与交互仍未验证。本次 Netlify 复跑未重测 Pages。 |
| Netlify 最终线上复跑 | PASS | 05-14 运行实际 exit 0，site/browser 均为 pass；四尺寸布局与实际徽标、核心多指触控、工具与省电模式均通过。详情见下节。 |

### Netlify 最终线上证据

root 已在工作区根目录执行：

```sh
node .deadblock-mobile-online-check/check.mjs --site netlify --commit 6e1381285efcaa34e60ed5b4a3403e2fe087c770
```

最新报告为 `.deadblock-mobile-online-check/runs/2026-12-05T05-14-58.499Z/report.json`，实际 exit 0、site/browser 均为 pass。**32 个顶层布尔断言全部为 true**，仅统计该报告 `browser.assertions` 的顶层布尔值，不累加嵌套断言或历史 PASS。

| 视口（CSS px） | 线上布局检查 |
| --- | --- |
| 844×390 | PASS |
| 390×844 | PASS |
| 568×320 | PASS |
| 320×568 | PASS |

每尺寸 9 个常驻控件均至少 44 CSS px，且可见、启用、位于视口内、互不重叠、原生命中。观察区有可用点，工具开关可达；实际 196×63 平台徽标在四尺寸均被观察到且不遮挡控件，稳定布局与截图检查均通过。

844×390 的核心三指路径通过：移动、看向、攻击分别占用独立触点；可信 `pointerdown`、位置 / yaw / 弹药变化均有直接观测。只抬攻击指后攻击停止，移动与看向继续；取消后 owner 清空。全程 `pageerror` / `requestfailed` 均为 0；触点取消、CDP 分离、Context 与 Browser 关闭均成功。

03-58 运行的原始 browser FAIL 保留：工具菜单关闭后，runner 早于触控层下一帧恢复便读取了摇杆矩形。本次增加等待后，`touchSync` 直接记录触控层 `hidden: true → false`，并记录配置触控仿真前后的 `maxTouchPoints: 1 → 5`；完整复跑通过，该测试时序问题已补验关闭。

其余本地发布证据包括 `.deadblock-mobile-root/final-layout-integration.md`、03-58 原始报告 `.deadblock-mobile-online-check/runs/2026-12-05T03-58-10.814Z/report.json` 与 `dead-block-mobile-release/manifest.json`。这些为工作区证据路径，不随站点发布；分次传输与浏览器就绪计时、备用包信息见[托管记录](HOSTING.md)。

### 修正过程中的首次失败

最初的 72 px 徽标避让修正曾造成 568×320 下工具按钮与武器区相交。随后调整矮屏工具位置，root 使用最终 CSS 完整重跑上述本地 fixture 通过；首次失败仍保留，不改写为历史 PASS。最终 Netlify 线上四尺寸与实际徽标补验见上文，真机仍未覆盖。

## 2026-12-04 本地独立回归（历史）

以下是修正前移动版的独立阶段结果，保留原始失败与补验边界。

| 阶段 | 状态 | 已确认内容 / 限制 |
| --- | --- | --- |
| 静态资源与封存版本 | 当时快照通过 | 三个入口资源均 HTTP 200；34 个内嵌 JPEG/GLB（13 JPEG、21 GLB）的顺序内容及 43 项长常量的多重集合比对一致。 |
| 桌面交互回归 | 20 PASS / 0 FAIL / 0 NOT_RUN | 未继承旧 PASS；自然死亡与出生点复位通过；背包关闭与 W 移动严格同帧观察通过。568×720 fine 窗口的 PC/standard 工具按钮可见且可点击。 |
| 触控基础原始汇总 | 11 PASS / 1 FAIL / 2 NOT_COVERED | 原始 FAIL 为隐藏地图保留旧 DPR；审查确认隐藏地图采用按需绘制，单凭隐藏状态不足以判定产品缺陷。原始结果保留，随后另做可见地图补验。 |
| 触控布局矩阵 | 本地通过 | 844×390（DPR 3）、390×844、568×320、320×568 四种视口中，9 个游戏常驻控件均至少 44 CSS px，命中、可视、位于视口内且互不重叠。该矩阵未包含托管平台徽标。 |
| 触控移动与战斗 | 通过 | 大尺寸横竖屏三指 move/look/fire、分别松指后其余输入继续、取消后回到空闲；摇杆幅度、短/长跳、冲刺体力、蹲伏，以及武器、射击、换弹、手电和医疗工具均有通过记录。 |
| 面板门禁与滚动 | 部分通过 | 工具、背包、任务、地图的开关门禁通过；前三类滚动通过。地图自然内容未溢出，地图滚动未覆盖。 |
| 画质与可见地图 DPR 补验 | 32 PASS / 0 FAIL | 通过真实按钮关闭工具并打开地图，三类画布在 9 个不同可见帧中随省电→标准→省电变为 DPR 1→2→1，阴影 false→true→false。隐藏地图缓存的原始 FAIL 保留为历史。 |
| 对话输入补验 | 核心路径通过；原生 Enter 另测 10 PASS / 0 FAIL | 自然触发周伯对话；Space 不推进也不跳，E 单次推进；收起后可跳跃，E 恢复同一行，背包→Escape→E 仍恢复同一行。toast 等待 142 ms 淡入后可见。完整 Enter 输入产生一次可信 keydown→keypress→click→keyup，台词仅推进一行；旧不完整 rawKeyDown 断言保留。 |
| 旋转/尺寸变化 | 通过 | 持续输入清理及尺寸变化后的移动恢复通过。 |

## 2026-12-04 线上样本（历史）

此节对应旧提交 `4fb927d9cf4113c737e38f053ff4df4d30b357cf`，HTML/JS 与修正版相同，CSS 为 12,206 B、SHA-256 `a1f0d360263a6c95a526f0473b232b5e0a568968830d1a98f28633f066930094`。旧部署关联见[托管历史](HOSTING.md#移动版初次发布与线上核验2026-12-04)。

| 阶段 | 原始结果 | 已确认内容 / 限制 |
| --- | --- | --- |
| Netlify 资源一致性 | 通过 | HTML 17,303,502 B、JS 26,390 B、旧 CSS 12,206 B 与当时发布文件逐字节一致。 |
| Netlify 触控交互（844×390） | 部分范围通过 | Chrome 158 / RTX 4060 桌面触控仿真、DPR 3：模型/武器就绪；开始后无 Pointer Lock；工具与省电模式；三指移动/看向/攻击；抬起攻击指后移动与看向继续；`touchCancel` 后 owner 归零；运动、视角、弹药变化及可信指针事件通过，`pageerror` / `requestfailed` 均为 0。playable 单次样本为 20,920 ms；不代表真机或普遍速度。 |
| Netlify 平台徽标（320×568） | 失败（旧版） | iframe 徽标 left 124、top 505、right 320、bottom 568（196×63）；跳跃/换弹按钮底部到 512，重叠 7 px。这是修正前的真实线上失败；修正版的本地 fixture 与 2026-12-05 最终 Netlify 线上四尺寸徽标补验均已通过，原失败记录不改判。 |
| Pages HTML 与导航 | 当时未完成验证 | JS/CSS HTTP 200 且散列匹配；HTML identity 请求与浏览器导航各在 120 秒超时。另一次 `curl --compressed` 等待 120.001 秒仅收 1,374,876 / 9,737,992 个压缩字节，exit 28。该历史超时保留；2026-12-05 修正版的完整 HTML 已下载一致，浏览器导航仍超时。 |

## 浏览器与触控仿真范围

独立桌面与触控记录使用 Chrome 158，宿主为 NVIDIA RTX 4060 Laptop GPU 桌面环境。最终线上 runner 记录的 Chrome 版本为 158.0.8127.88，DPR 3；触控矩阵与 CDP 触点均为桌面仿真。历史桌面无触摸场景仅在导航前覆盖 `navigator.maxTouchPoints=0`，宿主原值为 10。桌面产品输入使用真实键鼠事件，通过只读观察检查状态，没有直接写入游戏状态。单次传输和就绪计时不代表真机表现或其他访客的速度保证；上述证据均不能代替 Android/iOS 浏览器与 WebView 测试。

## 尚未覆盖

- 真实失焦：headless Chrome 未能通过真实切换标签建立 blur。
- 手机自然生命周期：仿真自然移动 85 秒未触发受伤、面板、死亡或复位链。PC 自然死亡复位的独立 PASS 不替代手机链覆盖。
- 地图自然滚动：测试内容未溢出，未建立滚动覆盖。
- 真机 Android/iOS/WebView、动态安全区与地址栏、长时低端设备性能。
- 完整主线、北门撤离、结局及结局后重新开局。
- Pages 浏览器可玩性、四尺寸与核心触控：导航仍在 120 秒超时；Netlify 的通过结果不迁移到 Pages。

<a id="当前封存的资源标识"></a>

## 2026-12-05 封存的资源标识（历史）

下表对应修正版代码提交 `6e1381285efcaa34e60ed5b4a3403e2fe087c770`；Pages 的 03-58 运行与 Netlify 的最终 05-14 运行完整响应均精确一致。HTML/JS 沿用旧版，CSS 为修正版；现有备用包的代码、字节数与散列保持不变。

| 文件 | 字节数 | SHA-256 |
| --- | ---: | --- |
| [index.html](../index.html) | 17,303,502 | `fbf5f263846e49a62bf9e9b24301bf11f11bf008eb02eb952baa08c43217413d` |
| [mobile-controls.js](../mobile-controls.js) | 26,390 | `990ca659b260312eba0f22d55c472a4871f3aec95a7b20160f2d2c1d464f15d4` |
| [mobile-controls.css](../mobile-controls.css) | 12,352 | `03e72d8bab28ed3cb5a1b9763ae24cbae650901acbdf0663cb1c34b5e007ccd7` |
