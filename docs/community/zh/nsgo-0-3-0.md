---
title: NSGo 0.3.0：音视频、画中画、传感器与终端应用全面升级
description: 补齐全平台音频、画中画和扫码拍照，支持直接运行在终端里，并大幅完善打包发布与内存回收。
date: 2026-11-23
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.3.0
tags: [release, 音视频, 发布, 终端, mcp, 组件]
---

NSGo 0.3.0 是一次全面的功能跃升，把音视频、硬件传感器、终端运行、应用打包和内存管理全都往前推进了一大步。

## 本次主要更新

### 全平台音频、录音与画中画
- 音频播放与无缝循环覆盖 Windows、Linux、Android 和 Web，桌面端新增麦克风录音。
- macOS、tvOS、Android 和 Web 均支持原生画中画（Picture in Picture）播放。

### 扫码、拍照与设备传感器
- 跨平台扫码覆盖 macOS、Windows、Linux 和 Android，桌面端新增直接拍照，Android 和 Windows 新增语音识别。
- 支持读取网络状态、设备温度压力、屏幕刷新率、折叠屏角度以及局域网设备发现。

### 一站式打包与商店发布
- 支持直接上传到 TestFlight 和 Google Play，并在上传前自动做基础校验。
- 新增 Flatpak、MSIX、AppImage、Homebrew Cask、winget 清单和 macOS 通用包等多种分发格式。

### 直接在终端里运行 NSGo 应用
现在可以把 NSGo 应用直接跑在 macOS、Windows 和 Linux 的终端界面里；内置终端组件也支持图片显示、剪贴板、鼠标操作和搜索。

### 更多内置组件与彻底的内存回收
- 新增代码编辑器、多语言表情选择器、拖拽与纵向滑块，以及 Android 模糊和 Web 液态玻璃效果。
- 关闭窗口、弹窗、页面和着色器时，相关内存都会完整释放，长时间运行更稳。

完整变更列表请查看 [GitHub v0.3.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.3.0)。
