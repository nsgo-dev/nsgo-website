---
title: NSGo 0.6.0 发布
description: 端到端应用商店发布与 Apple 自动签名、Go 工具插件与独立的 nsgo-tsx、显式 ui.SetAdapt 适配、WebAssembly 拆包、无窗口硬件 GPU 渲染，以及单视图内存降低 40% 以上。
date: 2026-12-10
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.6.0
tags: [release, 发布, 插件, tsx, gpu, wasm]
---

NSGo 0.6.0 带来了端到端应用商店发布与 Apple 自动签名、Go 工具插件体系与独立拆分的 `nsgo-tsx`、显式响应式界面适配、构建后 WebAssembly 拆包、无窗口硬件 GPU 渲染，以及全平台包体积与内存占用的大幅优化。

## 核心亮点

- **端到端应用商店发布与 Apple 自动签名**：`nsgo publish release` 支持跨 App Store Connect、Google Play、Microsoft Store、Steam 与国内 Android 渠道商店的幂等、可断点续传发布流程，涵盖 TestFlight、内购与订阅、定价、隐私与数据安全声明、Game Center / Play Games、用户评价回复以及发布后质量监控（vitals），并配套 `nsgo sign` 实现 Apple 证书与描述文件自动签名。
- **Go 工具插件与独立的 `nsgo-tsx`**：在 `go.mod` 中固定并在 `nsgo.yaml` 的 `plugins` 下启用的外部 Go 工具现可通过 `toolplugin` 接入 `nsgo build`、`dev`、`check` 与 `test`（命名为 `nsgo-X` 的模块工具可直接以 `nsgo X` 运行）。TSX 能力已迁出核心仓库，成为独立模块与插件 [NSGo TSX](https://github.com/nsgo-dev/nsgo-tsx)。
- **显式设备适配与跨窗口桌面浮层**：`ui.SetAdapt` 允许按子树显式开启触控尺寸（`Touch`）、紧凑底部表单（`Compact`）与系统原生开关（`System`）；macOS、Windows 与 Linux 上的菜单、弹出层、下拉列表和提示框现可越过小窗口边界完整显示；新增 `base.SwipeActions` 与 `ui.SwipeActions` 行滑动操作并支持无障碍操作。
- **包体积缩减、WebAssembly 拆包与内存降低 40%+**：发布构建 Tree-shaking 与按需启动探测显著缩小了全平台产物体积；`wasmsplit` 搭配 `core.Deferred` / `core.LoadChunk` 支持将大型 Web、小程序与小游戏拆分为按需加载分块；精简每视图数据结构使挂载内存降低 40% 以上、单行更新分配减少 36 倍，同时加快了编译与热重载速度。
- **无窗口硬件 GPU 渲染、流式 Markdown 与着色器预编译**：`gpu.NewHardwareRenderer` 支持在无窗口环境下调用 Metal、Direct3D 11 与 OpenGL 离屏渲染；`textview.MarkdownStream` 为 `TextView` 带来自动增量流式 Markdown 解析；`nsgo shader` 可将 Kage 与 WGSL 预编译为紧凑二进制 IR（`.nsgoir`）；`ui/chat.Composer` 新增原子行内令牌模型（`Draft`、`Run`、`Token`）。

## 其他重要改进

- **新增平台与系统扩展包**：`keyboard` 支持构建 iOS、macOS 与 Linux 系统键盘扩展和输入法；`screencapture` 基于 macOS 14+ ScreenCaptureKit 提供屏幕与窗口帧流及录屏；`attest` 接入 Apple App Attest / DeviceCheck 与 Android Play Integrity；`nativeext` 提供带版本管理的进程内桌面原生扩展 C ABI。
- **开发工作流、项目模板与更新通道**：`nsgo.yaml` 新增 `dev.services` 与 `dev.env`，在 `nsgo dev` 旁自动管理伴随服务进程；新增 `desktop`、`fetch`、`notes`、`tabs` 与 `server-todolist` 内置模块模板；`updater` 新增发布通道（`updater.SetChannel`、`nsgo build -release-channel`）与分阶段发布（`-phased-rollout`）。
- **WebView、通知、着色器与终端增强**：`core.WebView` 新增命名 `DataStore`、按配置隔离的 `Proxy`、`Subresources` 资源过滤与 `Ref.Snapshot` 网页截图；通知支持交互式 `Actions` 按钮/回复与自定义 `Sound`；全后端支持 GPU 压缩纹理（KTX2/ETC2）及在 `ShaderEffect` / `ScreenEffect` 中运行 Kage 着色器；`base/terminal` 新增 OSC 133 命令标记、正则与全词搜索（`SearchWith`）以及 `View.OnOpenLink` 链接拦截。
- **稳定性与各平台修复**：修复 Linux GTK/Cairo 主线程安全问题，消除编辑器、终端与视图多处内存驻留泄漏，修复 Android 背景模糊崩溃与富文本编辑器输入法光标移动，并将大型 `DataTable` 改为 1:1 自然滚动。

## 主要破坏性变更

- **`nsgo-tsx` 拆分为独立模块**：将 `github.com/nsgo-dev/nsgo/tsx` 替换为 `github.com/nsgo-dev/nsgo-tsx/pkg/tsx`（原 `tsx/pkg` 改为 `pkg/nsgopkg`），模块工具切换为 `github.com/nsgo-dev/nsgo-tsx/cmd/nsgo-tsx`，并将 `theme`、`tailwind`、`status_bar`、`capabilities` 与 `limits` 移入 `nsgo.yaml` 对应插件配置下。
- **`ui.SetAdapt` 改为显式开启**：手机和平板默认采用桌面端 28 点控件与居中弹窗；如需保留触控尺寸与紧凑底部表单，请在根节点调用 `ui.SetAdapt(cx, ui.Adapt{Touch: ui.TouchAuto, Compact: ui.CompactAuto})`。`ui.Menu` / `ContextMenu` / `Select` / `Combobox` / `DatePicker` 的 `Presentation` 字段及 `ui.Switch.Variant` 已移除，统一由 `ui.SetAdapt` 控制。
- **独立 Android 构建不再内置 Google Play 库**：`nsgo build -target android_arm64` 不再打包 Google Play Review、Play In-App Updates 或 `play-services-*` 字节码；需要这些能力的应用请改用 `nsgo build -embed` 并在宿主 Gradle 中添加对应依赖。
- **画布、动画与核心 API 调整**：`core.Keyframes` 改为可比较值类型（使用 `k.Active()` / `Equal`）；`Drawing.DrawAtlas` 改为接收含 2×3 `core.AtlasTransform` 的 `[]core.AtlasSprite`；`DrawOp.Mesh` 迁移至 `Drawing.MeshVertices(op)`；`core.KeyLabel` 新增第四个 BCP 47 `lang` 参数；`core.Scope.CheckForUpdates` 改为接收 `core.UpdateRequest`。
- **最低 Go 版本要求**：升级至 Go 1.27.5 及以上。

完整变更列表、问题修复与迁移说明请参阅 [GitHub v0.6.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.6.0)，或查阅[快速开始文档](../../public/zh/getting-started.md)。
