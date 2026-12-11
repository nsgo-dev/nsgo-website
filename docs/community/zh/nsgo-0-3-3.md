---
title: NSGo 0.3.3：支持 HDR 显示、14 种语言官网与纯 Go 安装包
description: 桌面端支持 HDR 与硬件视频零拷贝，Windows 安装包不再依赖外部工具，官网和文档扩展到 14 种语言。
date: 2026-11-25
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.3.3
tags: [release, hdr, gpu, windows, cli, 多语言]
---

NSGo 0.3.3 带来了桌面端 HDR 显示、更轻量的 Windows 安装程序、更灵活的命令行扩展，以及覆盖 14 种语言的官网与文档。

## 本次主要更新

### 桌面端 HDR 显示与零拷贝视频渲染
- macOS、Windows 和 Linux 均已支持 HDR 画面输出，并能读取显示器的 HDR 亮度能力。
- Windows 和 Linux 上支持零拷贝导入硬件解码视频帧，播放高清视频更省 CPU。

### 纯 Go 生成 Windows 安装包
`nsgo build` 现在直接用纯 Go 生成原生 Windows 安装和卸载程序，不再需要提前安装 NSIS，并支持直接覆盖升级旧版本。

### 命令行自动识别项目版本与扩展
全局安装的 `nsgo` 会自动切换到当前项目锁定的版本运行，避免多项目版本冲突；同时也支持用 `nsgo <子命令>` 直接调用扩展工具。

### 官网与文档扩展至 14 种语言
除中英文外，官网与公开文档新增繁体中文、日语、韩语、西语、法语、德语、葡语、俄语、意语、越语、印尼语和土耳其语。

### 更多跨平台能力与更小体积
- 新增 Linux 背景模糊、Linux/Windows 系统定位、局域网权限、iOS 分享收件箱、Android 远程终端等能力。
- 未使用的视频、WebView、着色器等模块不再打进安装包，整体体积更小。

完整变更列表请查看 [GitHub v0.3.3 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.3.3)。
