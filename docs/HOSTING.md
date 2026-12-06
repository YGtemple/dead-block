# 托管与线上验收记录

> 更新至 2026-12-06。本轮本地证据与发布状态分列，最终发布字段以紧随其后的可替换块为准；下面 2026-12-04/05 发布、传输与浏览器记录均为历史，不继承为本轮线上结果。不同版本、压缩方式及阶段的计时与 PASS 数不混算，所有访问样本只代表当时机器和网络。

## 本轮候选与待发布项（2026-12-06）

<!-- current-iteration-hosting:start -->
**本轮候选本地验收，发布/线上徽章待最终核验。** 尚未执行本轮 Git 提交、发布或生产核验；本文件不新增虚构的 commit、Pages run、Netlify deploy 或线上 PASS。最后已发布版本仍为根代理确认的原 `main`（`c375…` 基线），完整 SHA 与既有部署关联由根代理回填；`6e13812` 仅是下方 2026-12-05 历史，不能充当本轮最新提交。

| 本轮字段 | 当前值 / 根代理最终集成要求 |
| --- | --- |
| 最后已发布基线 | 原 `main` 的 `c375…`；完整 SHA 与既有部署关联待回填，不推测。 |
| 本轮新 commit | 待根代理提交后填写真实 SHA；候选三文件 SHA-256 见[本轮候选指纹](MOBILE-VALIDATION.md#启动触控与资源完整性)。 |
| 自然死亡专项 | 独立 PASS：103.478 秒、exit 0；原 PC 两次 19 PASS / 1 原始 FAIL 保留，不拼为一次新 20 项全 PASS。根代理集成证据路径即可，见[自然专项](MOBILE-VALIDATION.md#pc-自然死亡复活独立补验)。 |
| 本轮 Pages / Netlify | 未发布、未线上验收；待实际 run/deploy、状态、发布时间与 commit 关联。 |
| 生产完整 HTML/JS/CSS | 待部署后独立下载，逐文件核对字节与 SHA-256；本地三 hash 一致不等于生产一致。 |
| 线上启动、布局与徽章 | 待浏览器真实核验四尺寸、旋转、多指、ready/Start 与 Retry、实际平台徽章；本地 fixture 徽章 NOT_APPLICABLE。 |
| 当前展示图 | 本地 Chrome 158 / Intel UHD 桌面触控仿真，未裁剪 PNG、截图 DPR 2；不是线上 DPR 3 或真机。 |
<!-- current-iteration-hosting:end -->

### 本地证据与发布边界

normal 99.740 秒、faults 101.150 秒均实际 exit 0，覆盖四尺寸、两组旋转往返、四类面板/任务/44 CSS px/native hit、多指分别释放与 cancel，以及 slow prefix 24 KiB、JS/CSS 404、WebGL 初始化拒绝与用户真实 Retry；normal/recovery 错误为 0，cleanup/portRefused/source 三 hash 一致。这些是两次本地测试总耗时，不是导航速度、下载耗时或线上加载承诺。

本轮约 17 MB 大 module 后移、HTML 前约 21 KB loading 可见；resources → initializing → 实际 render ready，Start 禁用到 ready，15 秒只慢提示。pending/实际 blur/hidden 冻结与恢复首帧不补步为实现语义；实际 pending 5/5 PASS，原生 blur 仅 iteration 1 完整通过，整体 exit 1（iteration 2 编排 10 秒超时），真实 hidden 仍待核验。focused 的背包/工具/任务/地图保留 AI 与 combat 继续；ready 后 contextlost 无专门恢复 UI，真机及完整任务链/结局等边界见[当前验收结论](MOBILE-VALIDATION.md#当前结论)。

发布仍需将 [index.html](../index.html)、[mobile-controls.js](../mobile-controls.js)、[mobile-controls.css](../mobile-controls.css) 与现有署名等静态文件一起提供，保留相对路径。以下工作区证据不随站点发布，也不是生产核验：

```text
.deadblock-iteration-mobile-check/repair-result.json
.deadblock-iteration-mobile-check/repair-scope.json
.deadblock-iteration-mobile-check/repair-normal-recheck/report.json
.deadblock-iteration-mobile-check/repair-faults-recheck/report.json
.deadblock-iteration-natural/execution-summary.json
.deadblock-iteration-natural/tool-clock-correction.json
.deadblock-iteration-screenshots/mobile-images-manifest.json
```

## 2026-12-05 修正版发布（历史）

本节及其后传输、浏览器与备用包均保留当时记录，未追溯改成 2026-12-06 本轮 PASS；最后发布基线与本轮新发布字段以上方可替换块为准。

移动适配已随代码 `6e13812` 发布到 GitHub Pages 与 Netlify。Netlify 最终线上复跑实际 exit 0，site/browser 均为 pass；32 个顶层布尔断言全部为 true，四尺寸布局、实际徽标避让与核心多指触控均通过。Pages 上轮完整 HTML/JS/CSS 核验通过，但浏览器导航仍在 120 秒超时，可玩性尚未验证；Netlify 的通过结果不改变 Pages 的限制。现有移动证据来自桌面 Chrome 仿真，真机与其他未覆盖项见[移动端验收记录](MOBILE-VALIDATION.md#当前结论)。

| 项目 | 已存发布证据 |
| --- | --- |
| 最终代码提交 | `6e1381285efcaa34e60ed5b4a3403e2fe087c770`；代码发布时 GitHub `main` 已更新，blob/tree/commit SHA 一致，ref 更新为 `force:false`。 |
| GitHub Pages | run [47475881516](https://github.com/YGtemple/dead-block/actions/runs/47475881516) 对应该提交，completed / success。 |
| Netlify | deploy `6b138b3d4533d079adc63d94`，production / main / ready，发布于 `2026-12-05T03:55:50.487Z`；仓库和 commit ref 均匹配，最终复跑再次确认部署 ready 且提交一致。 |
| 修正范围 | 仅 CSS 5 行新增、4 行删除；HTML/JS 未变。CSS 为 12,352 B，SHA-256 `03e72d8bab28ed3cb5a1b9763ae24cbae650901acbdf0663cb1c34b5e007ccd7`。 |

历史完整资源指纹见[2026-12-05 资源标识](MOBILE-VALIDATION.md#2026-12-05-封存的资源标识历史)。此处「本次」仅指当时发布文档与展示证据更新；当时备用包代码对应上述历史 SHA，不能作为本轮候选包或线上一致性证据。

## 完整传输样本（分次记录）

最新 Netlify runner 运行 `2026-12-05T05-14-58.499Z`，完整 HTML、JS、CSS 均 HTTP 200，精确字节与 SHA-256 匹配发布文件。Pages 的完整资源通过来自上轮 `2026-12-05T03-58-10.814Z`；最新运行仅选择 Netlify。HTML 为 17,303,502 B，JS 为 26,390 B，CSS 为 12,352 B；Netlify HTML 无需剥离 HUD 尾部。

| 运行样本 | 站点 | HTML TTFB | 完整 HTML 单次耗时 | HTML 正文 | 传输方式 |
| --- | --- | ---: | ---: | ---: | --- |
| 05-14 最终复跑 | [Netlify 试玩入口](https://dead-block.netlify.app/) | 1.507 秒 | 10.951 秒 | 17,303,502 B | identity |
| 03-58 上轮 | [GitHub Pages 备用入口](https://ygtemple.github.io/dead-block/) | 1.276 秒 | 52.332 秒 | 17,303,502 B | identity |
| 03-58 上轮 | Netlify | 1.307 秒 | 6.588 秒 | 17,303,502 B | identity |

每行都是独立完整读取的单次样本，不混合计算两站速度倍数，也不与下方旧版压缩响应混用。完整 HTML 下载成功与浏览器导航、模型就绪、可玩就绪是不同阶段；单次结果不外推手机或其他地区的访问速度。

## 浏览器核验（分次记录）

| 站点 / 运行 | 结果 | 已确认内容 / 限制 |
| --- | --- | --- |
| Netlify / 05-14 最终复跑 | PASS | Chrome 158 / DPR 3 / RTX 4060 桌面触控仿真。四尺寸 844×390、390×844、568×320、320×568 均通过：每尺寸 9 个常驻控件至少 44 CSS px、可见、启用、在视口内、互不重叠且原生命中；观察点、工具开关、实际 196×63 徽标无重叠、稳定布局与截图均通过。844×390 下核心三指触控、单独抬起攻击指、取消清空，以及工具与省电模式通过。 |
| Pages / 03-58 上轮 | 未完成验证 | 844×390、DPR 3 触控仿真导航等待 `domcontentloaded` 在 120 秒超时；可玩性与交互未验证，独立完整资源下载的一致性保留。本次未重跑 Pages。 |
| Netlify / 03-58 上轮 | 原始 FAIL，时序问题已补验关闭 | 工具菜单关闭后，runner 在触控层下一帧恢复前读取摇杆矩形而停止。05-14 增加等待后直接观察到 `hidden: true → false`，并完成全部线上检查；原始报告不改判。 |

Netlify 最终运行的导航为 **15.451 秒**，模型就绪为 **15.600 秒**，可玩就绪为 **23.725 秒**，均以本次浏览器导航开始为计时起点；这些计时与上方独立 HTML identity 下载不是同一请求。最终 `pageerror` / `requestfailed` 均为 0，触点取消、CDP 分离、Context 与 Browser 关闭成功。该桌面仿真单次样本不是真机表现或速度保证。

最新报告为工作区 `.deadblock-mobile-online-check/runs/2026-12-05T05-14-58.499Z/report.json`，执行命令与断言范围见[最终线上证据](MOBILE-VALIDATION.md#netlify-最终线上证据)。旧版 320×568 的 7 px 遮挡与首次修正的 568×320 工具/武器重叠均保留在[分阶段验收历史](MOBILE-VALIDATION.md)；修正版已通过 Netlify 线上补验。

## 完整本地备用包

> 历史备用包：本节只对应 2026-12-05 的 `6e13812`，未刷新为本轮候选，也未作为本轮发布依据。

备用包 `dead-block-mobile-netlify.zip` 已按最终提交刷新，9,723,200 B，SHA-256 为 `baa81d5e3341ef3cc05df8d5ee58a388e0eb40a4980c70cac430c3569e778fd5`。本地 `dead-block-mobile-release/manifest.json` 记录 source/site/ZIP 的逐项字节与散列一致、刷新前后源码稳定，ZIP 根目录恰好包含以下 5 个文件：

- [index.html](../index.html)
- [mobile-controls.js](../mobile-controls.js)
- [mobile-controls.css](../mobile-controls.css)
- [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)
- [.nojekyll](../.nojekyll)

集成记录还保留了独立逐项解压比对一致的结果。manifest 的提交来自显式 `--commit` 参数，工具本身不读 Git；提交与源码关系由集成核对确认。此包是完整 Netlify 手动 fallback，刷新包本身没有执行额外部署，也不是线上验收证据。

## 移动版初次发布与线上核验（2026-12-04）

以下均为修正前提交 `4fb927d9cf4113c737e38f053ff4df4d30b357cf` 的历史，不与修正版复跑混算。

- GitHub 官方 GitDatabase API 发布到 `YGtemple/dead-block` 的 `main`，对象 SHA 一致，ref 更新为 `force:false`。Pages run [47353797075](https://github.com/YGtemple/dead-block/actions/runs/47353797075) 为 completed / success；Netlify deploy `6b12cd5dfb6bb497b315570b` 为 production / main / ready，发布于 `2026-12-04T14:25:44.717Z`，仓库和提交匹配。
- Netlify HTML 17,303,502 B、JS 26,390 B、旧 CSS 12,206 B 与当时发布文件逐字节一致。
- Netlify 844×390、DPR 3 桌面触控仿真的核心交互曾部分通过，playable 单次观测为 20,920 ms；同次 320×568 检查发现 196×63 平台 iframe 徽标与跳跃/换弹重叠 7 px。该失败保留，不能改写为历史 PASS。
- Pages 当时 JS/CSS HTTP 200 且散列一致，但主 HTML identity 请求与浏览器导航各在 120 秒超时。另一次 `curl --compressed` 等待 120.001 秒仅收 1,374,876 / 9,737,992 个压缩字节，exit 28。2026-12-05 修正版的完整 HTML 已成功读取，浏览器导航仍超时。

旧版交互断言、徽标矩形和补验边界见[移动端验收历史](MOBILE-VALIDATION.md#2026-12-04-线上样本历史)。

## 原始 PC 版历史（2026-12-04）

本节为移动适配前原始 PC 版，文件指纹与当前移动版不同。

### 串行压缩下载样本

同一台机器与网络，使用 Node HTTPS、正常 DNS/TLS 校验、HTTP/1.1，依次对两个站点各请求一次；未使用缓存绕过、固定 IP 或其他网络替换。以下字节均为压缩响应正文。

| 站点 | TTFB | 下载结果 | 已收压缩正文 |
| --- | ---: | --- | ---: |
| [Netlify](https://dead-block.netlify.app/) | 1.144 秒 | 4.439 秒完整 | 9,342,447 B |
| [GitHub Pages](https://ygtemple.github.io/dead-block/) | 1.541 秒 | 120.004 秒超时；完整时间未知 | 7,543,488 B |

Pages 返回 HTTP 200，但截止时未收齐；该单次超时不等于部署失败，也不足以计算两站完整下载速度的精确倍数。

### 浏览器与游戏就绪

Netlify 真实 Chrome 页面返回 HTTP 200，TLS 1.3、HTTP/2，主文档使用 Brotli。TTFB 为 0.629 秒，主文档完成为 3.226 秒；首次观察到 WebGL 连续绘制及三种武器、手部模型可用为导航后 18.045 秒，比文档完成晚 14.819 秒。该间隔包含解析、模型处理和脚本/渲染等待；此浏览器计时与上方 Node 下载为不同测试。

真实键鼠记录覆盖开始、W 移动、1/2/3 武器、射击弹药变化、Tab 背包、J 任务、M 地图及锁定鼠标后的视角。首次 Escape 未释放无头浏览器的原生鼠标锁，导致右键拖动检查超时；后续通过浏览器 API 释放该锁，再以真实右键拖动确认视角变化，没有写入游戏状态。console error、pageerror、requestfailed 均为 0。完整任务链、结局和重新开局未覆盖。

### 原版页面正文完整性

当时 Netlify 响应比原始 HTML 多 209 B，为结束标签后追加的公开 HUD 脚本；剥离后剩余 17,303,337 B 与原件逐字节一致，SHA-256 为 `cce8b23c5ac8b099cf05ed68fd70a4d7e240d54b6c16906d2f01a2733f6fe56c`。此哈希仅属于去除尾部追加内容后的原始 PC 版，不是当前移动版 HTML 指纹。
