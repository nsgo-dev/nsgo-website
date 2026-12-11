---
title: NSGo 0.3.4：一行命令安装，开箱更快上手
description: 官方提供预编译安装包和一键安装脚本，支持从模板快速建项目，并新增终端组件和 Web 帧率面板。
date: 2026-11-26
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.3.4
tags: [release, cli, web, android, gpu]
---

NSGo 0.3.4 重点优化了安装体验和日常调试工具，让新手几分钟内就能跑起第一个应用。

## 本次主要更新

### 一键安装，不用手动编译
现在每个版本都会提供 macOS、Linux 和 Windows 的预编译程序。macOS 和 Linux 用户只需一行命令即可完成安装并自动校验文件完整性：

```sh
curl -fsSL https://nsgo.dev/install.sh | sh
```

### 从模板快速创建项目
`nsgo init` 支持直接从任意 Go 模块挑选模板，建完项目后会自动补全依赖文件，接着就能直接运行 `nsgo dev` 预览。

### 主题化终端组件与 Web 性能面板
- 新增自带主题样式的终端视图组件，右键菜单和触控快捷键栏会自动跟随浅色/深色主题。
- Web 版本加上 `?nsgo-fps` 参数即可实时查看帧率和渲染耗时，方便排查页面卡顿。

## 重要修复

- 修复了 Android 端双指缩放时的画面跳动与点击穿透问题，以及嵌入式页面隐藏时的视频播放问题。
- 修复了多处 GPU 资源释放、Metal 对齐与 Windows 单实例传参的稳定性问题。

完整变更列表请查看 [GitHub v0.3.4 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.3.4)。
