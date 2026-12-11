---
title: 大家用 NSGo 做出了哪些真实应用？
description: 看看社区已经用 NSGo 做出来的软件和游戏：局域网传文件、菜单栏录屏、桌面宠物、统计客户端，还有纯 Go 写的小游戏。
date: 2026-12-02
category: article
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
tags: [案例, 应用, 桌面端, 移动端, 游戏]
---

判断一个框架好不好用，最直接的办法就是看它实际做出了什么产品。下面这些开源软件和游戏，都是用 NSGo 和 NSGo Game 真实打造出来的。

## 实用的桌面与手机工具

### Hando —— 跨平台局域网传文件
[Hando](https://github.com/nsgo-dev/nsgo-hando) 支持 **macOS、Windows、Linux、iOS 和 Android**。不用注册账号，也不经过云端服务器，在同一个 Wi-Fi 下就能快速互传文件、文件夹和文字，而且直接兼容 LocalSend。

### Reel —— 轻量好用的菜单栏录屏
[Reel](https://github.com/nsgo-dev/reel-app)（[reel.nsgo.dev](https://reel.nsgo.dev)）专门用来录产品演示视频：

- 藏在系统菜单栏里，一键框选区域、窗口或全屏，最高 60 fps 录制。
- 录完马上可以裁剪、加**点击自动放大**效果，还能直接导出 MP4 或 GIF。
- 内置 16 种语言，已支持 macOS，Windows 与 Linux 版本也在推进中。

### 更多小而美的效率工具
- **[NSGo Umapp](https://github.com/nsgo-dev/nsgo-umapp)**：macOS 菜单栏和 iPhone 原生客户端，随时查看 Umami 网站实时访问数据。
- **[Pet](https://github.com/nsgo-dev/pet-app)**：利用透明无边框窗口做的 macOS / Linux 桌面宠物，也可以嵌入到别的应用里。
- **[AGY Monitor](https://github.com/nsgo-dev/agy-monitor)**：常驻系统托盘的本地 Antigravity 运行状态监控小工具。

## 3D 工具与纯 Go 游戏

### Kiln —— 让 AI 也能做 3D 渲染
[Kiln](https://github.com/nsgo-dev/kiln-app) 基于 [NSGo Game](nsgo-game.md) 打造。它不需要打开图形窗口，只要写好文本描述，就能在 CPU 上自动检查模型位置有没有穿帮、直接渲染出静帧、GIF 或 MP4，非常适合 AI 边画边检查。

### 浏览器里直接能玩的小游戏
- **[星环学院（Orbit Academy）](https://github.com/nsgo-dev/orbit-academy-game)**：俯视角二次元生存动作游戏，打开浏览器就能直接玩。
- **[Ember Vigil](https://github.com/nsgo-dev/game-ember-vigil)**：一局 12 分钟的快节奏 2D 幸存者游戏，在灰烬森林里守住最后的火种直到天亮。

## 晒出你的作品

如果你也用 NSGo 做出了应用、工具库或小游戏，欢迎提交到 [Awesome NSGo](https://awesomensgo.dev/)，或者在社区投稿和大家分享！
