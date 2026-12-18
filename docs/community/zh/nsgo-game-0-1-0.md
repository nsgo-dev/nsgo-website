---
title: "NSGo Game 0.1.0：场景编辑器、2D/3D 引擎与在线服务"
description: NSGo Game 首个版本发布：纯 Go 实现的定步长游戏循环、2D/3D 渲染与物理、可由 AI 智能体驱动的场景编辑器，以及可自托管的在线服务。
date: 2026-11-27
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.1.0"
tags: [release, nsgo-game, 编辑器, 3d, 多人联机]
---

NSGo Game 0.1.0 是这款基于 NSGo 的纯 Go 游戏引擎的首个版本。它带来了定步长游戏循环、2D 与 3D 渲染和物理、支持 AI 智能体协作的可视化场景编辑器，以及构建联机游戏所需的服务端组件。

## 本次主要更新

### 构建在原生 NSGo 之上的游戏循环
`game` 包基于 NSGo 的 `RequestAnimationFrame` 运行定步长 `Loop`，自动插值绘制帧，并在切到后台时暂停。精灵、图集与动画绘制到 `Canvas` 上；`sound` 混音器负责音效、音乐和 2D 定位音频；`input` 把键盘、游戏手柄以及指针锁定下的鼠标视角统一映射为动作和轴。用 `game new` 即可创建可运行的项目，`game new -list` 可列出可选模板。

### 内置智能体协作的场景编辑器
- `game editor` 先打开启动页，随后提供场景树、图层面板、瓦片调色板，以及支持环绕、平移和飞行漫游的 3D 视口。
- 场景以带版本号的 YAML 文件保存；`game check` 会精确到文件和行号报告失效引用，`game mv` 移动文件时自动改写相关引用。
- `go tool game mcp install` 通过编辑器的 MCP 服务接入 Claude Code 或 Codex，配合原地唤起的 `⌘L` 输入框、可整体保留或撤回的多文件智能体回合，以及支持「回退到此处」的逐回合检查点。

### 2D 与 3D 渲染和物理
- `render3d` 提供 glTF 2.0 金属度-粗糙度 PBR 着色、级联阴影、HDR 色调映射、烘焙光照贴图、雾效与 KTX2 纹理，场景文件也可直接引用 glTF 模型。
- 2D 物理新增多边形、胶囊、链条形状、各类关节、形状投射与 `MoveAndSlide`；`physics3d` 新增凸包、布娃娃关节、能跟随移动平台的 `CharacterController` 以及 glTF 碰撞体。
- 2D 与 3D 物理世界都能完整保存、恢复并校验状态，并通过跨架构黄金测试保证回滚联机所需的确定性。

### 可自托管的在线服务
`game/server` 以无头定步长方式运行对局，支持匹配队列、带私密房间码的房间、逐连接限流和 Prometheus 指标。`game/net` 提供带认证的 WebSocket 与 UDP 连接及快照同步；`game/accounts` 支持游客账号升级为邮箱账号，签发的 Ed25519 令牌可由游戏服务器离线校验。

### 玩法系统、内容与工具链
- **玩法系统**：`ai` 提供带黑板的行为树、A*/HPA/导航网格寻路、ORCA 避障与影响力图，另有 `ability`、`rhythm`、`cutscene` 与程序化地牢生成。
- **内容制作**：支持读取 Tiled 地图及碰撞形状、`*.screen.yaml` HUD 界面与现成的 `SettingsMenu`、YAML 本地化词表、粒子系统，以及完全用 Go 绘制的 CC0 `placeholder` 占位素材包。
- **上手学习**：提供九章教程游戏 Star Catcher、能在源码旁直接运行示例的网页试玩场，以及中英双语文档。

完整更新日志请查看 [GitHub v0.1.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.1.0)，也可以从 [NSGo Game 首页](/zh/game/)开始了解。
