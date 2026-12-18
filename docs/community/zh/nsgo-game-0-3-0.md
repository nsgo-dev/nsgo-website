---
title: "NSGo Game 0.3.0：统一 game 命令、更清晰的包名与更小的下载体积"
description: 体积检查、项目文件检查和网络协议代码生成并入 game 命令，与标准库重名的包全部改名，模块下载体积减少约 14.6 MB。
date: 2026-11-28
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.3.0"
tags: [release, nsgo-game, 命令行, 包结构, 寻路]
---

NSGo Game 0.3.0 是一次面向长期使用的整理：零散的工具并入 `game` 命令，包名改得名副其实、不再与标准库撞名，臃肿的大包按职责拆分，模块下载体积也减少了约 14.6 MB。

## 本次主要更新

### 统一到 `game` 命令的项目工具
- `game size` 按体积预算检查构建产物，支持 WebAssembly、Android AAB/APK 和 iOS IPA。
- `game project` 通过 `check`、`fmt`、`sync`、`targets` 检查、格式化并同步项目的 `game.yaml`。
- `game wire` 为 `*.wire.yaml` 协议定义生成并校验 Go 与 TypeScript 编解码器，也可直接写进 `go generate`。
- 三者都以 `go tool game ...` 运行，与其他 `game` 子命令一致：执行失败返回 1，用法错误返回 2。

### 名副其实的包名
与标准库重名的包都换了名字：`debug` 改为 `gamedebug`，`online/accounts/token` 改为 `authtoken`，`plugin` 改为 `gameplugin`。另一些包也改成更直白的名称：3D 射线车辆叫 `vehicle3d`，全屏着色器后处理叫 `postfx`，专用服务器叫 `gameserver`，图集打包器叫 `atlaspack`。

### 职责更单一的包
- 寻路从 `ai` 中独立为 `pathfind`，3D 导航从 `world3d` 中独立为 `pathfind3d`，3D 掩体点生成移到 `ai/cover3d`。
- Yarn 对话运行时拥有独立的 `dialogue` 包，`perf` 拆分为 `mempool` 和 `spatial`。
- `online/cloudsave` 不再自带数据库驱动，SQLite 与 Postgres 存储分别放在 `sqlitestore` 和 `pgstore` 中。

### 新增寻路辅助接口
`pathfind.NavMesh.AppendSamples` 可在导航网格上按网格间距或多边形中心生成确定性的采样点；`pathfind.NavMeshQuery.PathLength` 计算两点间的路径长度，预热后不再产生内存分配。

### 更轻的模块与更规整的示例
- **下载更小**：pixelfx 对照参考图移入独立的测试模块，模块下载体积减少约 14.6 MB。
- **示例项目**：所有示例统一使用 `dev.nsgo.game.examples.<目录名>` 作为应用 ID，视觉小说示例更名为 `examples/observatory`。
- **项目模板**：新建项目默认依赖首个采用新结构的版本，确保与文档描述的包和路径一致。

## 升级时需要注意

- **命令迁移**：用 `go tool game size`、`go tool game project`、`go tool game wire` 替代已移除的 `cmd/sizecheck`、`cmd/gameproject` 和 `cmd/gamewire`；`game project` 的 `-check` 参数需要写在子命令之前。
- **包更名与迁移**：请更新以下包的导入路径：`gamedebug`、`authtoken`、`gameplugin`、`vehicle3d`、`postfx`、`gameserver`、`atlaspack`、`pathfind`、`pathfind3d`、`dialogue`、`mempool`、`spatial`，以及迁至 `tooling/` 下的 `refs` 和 `playtest`。
- **云存档与掩体点**：用 `sqlitestore.Open` 或 `pgstore.Open` 替代 `sqlstore.OpenSQLite`/`OpenPostgres`，用 `cover3d.FromWorld` 替代 `World.GenerateCoverPoints`。

完整更新日志请查看 [GitHub v0.3.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.3.0)，也可以从 [NSGo Game 首页](/zh/game/)开始了解。
