---
title: NSGo 0.7.0：内置自动更新、GPU 计算着色器与应用内 DevTools
description: 用内置签名更新器替代 Sparkle 和 WinSparkle，新增 WGSL GPU 计算与光线查询、实时音视频采集 API，以及应用内 DevTools 调试面板。
date: 2026-12-17
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.7.0
tags: [release, 自动更新, gpu, 音视频, devtools]
---

NSGo 0.7.0 用自研签名更新器替代了第三方桌面更新框架，带来跨后端 GPU 计算与光线查询、实时摄像头/录屏/语音 API，以及全新的应用内 DevTools 调试面板。

## 本次主要更新

### 内置签名直连更新器
NSGo 现已内置基于签名 `nsgo-update.yaml` 清单的自动更新器，替代 macOS 上的 `Sparkle.framework` 和 Windows 上的 `WinSparkle.dll`。支持镜像源回退、多通道发布、无头下载与安装 API、多语言更新说明，以及混合 ML-DSA-65/Ed25519 密钥；配套新增 `nsgo sign updates` / `feed` 和 `nsgo publish preflight updates` 命令。`updates.legacy_appcasts` 默认保持开启，确保现有 v0.6 用户可以平滑升级。

### GPU 计算着色器与光线查询
- 在 Metal、Direct3D 11、OpenGL 和无头 Vulkan 上运行 WGSL 计算管线。
- 在 Metal、Vulkan 和软件后端上支持 BLAS/TLAS 加速结构与 `ray_query`，并提供 `Device.SupportsHardwareRayQuery()` 检测硬件能力。
- 新增 `PreciseMath` 管线选项和 WGSL 指针参数支持。

### 实时摄像头、屏幕采集与语音通话
- 通过 `camera` 包直接流式读取原始摄像头帧。
- 在 `screencapture` 中选择指定显示器或窗口进行采集。
- 通过 `audio/voice` 实现带系统级回声消除的全双工语音收发，并新增音频输出设备路由与 `core.AudioSessionVoiceChat`。

### 应用内 DevTools 调试面板
通过 `devtools` 在运行中的应用内直接查看实时元素树、响应式状态、日志和提交性能分析。开发时可用 `-panel` 或 `dev.panel: true` 开启，发布构建会自动裁剪掉相关代码。

### 平台能力、组件与性能提升
- **界面与组件**：新增 `ui.Masonry`、`ui.ListRow`、自适应 `ui.TabShell`、共享元素转场（`core.ScreenShared` 与 `View.MatchID`）、跨窗口拖拽会话（`desktop.StartDrag`），以及 `base/richeditor` 的查找替换与屏幕阅读器支持。
- **跨端与媒体**：全平台接入系统强调色 `Env.AccentColor`，新增 Android Material You 动态配色（`Env.DynamicColors`）与 Android 13+ 玻璃效果、Windows 绿色便携版、原生堆外图片解码、WOFF/WOFF2 与 TTC/OTC 字体加载，以及内置日语（`ja`）和繁体中文（`zh-Hant`）国际化词条。
- **性能与安全**：`core.NewMemo` 改为惰性求值并自动休眠，`core.Scroll` 支持视口外行裁剪与 `Each` 按需构建，编辑器布局全面增量；新增 `nsgo licenses` 许可证清单生成，并加固了依赖下载、`asset:` 资源读取、更新清单与链接协议的安全校验。

## 升级时需要注意

- **自动更新迁移**：移除 CI/发布流程中 Sparkle 和 WinSparkle 的签名与缓存步骤，随安装包发布 `nsgo-update.yaml`，并将 `updater` 与 `updatekey` 调用迁移至新的结构化接口。Linux 下未带 NSGo 直发标记的 dpkg/pacman 包默认跳过自更新，如需开启可通过 `updater.Configure` 覆盖。
- **iPhone 字体尺寸**：默认按设计字号绘制，不再执行 17/13 缩放；请从 `nsgo.Run` 中移除 `nsgo.UseAuthoredFontSizes`。
- **破坏性 API 变更**：将 `DesktopViewProps.DragValue` 替换为 `desktop.StartDrag`，将 `ui.Button`/`ui.AlertAction` 的 `Color` 改为 `ui.ButtonVariant`，将 `core.Notification` 头像从 `Image` 迁至 `Icon`，按 `([]string, error)` 更新 `core.Scope.RegisterFont` 调用，并将 `core.CurrentColor` 迁移至 `core.DeferredColor`。

完整的 API 变更与迁移清单请查看 [GitHub v0.7.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.7.0)，上手教程见[快速开始文档](../../public/zh/getting-started.md)。
