---
title: NSGo 0.6.0：一键上架商店，内存降 40%
description: 现在可以用一条命令发布到各大应用商店，TSX 拆成独立插件，内存占用大幅下降，安装包也更小。
date: 2026-12-10
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.6.0
tags: [release, 发布, 插件, tsx, gpu, wasm]
---

NSGo 0.6.0 重点解决了发布上架、包体大小和运行内存三个实际痛点，并把 TSX 拆成了独立的扩展插件。

## 本次主要更新

### 一条命令发布到各大应用商店
以前上架应用要在不同后台反复配置证书、上传包体、填信息。现在用 `nsgo publish release` 就可以直接发布到 App Store Connect、Google Play、Microsoft Store、Steam 和国内主流 Android 商店，支持断点续传；配合 `nsgo sign`，Apple 证书和描述文件也能自动签名。

### 内存降低 40% 以上，安装包更小
- 精简了界面视图的底层结构，单个视图的内存占用降低超过 40%，编译和热重载速度也更快。
- 发布构建会自动移除未使用的代码，缩小各平台的安装包体积。
- Web 和小程序支持按需拆包加载，大型应用首次打开更快。

### TSX 独立拆分，支持工具插件
- TSX 不再绑在核心框架里，独立成 [NSGo TSX](https://github.com/nsgo-dev/nsgo-tsx) 模块，不需要 TSX 的项目更轻量。
- 支持在项目里接入外部 Go 工具插件，自动参与构建、预览和测试流程。

### 更顺手的跨端界面与开发体验
- **显式设备适配**：默认保持统一的桌面紧凑风格，需要手机触控大按钮或底部弹窗时，可以按页面显式开启适配。
- **桌面浮层不再被小窗口裁切**：菜单、下拉框和提示框现在可以自然超出小窗口边界显示。
- **更多系统能力**：新增系统键盘扩展、macOS 录屏与屏幕采集、设备完整性校验，以及离线硬件 GPU 渲染和流式 Markdown 渲染。

## 升级时需要注意

- **TSX 项目**：需迁移到独立的 `github.com/nsgo-dev/nsgo-tsx` 模块，并将相关配置移到插件段下。
- **移动端适配**：手机和平板默认使用桌面端控件尺寸，如需触控大尺寸和底部表单，在根节点显式开启即可。
- **Go 版本要求**：最低升级到 Go 1.27.5。

完整的 API 变更与迁移清单请查看 [GitHub v0.6.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.6.0)，上手教程见[快速开始文档](../../public/zh/getting-started.md)。
