# Dead Block

**[▶ 立即试玩](https://dead-block.netlify.app/)**　·　[GitHub Pages 备用入口](https://ygtemple.github.io/dead-block/)　·　[操作指南](#操作指南)　·　[移动端验收](docs/MOBILE-VALIDATION.md)　·　[本地运行](#本地运行)

中文 · PC 与触控浏览器 · 第一人称废墟生存垂直切片

<!-- current-iteration-status:start -->
**2026-12-06：优化已发布，分项证据与未覆盖范围保留。** 本轮从 `c375aa4` 基线迭代至游戏代码 `7015d60`：加载提示前置，Start 等实际绘制就绪后启用；触控任务默认折叠；修正旋转后画布尺寸、矮屏控件与工具面板的徽章遮挡。未进入游戏和实际失焦时冻结模拟，恢复首帧不追补时间。

四尺寸本地 normal、故障与真实 Retry 分组 PASS；补修面板的四种触控尺寸及 PC 专项也通过。PC 原矩阵保留两次各 **19 PASS + 1 原始 FAIL**，自然死亡复活另有**独立专项 PASS**。真实 Netlify 徽章下，568×320 的 12 个工具按钮、60 个命中点及撬棍/画质/返回点击通过；完整补验因自然死亡中断，仍记 PARTIAL / 原始 FAIL，其他三尺寸未在此补验重跑。真机、真实 hidden、Pages 完整 HTML 与可玩性仍未验证。具体指纹、失败和边界见[当前验收结论](docs/MOBILE-VALIDATION.md#当前结论)与[本轮托管状态](docs/HOSTING.md#本轮发布与验收2026-12-06)。
<!-- current-iteration-status:end -->

> 17:30，黄昏。穿过废弃街区，寻找幸存者，让广播重新响起。

![Dead Block 实机画面：黄昏街区中的第一人称持枪视角，显示生命、体力、任务指引与小地图](docs/images/in-game.png)

## 在这座街区里

从与幸存者交谈开始，循线寻找关键物资、救助伤者，逐步恢复广播并寻找撤离机会。

- **探索与寻路**：昼夜光照、手电、小地图、地图和任务日志，帮助你穿过街区。
- **补给与战斗**：管理生命、体力、弹药和背包，在手枪、步枪与撬棍之间切换。
- **街头遭遇**：丧尸、匪徒与幸存者各自行动；丧尸与匪徒也会相互攻击。

## 实机画面

下图均来自浏览器实际运行，点击图片可查看原图。

| 寻路 · 地图与当前目标 | 补给 · 背包与任务物品 |
| --- | --- |
| [![游戏地图实机截图：街区位置、建筑标记和当前任务目标](docs/images/map.png)](docs/images/map.png) | [![背包实机截图：医疗包、食物、水、任务物品及备用弹药](docs/images/inventory.png)](docs/images/inventory.png) |

## 移动端展示

以下为 2026-12-06 本轮候选的**本地** Chrome 158.0.8127.88 / Intel UHD 桌面触控仿真原图，任务默认折叠，完整视口、未裁剪。素材 manifest 与 PNG 头已证实截图 DPR 为 2：横屏原图 1688×780、竖屏原图 640×1136；截图像素比与游戏省电渲染的 effective DPR 1 分别记录。这两张图不含线上平台徽章，不是真机或 12-05 线上 DPR 3 的画面。Android/iOS 真机尚未验收；原 PC 实机画面与地图、背包截图仍保留在上方。

| 本地横屏触控仿真 · 844×390 CSS px / 截图 DPR 2 | 本地竖屏触控仿真 · 320×568 CSS px / 截图 DPR 2 |
| --- | --- |
| [![本地 Chrome 158、Intel UHD 横屏触控仿真：844×390 CSS px，截图 DPR 2，任务折叠，未裁剪](docs/images/mobile-landscape.png)](docs/images/mobile-landscape.png) | [![本地 Chrome 158、Intel UHD 竖屏触控仿真：320×568 CSS px，截图 DPR 2，任务折叠，未裁剪](docs/images/mobile-portrait.png)](docs/images/mobile-portrait.png) |

## 开始游玩

1. 手机或 PC 浏览器打开[试玩入口](https://dead-block.netlify.app/)；需要支持 **WebGL2**。若主入口不可用，可用 [GitHub Pages 备用入口](https://ygtemple.github.io/dead-block/)。手机建议横屏，竖屏也可操作。首次打开需下载游戏并初始化模型，请耐心等待。
2. 手机默认使用触控：左侧摇杆移动，右侧滑动看向；攻击与冲刺按住，跳跃点按，蹲伏切换，武器区循环切换武器。靠近角色时使用交互按钮；界面可打开地图。工具菜单提供手电、医疗包、背包、任务、操作模式与画质设置。
3. PC 使用键盘和鼠标；点击开始进入游戏，页面会尝试锁定鼠标。若无法锁定，按住鼠标右键拖动调整视角。详细手机操作见[移动端指南](docs/MOBILE.md)，PC 键位见下表。

**本轮候选的启动反馈**：约 17 MB 的大 module 已移到加载界面之后，HTML 前约 21 KB 即有可见 loading；状态依次为读取资源（resources）→ 初始化（initializing）→ 实际 render 后 ready，Start 在 ready 前禁用。15 秒只显示慢加载提示，不判定失败；JS/CSS 读取失败或 WebGL 初始化拒绝会显示可读原因，由用户点击 Retry 重试。此处描述本地候选，实际线上版本以[本轮托管状态](docs/HOSTING.md#本轮发布与验收2026-12-06)为准。

**生存提醒**：页面聚焦且已经开始时，打开背包、工具、任务或地图只门禁玩家输入，AI 与战斗仍继续，不是全暂停。本轮候选在未开始的 pending、实际 blur 或 hidden 时冻结世界，恢复首帧不补算离开期间的步进；pending 与一次原生 blur 已有实证，真实 hidden 尚待核验。触控任务默认为 46 CSS px 高的折叠栏，可点击展开。死亡会自动复位，而不是返回入口遮罩；当前没有跨刷新存档。

## 操作指南

| 操作 | 按键 |
| --- | --- |
| 移动 | **W / A / S / D** |
| 调整视角 | 鼠标移动；未锁定时按住**右键拖动** |
| 冲刺 | **Shift** |
| 跳跃 | **空格** |
| 蹲下 | **Ctrl / C** |
| 切换武器 | **1 / 2 / 3** 或**鼠标滚轮** |
| 攻击 | **鼠标左键** |
| 换弹 | **R** |
| 开关手电 | **F** |
| 交互 / 推进对话 | **E** |
| 打开 / 关闭背包 | **Tab / I** |
| 任务日志 | **J** |
| 地图 | **M** |
| 使用医疗包 | **H** |

<details>
<summary>卡关提示：完整主线顺序（含剧透）</summary>

与周伯交谈 → 找到林川日记 → 收集广播电池 → 用医疗包救治叶宁 → 回收无线电功放管 → 取得信号塔门禁卡 → 恢复广播 → 到北门撤离。

源码中已具备这条任务链、撤离结局与「重新开局」按钮；完整流程及结局后的重新开局尚未实测。

</details>

## 本地运行

无需构建，也无需安装项目包管理依赖。克隆或下载仓库后，在仓库根目录启动静态服务器。已安装 Python 时可运行：

```sh
python -m http.server 8000
```

随后打开 **[http://localhost:8000/](http://localhost:8000/)**。也可以使用已有的 Node 静态服务器，将站点目录设为仓库根目录。

## 实现与验证

游戏入口为 [index.html](index.html)，由原单 HTML 发展为入口页与本地 [mobile-controls.js](mobile-controls.js)、[mobile-controls.css](mobile-controls.css) 控制文件；游戏资源与玩法保留，运行所需文件随项目提供，无需构建。

[旧版验证记录](docs/VALIDATION.md)记载的是移动适配前的原单 HTML 版本，仅作为历史记录；当前桌面与触控仿真的独立结果见[移动端验收记录](docs/MOBILE-VALIDATION.md)。

**历史状态（2026-12-05，代码 `6e13812`，仅属当次发布）：** 移动适配已上线，Netlify 线上四尺寸布局与核心多指触控 **PASS**；PC 独立基线保留为 **20 PASS / 0 FAIL / 0 NOT_RUN**，各阶段不合并计数。真机尚未验收；Pages 完整资源一致，但受当前网络限制，浏览器导航仍在 120 秒超时。详细证据与当时未覆盖范围见[当次验收记录](docs/MOBILE-VALIDATION.md#2026-12-05-修正版发布与复核)，分次加载样本与发布文件见[托管历史](docs/HOSTING.md#2026-12-05-修正版发布历史)。

更多信息：[旧版验证记录](docs/VALIDATION.md) · [移动端指南与验证状态](docs/MOBILE.md) · [线上托管验收](docs/HOSTING.md) · [第三方来源与署名](THIRD_PARTY_NOTICES.md)
