---
title: "NSGo Game 0.6.0：流体与布料模拟、硬件路径追踪与动漫风渲染"
description: 升级至 NSGo v0.7.0 并接入内置更新器，fluid3d 新增 FLIP 液体与火焰，布料可相互碰撞，扩展 glTF 支持，路径追踪转向 GPU 硬件加速，并带来卡通与动漫风渲染和更强的 online/gameserver。
date: 2026-12-18
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.6.0"
tags: [release, nsgo-game, 物理模拟, gltf, 渲染]
---

NSGo Game 0.6.0 升级到 NSGo v0.7.0 并改用其内置更新器，新增液体、火焰模拟和可相互碰撞的布料，扩展了 glTF 支持，把更多路径追踪工作交给 GPU，还带来了动漫风渲染和功能更完整的游戏服务器。

## 本次主要更新

### NSGo v0.7.0 与内置更新器
根模块、工具、示例和项目模板全部升级到 NSGo v0.7.0。编辑器发布时改为附带一份签名的 `nsgo-update.yaml`，由 NSGo 内置更新器读取，不再依赖 Sparkle。

### 液体、火焰与布料
- `fluid3d.LiquidDomain` 提供带障碍物的确定性 FLIP 液体模拟，并可通过 `SurfaceSDF` 提取液面。
- 可选的火焰模拟加入燃料与火焰网格；`SourceMask` 让任意网格或平面都能作为发射源，`buoyancy` 取负值时冷烟会下沉并积聚。
- 多块布料可通过共享的 `cloth3d.contactGroup` 相互碰撞，还可选择开启粒子自碰撞与连续的 `cloth3d.meshSelfContact`。

### glTF 扩展
- `KHR_animation_pointer` 通道可在导入和导出时驱动材质、灯光和相机动画。
- `gltf.CompressGLB` 写出 meshopt 压缩的 GLB；借助 `MSFT_lod`，多节点 `.glb` 中的每个节点都能各自切换 LOD。
- `VRMC_materials_mtoon` 1.0 材质导入为卡通着色，`ExportGLB` 会把灯光写成 `KHR_lights_punctual`，以 `_` 开头的自定义顶点属性也能完整往返。

### 硬件路径追踪
主光线与反弹光线通过硬件 BVH 通道追踪，直接光照、可见性测试和镂空阴影都在 GPU 上批量计算。面光源支持 `shape: disk` 圆形发光体，方向光的 `angle` 可柔化日光阴影，相机的 `dof.fStop` 与 `dof.focusObject` 则带来薄透镜景深。

### 卡通与动漫风渲染
`render3d` 新增动漫水粉与赛璐珞着色，以及描边和胶片后期处理（`AnimePostPass`）。卡通材质支持 `toon.faceShadow` 脸部阴影阈值图、阶梯高光和头发高光带，描边宽度也能按顶点或贴图调整。

### 联机与玩法完善
- **游戏服务器**：`online/gameserver` 新增 `Host.Do`、`Host.Call` 与 `Host.OnDrain`，带按键排队写入 `SaveQueue` 的 `Autosave`、自定义监控指标和按房间关闭的 `Rooms.Close`，对局改在工作池中创建。
- **更轻的包**：`physics3d`、`world3d`、`stats`、`inventory` 和 `ability` 不再链接 NSGo，无头服务器和工具的体积更小。
- **渲染细节**：支持反向 Z 深度、纯 Go 实现的 MikkTSpace 切线，蒙皮计算并行进行，并跳过相机和阴影都看不到的部件。

## 升级时需要注意

- **拆分的包**：`physics3d` 的调试绘制移至 `physics3d/physics3ddebug`，`TilemapStreamer` 移至 `world3d/tilemapstream`；`stats`、`inventory` 和 `ability` 的 `SavePart` 方法改为返回 `savepart.Part`。
- **渲染变化**：内置 WGSL 着色器已适配反向 Z，`StaticMegaBatchOptions` 不再可比较，次表面的光照包裹会随表面曲率缩放。
- **更严格的加载**：`ParseYarn` 和 `game check` 会拒绝指向不存在节点的 `<<jump>>`；目标未知的 glTF 动画通道改为列入 `Animation.Skipped`，不再导致加载失败。
- **回放兼容**：`spatial.Hash` 查询恢复按插入顺序返回，在 v0.4.0 及之后录制的回放会因此发生变化。

完整更新日志请查看 [GitHub v0.6.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.6.0)，或前往 [NSGo Game 首页](/zh/game/)了解更多。
