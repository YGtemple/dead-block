# 第三方来源与署名

本文件记录游戏中已识别的第三方组件与素材，保留原始来源和许可声明。它不为整个 Dead Block 项目指定许可证，也不表示未具名资源自动适用下列许可。

核验日期：2026-12-03。游戏以单 HTML 内嵌资源分发；来源链接用于溯源，不代表运行时需要从这些地址下载文件。

## Three.js r187

内嵌 Three.js 版本为 **r187 / 0.187.0**。版本和 MIT 许可已与上游 [package.json](https://github.com/mrdoob/three.js/blob/r187/package.json)、[LICENSE](https://github.com/mrdoob/three.js/blob/r187/LICENSE) 核对。

保留上游完整许可文本：

```text
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## meshoptimizer · 网格简化工具

游戏内嵌的 WebAssembly 网格简化工具包含 `meshopt_simplify` 等导出。Three.js r187 随附的 [meshopt_simplifier.module.js](https://github.com/mrdoob/three.js/blob/r187/examples/jsm/libs/meshopt_simplifier.module.js) 标注其构建自 **meshoptimizer 1.1**；下文保留该上游固定版本的 [MIT 许可证](https://github.com/zeux/meshoptimizer/blob/v1.1/LICENSE.md)。本次未将内嵌 WASM 与上游二进制做逐字节比对。

```text
MIT License

Copyright (c) 2016-2026 Arseny Kapoulkine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 武器模型 · 3D Assets

以下三件武器的官方资产页均标注 **CC0 1.0 Universal**，页面发布者为 **3D Assets / 3dassets.dev**。资产页列出的 CDN 文件标识与游戏原有元数据一致。CC0 不强制要求署名，此处保留出处方便查阅。

| 游戏内用途 | 资产与来源 | 原始模型地址 |
| --- | --- | --- |
| 手枪 | [Mega Weapon Pack — Service Pistol](https://3dassets.dev/assets/mega-weapon-pack-service-pistol-f84987cb) | [33296/v1/model.glb](https://cdn.3dassets.dev/assets/33296/v1/model.glb) |
| 步枪 | [FPS Survival Forest Outpost — Scout Carbine, Folding Stock](https://3dassets.dev/assets/fps-survival-forest-outpost-weapon-scout-carbine-55d669ba) | [32651/v1/model.glb](https://cdn.3dassets.dev/assets/32651/v1/model.glb) |
| 撬棍 | [Mega Weapon Pack — Crowbar](https://3dassets.dev/assets/mega-weapon-pack-crowbar-1d6e0579) | [33413/v1/model.glb](https://cdn.3dassets.dev/assets/33413/v1/model.glb) |

许可参考：[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) · [3D Assets 许可说明](https://3dassets.dev/license)。游戏对武器进行第一人称视角的尺寸、朝向、定位和材质适配。

## 手部模型 · BabylonJS / Assets

- 资源：**WebXR HandMeshes**，右手 `r_hand_rhs.glb`、左手 `l_hand_rhs.glb`。
- 保留游戏原有元数据中的署名：**BabylonJS/Assets contributors, WebXR HandMeshes**。
- 来源：[右手模型](https://github.com/BabylonJS/Assets/blob/master/core/HandMeshes/r_hand_rhs.glb) · [左手模型](https://github.com/BabylonJS/Assets/blob/master/core/HandMeshes/l_hand_rhs.glb)。
- 许可：**Creative Commons Attribution 4.0 International（CC BY 4.0）**；[许可全文](https://creativecommons.org/licenses/by/4.0/legalcode.en)。
- 上游依据：[仓库说明](https://github.com/BabylonJS/Assets/blob/master/README.md)声明，除资产文件夹另有说明外，资源以 CC BY 4.0 提供；[根许可证](https://github.com/BabylonJS/Assets/blob/master/LICENSE)为 CC BY 4.0，核验时 [HandMeshes 目录](https://github.com/BabylonJS/Assets/tree/master/core/HandMeshes)未见单独的例外许可。
- 游戏内处理：第一人称持握位置、旋转和缩放适配，替换显示材质、重算法线，并添加程序生成的袖口几何。资源已内嵌于 HTML。发布整理保留了现有游戏处理，未重新修改模型。
- 资源按原许可提供，不附带保证；该署名不表示上游对本游戏的认可。

上游核验对象为当时的 `master`；现有内嵌模型没有记录对应的上游提交号，本次未与上游模型做二进制一致性比对。上述精确署名字符串来自游戏原有元数据。

## 其他内嵌资源

游戏还包含城市贴图、人物等内嵌资源。现有文件未为其中每项提供可确认的作者与来源，本次保留原文件及其现有信息，没有补造归属或授权。复用具体资源时，应按其可确认的原始许可处理；上文的 MIT、CC0 或 CC BY 4.0 不会自动覆盖这些资源。
