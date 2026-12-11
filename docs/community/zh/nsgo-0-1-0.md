---
title: NSGo 0.1.0：用 Go 写一次，全平台原生运行
description: NSGo 首个正式版本发布：写一套代码，即可在手机、桌面、电视、手表、网页和小程序上以原生界面运行。
date: 2026-11-16
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.1.0
tags: [release, 公告, 跨平台]
---

NSGo 0.1.0 是我们的第一个正式版本。你可以用 Go 或 TSX 写一次界面，就能在手机、平板、电脑、电视、手表和网页上，直接用各系统自己的原生控件运行。

## 为什么做 NSGo？

很多跨平台框架要么在网页里套壳，要么自己重画整套界面，文字、输入法和无障碍总觉得差一口气。NSGo 选择把每个平台最核心的交互交回给系统原生视图：

- **一台 Mac 打包全平台**：只需 Go 和 Xcode，即可构建 macOS、iOS、tvOS、watchOS、Windows、Linux、Android 和 Web，并实验性支持微信、QQ、支付宝与抖音小程序。
- **真正的原生体验**：文字渲染、系统输入法、惯性滚动、右键菜单和无障碍朗读全部使用系统原生控件。
- **上手直觉、性能轻量**：支持熟悉的 Flexbox / Grid 布局和 Tailwind 样式写法，数据变化时只精准更新受影响的界面节点。
- **开箱即用的组件与系统能力**：内置从按钮、表格、图表到编辑器、终端的丰富组件，同时封装了通知、文件选择、多窗口、托盘图标和全局快捷键等常用能力。
- **完整的开发工具链**：自带项目初始化、热重载、调试工具、自动化测试以及多平台打包能力。

感谢所有关注和参与首个版本的开发者！完整说明见 [GitHub v0.1.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.1.0)，或直接从[快速开始文档](../../public/zh/getting-started.md)上手体验。
