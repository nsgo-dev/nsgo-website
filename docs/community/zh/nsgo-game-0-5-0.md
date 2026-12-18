---
title: "NSGo Game 0.5.0：NSGo Launcher、光照烘焙与绒面/次表面材质"
description: 原生 NSGo Launcher 桌面中心、面光源烘焙与更完整的 CPU 路径追踪、绒面与次表面材质，以及动画重定向，汇总 0.5.0 至 0.5.4 的全部更新。
date: 2026-12-09
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.5.0"
tags: [release, nsgo-game, 启动器, 光照烘焙, 材质]
---

NSGo Game 0.5.0 带来了 NSGo Launcher 桌面中心；随后两天内发布的 0.5.1 至 0.5.4 补丁版本又陆续加入了面光源烘焙、更贴近光栅化效果的路径追踪器、绒面与次表面材质，以及动画重定向。

## 本次主要更新

### NSGo Launcher
`game launcher` 会打开一个原生桌面中心，同时管理 NSGo Game 项目（`game.yaml`）和独立的 NSGo 应用（`nsgo.yaml`）。在这里可以启动场景编辑器、运行 `nsgo build` 与 `game release` 流水线，还内置了 Kiln 3D 建模工作区、可运行的示例、全部 27 个游戏模板和 7 个 NSGo 应用模板、离线文档阅读器和插件系统。0.5.1 又加入了应用/游戏两种工作区模式、带签名校验的插件与资源市场、社区和组件视图、九个内置 Kiln 示例，并提供 macOS、Windows、Linux 的 x64 与 arm64 安装包。

### 光照烘焙与路径追踪
- `lightbake.BakeScene` 可烘焙标记为 `bake: static` 的面光源，软阴影的半影随光源尺寸变化。
- `RenderCamera` 与 `game render -renderer pathtrace` 现在支持面光源，并按光栅化器的画法追踪蒙皮与变形网格、地形、毛发、贴花、顶点色以及 3D 文字和精灵。
- 编辑器新增可停靠的「3D 烘焙、渲染与导出」面板，集中处理光照贴图、CSG 转 GLB、路径追踪预览和 `ExportGLB`。

### 绒面、次表面与更丰富的材质
- 材质文件新增 `sheen` 和 `subsurface`，导入时会把 `KHR_materials_sheen`、`KHR_materials_diffuse_transmission` 与 `KHR_materials_volume` 转换过来。
- `heightMap` 提供视差浮雕效果；`toon` 块支持 `smoothness`、`threshold` 和 `shadowColor`，蒙皮模型也能使用卡通着色和描边。
- `ExportGLB` 可导出清漆、折射率、无光照、透射、变形目标、动画和 `_LOD<n>` 层级，并列出 glTF 无法承载的材质设置。

### 动画重定向
`anim3d.Retarget` 能把为一套骨架制作的动画播放到另一套骨架上，`Library` 则可从多个 glTF 文件中整包重定向动画。骨骼映射新增 `quadruped` 四足预设和自定义预设，蒙皮关节下的 glTF 碰撞节点会自动成为逐骨骼的受击盒。

### 渲染与工具链打磨
- **光影效果**：级联方向光阴影、面光源软阴影、支持法线贴图的受光贴花，以及 OpenEXR `.exr` 天空全景图。
- **示例项目**：新增 `showcase3d`，一座日落时分的小镇广场，包含蒙皮角色、物理天空、雾效、泛光和 GPU 萤火虫。
- **错误与检查**：`sceneformat.FieldError` 和 `scenemodel.ObjectError` 会指出出错的字段或对象，`game check` 也开始检查文字样式、LDtk 关卡和 3D 文字字体。

## 升级时需要注意

- **NSGo v0.6.0**：0.5.4 升级到 NSGo v0.6.0，模板和编辑器要求的最低 Go 版本提高到 1.27.5。
- **测试辅助函数**：0.5.1 移除了 `random.AssertDeterministic` 和 `AssertDeterministicSteps`，请改用 `randomtest.AssertDeterministic` 与 `randomtest.AssertDeterministicSteps`。
- **gameui**：其类型现为 `gameui/gamewidget` 的别名，源码无需修改，但 `%T` 和 `reflect` 会显示新的包名。

完整更新内容请查看 [GitHub v0.5.4 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.5.4)，或前往 [NSGo Game 首页](/zh/game/)了解更多。
