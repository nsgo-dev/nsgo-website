---
title: "NSGo Game 0.4.0：AI 协作编辑器、场景流式加载与完整联网后端"
description: 0.4 系列为编辑器带来 AI 智能体与插件，场景支持流式加载和可复用参数，3D 新增光照烘焙与地形，gameui 更加完善，过场动画支持 3D，联网服务可完全自托管。
date: 2026-12-08
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.4.0"
tags: [release, nsgo-game, 编辑器, 联网, 3d]
---

NSGo Game 0.4 是迄今规模最大的一次更新：v0.4.0 到 v0.4.3 四个标签同日发布，更新日志累计约 1700 条。编辑器接入了 AI 智能体和插件体系，场景支持流式加载和参数化复用，3D 有了光照烘焙和地形，联网模块也扩展成了一套可以自托管的完整后端。

## 本次主要更新

### 支持智能体与插件的编辑器
- 内置智能体可以对接任意 Anthropic 或 OpenAI 格式的接口，本地智能体支持 Claude Code、Codex 和 Gemini CLI（`gemini --acp`）。用量记录在 `.nsgo/usage.yaml`，可以按周、按请求或按工具调用次数设置开销上限。
- 编辑器的 MCP 服务新增实时试玩工具、带版本校验的 `scene_edit` 写入和素材缩略图拼版，并内置 `nsgo-game` 智能体技能。
- 插件可以扩展智能体工具、右键菜单、设置页、导入器、预览和构建钩子。插件既能写成 Go 模块（`game plugin new/add/sync`），也能写成放在 `editor/plugins/` 下、在沙箱中运行并支持热重载的 TSX 脚本。
- 性能分析面板新增 **GPU**、**Frame Debug** 和 **Monitors** 标签页，并支持 CPU 采样和堆快照。

### 场景格式：流式加载、参数与规则
- 场景可以用 `partition:` 网格和 `dataLayers:` 划分区块，运行时由 `sceneformat.Streamer` 按需加载和卸载；`go tool game partition` 和 `game release` 会预先生成分区数据。
- 可复用场景能声明带类型的参数，检查器里一步就能把字段提升为参数；信号连接也支持 `when` 条件和表达式参数。
- 新增 8 种角色控制行为组件（`platform`、`eight_direction`、`tile_movement`、`car`、`drag_drop`、`turret`、`line_of_sight`、`path_agent`），以及 `path2d`、`line2d`/`polygon2d`、`vcam`、`smart_object`、`map_event` 和场景 `sound` 音源。
- `BuiltScene.Instantiate`、`QueueFree` 和零分配的 `InstancePool` 可以在运行时生成场景实例。

### 3D：光照烘焙、地形与体积雾
新增纯 Go 实现的光照贴图与光照探针烘焙器 `render3d/lightbake`，烘焙结果存放在 `*.lightmaps.yaml` 附属文件中，场景加载时自动读取。场景还新增了带 LOD 和植被的 `terrain:` 地形、局部体积雾、支持 `.cube` 文件的 LUT 调色、KTX2 与 `KHR_texture_basisu` 纹理、更多 CSG 形状、glTF 变形权重与内置灯光，以及 3D 公告板粒子。`scenemodel.Renderer` 现在也能在运行时增删物体。

### gameui 与无障碍
新增 `ScrollList`、支持输入法的 `TextField`/`TextArea`、`Dropdown`、`MenuButton`、`Tabs` 和模态层 `Layers`。界面文件新增 `list`、`slider`、`toggle`、`image` 节点，并支持命名状态、数据绑定，以及在 v2 片段中逐处覆盖属性。界面会向屏幕阅读器提供无障碍节点，还可以开启单键焦点扫描、全局文字缩放和首次启动的无障碍引导；编辑器则能模拟色觉障碍来预览场景。

### 3D 过场动画
时间线过场动画现在可以在 3D 场景中播放，提供 `shot`、`orbit`、`dolly` 等镜头动作，结束时可用 `blendOut` 平滑切回游戏镜头。新增 `signal`、`activation`、`animation` 轨道和双骨骼 `ik` 轨道，镜头切换由 `camera.Director` 统一调度。

### 联网、工具与平台
- **联机同步**：新增带 RPC 的强类型 `Router`、按玩家划分的兴趣范围管理与带宽预算、客户端拥有的实体、UDP 与 WebSocket 压缩、拥塞控制、局域网发现，以及 `NewListenHost` 主机模式。
- **后端服务**：账号系统新增 OIDC 与 Apple 登录、邮箱验证、封禁和管理 API；另外新增可自托管的社交、经济、实时消息和数据分析服务，以及基于 SQL 的排行榜排名、`gameserver` 零停机切换和压测机器人。
- **平台接入**：新增 Steam 和 Epic Online Services 接入层、微信与抖音小游戏发布、App Store 与微信支付校验，以及国内防沉迷合规支持。
- **开发工具**：新增 `game mod`、`game migrate`、带签名的插件库、商店截图采集，MCP 也新增了游戏状态对比、日志读取、UI 树和 3D 场景检查等工具。

## 升级时需要注意

- **项目文件**：运行 `game migrate`，把版本 1 的 `game.yaml` 升级到版本 2，原来的 `editor.plugins` 会移到顶层的 `plugins:`。
- **scene3d**：改用 `Node.SetParent(parent, keepWorld)` 代替 `Reparent`/`ReparentKeepWorld`，用 `CullFrustum`/`QueryFrustum` 代替 `QueryFrustumVolume`。
- **联机同步**：`ReplicationVersion` 升到 3，`ServerWorld.Spawn` 改为接收可变参数 `SpawnOption`。
- **其他 API 变更**：`render3d.GPUTimer` 改为基于 GPU 时间戳查询；`liveops.Ads` 改用 `BreakHooks`；自定义的 `accounts` 和 `cloudsave` 存储需要实现新增的方法；`save.DirtyState` 已弃用，请改用 `QuitGuard`。

0.4 系列没有单独的 GitHub Release 页面，完整变更请查看 [NSGo Game 更新日志](https://github.com/nsgo-dev/nsgo-game/blob/main/CHANGELOG.md)，也可以从 [NSGo Game 首页](/zh/game/)开始了解。
