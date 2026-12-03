# 发布前本地验证记录

基线日期：2026-12-03（UTC+8）。以下为本次修改之前已完成的原件验证记录；临时审计脚本和审计目录未纳入公开仓库，这不是可直接运行的仓库测试套件。

## 证据对象与环境

- 原始 HTML：`17303337` 字节；计划逐字节保留为根目录 `index.html`。下述基线仅适用于与原件字节一致的文件。
- SHA-256：`cce8b23c5ac8b099cf05ed68fd70a4d7e240d54b6c16906d2f01a2733f6fe56c`。
- Node.js `v24.14.0`；Acorn `8.15`；Playwright Core `1.65.2`；Chrome `158.0.8127.88`；GPU：NVIDIA RTX 4060 Laptop。
- 预定发布：`YGtemple/dead-block`，GitHub Pages 使用 `main` 分支根目录；公开 HTTPS 部署尚待后续验证。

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
- 自然接敌死亡及自动入口复活。
- 页面异常、控制台 error、失败请求均为 0；观测到的外部 HTTP(S) 请求为 0。

`node --check` 和 Acorn 8.15 解析均通过。出现两项非阻断警告：`THREE.Clock` 弃用、`PCFSoftShadowMap` 回退。

## 实际边界

面板打开时玩家停止，但观测到的 7 个实体仍在移动，不能视为全世界暂停；无持久存档。

以下未覆盖：完整任务链、北门撤离、结局重开、成功获取 Pointer Lock、Edge/Firefox/Safari、移动触摸、离线断网、长时性能、公开 HTTPS。外部请求为 0 的观测不等于已经完成断网测试；本记录不声明线上部署成功。

## 本次临时审计命令（仅留档）

以下命令已在原件审计中实际执行。所引用的脚本未公开，不能在当前仓库直接复跑；这些命令仅用于审查本次发布前人工/临时验证的来源。

```text
node --expose-internals .deadblock-audit/extract-baseline.cjs
node --check .deadblock-audit/baseline.mjs
node .deadblock-audit/browser-baseline.cjs
node .deadblock-audit/browser-followup.cjs
```
