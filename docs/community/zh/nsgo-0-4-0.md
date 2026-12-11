---
title: NSGo 0.4.0：把复杂组件直接拷贝进项目自由修改
description: 新增 nsgo add 组件拷贝工具，支持打包独立 watchOS 手表应用、macOS 快速预览和鸿蒙原生标签栏。
date: 2026-11-28
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.4.0
tags: [release, cli, watchos, macos, 鸿蒙, gpu]
---

NSGo 0.4.0 带来了源码级组件拷贝工具，让聊天框、代码编辑器等复杂界面可以像自己的代码一样随意定制，同时补齐了手表、macOS 和鸿蒙的多项原生体验。

## 本次主要更新

### 拷贝组件源码，按需深度定制
执行 `nsgo add` 可以直接把官方或团队仓库里的复杂组件源码拷贝到你的项目里，自动处理导入路径和许可证记录。后续上游有更新时，可以用 `nsgo diff` 对比改动，不需要时用 `nsgo remove` 干净移除。

### 独立 watchOS 应用与数码表冠
现在可以直接打包独立上架 App Store 的 watchOS 应用，支持监听 Apple Watch 数码表冠的旋转操作，同时保留原生的滚动和语音播报体验。

### macOS 快速预览与鸿蒙原生标签栏
- **macOS QuickLook**：支持为自定义文档提供空格键快速预览和 Finder 缩略图。
- **鸿蒙增强**：新增原生底部标签栏，WebView 也能正常保持登录 Cookie 和配置。
- **字体与图形**：支持可变字体、画布着色器和 3D GPU 纹理。

## 升级时需要注意

- `nsgo.yaml` 现在会严格检查拼写错误和未知字段，运行 `nsgo check` 可快速排查。
- 游戏引擎命令行工具已拆分为独立的 `nsgo-game` 工具，不再内置在主 CLI 中。
- `nsgo test` 默认只运行当前目录测试，如需递归测试子目录请加上 `./...`。

完整变更说明请查看 [GitHub v0.4.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.4.0)。
