---
title: NSGo 0.2.0：鸿蒙预览支持、Apple 内购与透明悬浮窗
description: 新增鸿蒙应用实验性构建、Apple StoreKit 2 应用内购买，以及适合桌面小工具的无边框透明与鼠标穿透窗口。
date: 2026-11-19
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.2.0
tags: [release, 鸿蒙, storekit, desktop, webview]
---

NSGo 0.2.0 开启了鸿蒙平台的实验性支持，内置了 Apple 应用内购买，并加入了做桌面悬浮窗、桌宠和效率工具非常实用的透明窗口控制。

## 本次主要更新

### 鸿蒙预览支持
现在可以通过命令行构建、运行和测试鸿蒙应用，底层驱动原生 ArkUI 视图渲染。

### Apple StoreKit 2 应用内购买
在配置中开启内购后，macOS、iOS 和 tvOS 应用可以直接查询商品价格、发起支付、恢复购买并监听订单变化，Go、TSX 与自动化测试全面支持。

### 透明悬浮窗与鼠标穿透
- 支持创建无边框、无阴影、不在任务栏显示的透明窗口和自适应大小面板。
- 支持鼠标事件穿透、跨桌面空间常驻显示以及监听当前前台应用，非常适合做桌面宠物、提词器和轻量浮窗工具。

### 实时像素画面与更流畅的缩放
- 支持直接向界面推送实时像素帧，无需反复图片编解码。
- Windows 拖拽缩放窗口时实时重绘，不再出现旧画面拉伸；WebView 新增 Cookie 写入和双指缩放控制。

完整变更列表请查看 [GitHub v0.2.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.2.0)。
