# 移动端适配独立验证记录

> 记录截点：2026-12-05。本次文档依据已存报告整理，未额外执行产品、网络或浏览器测试；不同日期与阶段的 PASS 数不合并。

## 当前结论

<!-- current-validation-status:start -->
**2026-12-05：移动适配已上线，代码 `6e13812` 的 Netlify 线上触控仿真验收 PASS。** 最新运行实际退出码为 0，site/browser 均为 pass，32 个顶层布尔断言全部为 true；四尺寸布局、实际平台徽标避让及核心多指触控均通过。PC 独立基线保留为 20 PASS / 0 FAIL / 0 NOT_RUN，不与本轮断言合计。Pages 上轮完整 HTML/JS/CSS 核验通过，但浏览器导航仍在 120 秒超时，可玩性尚未验证，也不继承 Netlify 的通过结果。现有移动证据来自桌面 Chrome 仿真，真机与其余未覆盖范围见下文。
<!-- current-validation-status:end -->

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

## 当前封存的资源标识

下表对应修正版代码提交 `6e1381285efcaa34e60ed5b4a3403e2fe087c770`；Pages 的 03-58 运行与 Netlify 的最终 05-14 运行完整响应均精确一致。HTML/JS 沿用旧版，CSS 为修正版；现有备用包的代码、字节数与散列保持不变。

| 文件 | 字节数 | SHA-256 |
| --- | ---: | --- |
| [index.html](../index.html) | 17,303,502 | `fbf5f263846e49a62bf9e9b24301bf11f11bf008eb02eb952baa08c43217413d` |
| [mobile-controls.js](../mobile-controls.js) | 26,390 | `990ca659b260312eba0f22d55c472a4871f3aec95a7b20160f2d2c1d464f15d4` |
| [mobile-controls.css](../mobile-controls.css) | 12,352 | `03e72d8bab28ed3cb5a1b9763ae24cbae650901acbdf0663cb1c34b5e007ccd7` |
