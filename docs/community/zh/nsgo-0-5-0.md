---
title: NSGo 0.5.0：支持微信与抖音小游戏，TSX 提速最高 7 倍
description: 新增微信和抖音小游戏构建目标，TSX 运行速度大幅提升，并支持把 AI 操作直接录制成自动化测试。
date: 2026-12-04
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.5.0
tags: [release, 小游戏, tsx, mcp, desktop]
---

NSGo 0.5.0 拓展了小游戏平台支持，大幅提升了 TSX 运行性能，并让自动化测试和桌面端交互更省心。

## 本次主要更新

### 支持微信与抖音小游戏
新增微信小游戏和抖音小游戏两个实验性目标。界面会完整绘制到小游戏画布上，支持音频、网络、键盘、分包加载，也可以直接通过命令行发布。

### TSX 运行速度提升 2–7 倍
TSX 底层引擎从 `goja` 升级为 `moejs`，执行速度快了 2 到 7 倍，内存分配大幅减少，同时能更准确地限制脚本的内存上限。

### 把操作直接录制成自动化测试
当 AI 助手通过 `nsgo mcp` 操作运行中的应用时，可以自动记录每一步交互，并导出一份可直接运行的 Go 自动化测试文件，方便后续反复回归验证。

### 更自然的桌面端体验
- 支持把应用里的文件直接拖到系统文件管理器（Finder、资源管理器等），也支持往剪贴板写入文件。
- 桌面窗口默认采用与内容融合的标题栏，重新打开时可平滑恢复上次的位置和大小。
- 新增电量状态监听、macOS 应用内摄像头预览，以及多键组合快捷键。
- 滚轮滚动手感优化，无头软件 3D 渲染速度提升约 7 倍。

### 公式与图表拆成独立插件
数学公式和 Mermaid 图表从核心库拆出，合并到 [NSGo Rich](https://github.com/nsgo-dev/nsgo-rich) 中，按需引入即可，不再拖累普通应用的体积。

## 升级时需要注意

- 桌面窗口默认使用融合标题栏；如需保留传统系统标题栏，可在窗口设置中切换回系统样式。
- 需要渲染数学公式或 Mermaid 图表的项目，请改为按需引入 [NSGo Rich](https://github.com/nsgo-dev/nsgo-rich) 插件。

完整变更与迁移说明请查看 [GitHub v0.5.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.5.0)，上手教程见[快速开始文档](../../public/zh/getting-started.md)。
