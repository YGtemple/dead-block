# 发布前本地验证记录

基线日期：2026-12-03（UTC+8）。以下为本次修改之前已完成的原件验证记录；临时审计脚本和审计目录未纳入公开仓库，这不是可直接运行的仓库测试套件。

## 证据对象与环境

- 原始 HTML：`17303337` 字节；根目录 `index.html` 发布副本与原件逐字节一致。下述基线仅适用于与原件字节一致的文件。
- SHA-256：`cce8b23c5ac8b099cf05ed68fd70a4d7e240d54b6c16906d2f01a2733f6fe56c`。
- Node.js `v24.14.0`；Acorn `8.15`；Playwright Core `1.65.2`；Chrome `158.0.8127.88`；GPU：NVIDIA RTX 4060 Laptop。
- 计划发布：`YGtemple/dead-block`，GitHub Pages 使用 `main` 分支根目录；公开 HTTPS 已完成后续验收（见下文）。

## 基线结论

| 状态 | 数量 | 含义 |
| --- | ---: | --- |
| PASS | 20 | 已覆盖的本地检查通过 |
| NOT_PROVIDED | 1 | 未提供独立暂停功能 |
| NOT_COVERED | 1 | 撤离结局与结局重开未覆盖 |

已验证的操作与运行表现：

- 本地 HTTP 200、WebGL 初始化、标题/HUD/任务显示、点击开始。
- W 移动、Shift 冲刺与体力、C 蹲下、空格跳跃、1/2/3 武器切换、左键耗弹、R 完整换弹、F 手电。
- Tab 背包开关、面板阻止玩家输入、J 日志、M 地图、右键拖动。
- 自然接敌死亡及自动出生点复位，不会重新显示入口遮罩。
- 页面异常、控制台 error、失败请求均为 0；观测到的外部 HTTP(S) 请求为 0。

`node --check` 和 Acorn 8.15 解析均通过。出现两项非阻断警告：`THREE.Clock` 弃用、`PCFSoftShadowMap` 回退。

## 公开 HTTPS 线上验收

日志时间：`2026-12-03T17:46:21Z`–`2026-12-03T17:47:08Z`。目标为 [https://ygtemple.github.io/dead-block/](https://ygtemple.github.io/dead-block/)，没有使用本地服务器、路由拦截或本地文件替代线上页面。

- GitHub Pages 主文档返回 **HTTPS 200**，TLS 1.3；主文档网络传输完成，CDP 统计的解压字节数为 `17,303,337`，与发布文件长度一致。
- 本轮没有从 Chrome DevTools 响应缓存中取得原始正文 SHA-256，因此没有把线上完整正文哈希写成通过；本地发布副本仍核对为 `cce8b23c5ac8b099cf05ed68fd70a4d7e240d54b6c16906d2f01a2733f6fe56c`。
- Chrome `158.0.8127.88` 在 NVIDIA GeForce RTX 4060 Laptop GPU 上完成 WebGL 绘制，并加载内嵌手枪、步枪、撬棍与手部模型。
- 使用真实鼠标和键盘完成：点击开始、W 前进、1/2/3 切换武器、左键射击并观察弹药减少、Tab 背包、J 任务日志、M 地图、鼠标视角与右键拖动 fallback。
- 线上运行期间 `console error`、未捕获 `pageerror`、`requestfailed` 和跨域 HTTP(S) 请求均为 `0`。出现的两条 Three.js 弃用/兼容警告与本地基线一致，不影响本轮功能检查。
- 本轮浏览器以 `drag` fallback 运行，未声称 Pointer Lock 成功；浏览器、临时 profile 均已正常清理。

完整任务链、北门撤离、结局后重新开局仍未覆盖；本记录也不替代 Edge、Firefox、Safari、移动触摸、断网模式和长时间性能测试。线上逐项原始记录保留在工作区的临时审计目录，不作为仓库运行时依赖。

## 实际边界

面板打开时玩家停止，但观测到的 7 个实体仍在移动，不能视为全世界暂停；无持久存档。

以下仍未覆盖：完整任务链、北门撤离、结局重开、成功获取 Pointer Lock、Edge/Firefox/Safari、移动触摸、离线断网、长时性能。外部请求为 0 的观测不等于已经完成断网测试。公开 HTTPS 的实际运行结果见上文；完整线上响应正文的 SHA-256 仍未取得。

## 本次临时审计命令（仅留档）

以下命令已在原件审计中实际执行。所引用的脚本未公开，不能在当前仓库直接复跑；这些命令仅用于审查本次发布前人工/临时验证的来源。

```text
node --expose-internals .deadblock-audit/extract-baseline.cjs
node --check .deadblock-audit/baseline.mjs
node .deadblock-audit/browser-baseline.cjs
node .deadblock-audit/browser-followup.cjs
```
