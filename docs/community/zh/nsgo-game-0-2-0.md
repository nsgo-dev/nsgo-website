---
title: "NSGo Game 0.2.0：独立编辑器应用、触屏虚拟按键与加密联机"
description: 发布签名的 NSGo Game Editor 桌面应用，新增 YAML 定义的触屏虚拟按键、加密 UDP 与 WebTransport 联机、mod.yaml v2，并整理了 Go 模块结构。
date: 2026-11-27
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.2.0"
tags: [release, nsgo-game, 编辑器, 触屏, 联机]
---

NSGo Game 0.2.0 把编辑器做成了独立签名的桌面应用，新增用 YAML 描述的触屏虚拟按键，为 UDP 联机加上端到端加密并支持 WebTransport，扩展了模组能力，同时把 Go 模块移到仓库根目录、所有库包统一放进 `pkg/`。

## 本次主要更新

### 独立的 NSGo Game Editor 桌面应用
编辑器现在作为独立桌面应用发布，每次发版都会自动打包并签名：macOS 提供经过公证的 `.dmg`，Linux 提供 `.deb`、`.pkg.tar.gz` 和 `.AppImage`，Windows 提供 `-setup.exe`，均覆盖 x64 与 arm64，并附带更新源和 `install.sh`/`install.ps1` 安装脚本。新增的 `nsgo-game` 扩展程序让 `nsgo game` 在 Go 模块外也能使用，编辑器剩余界面也已全部完成简体中文本地化。

### 触屏虚拟按键
- `input.TouchControls` 根据带版本号的 `TouchLayout` YAML 文件生成一层屏幕按键，自动避开安全区，尺寸不会小于 44 点。
- 虚拟按键与键盘、手柄驱动同一套动作和轴，首次触摸时出现，切换到键盘或手柄后自动隐藏。
- 新增 `VirtualDPad` 和三种按钮模式（`ButtonHold`、`ButtonToggle`、`ButtonTap`）；Cave Run、Crypt Quest、Starburst 和 Lantern 3D 已全部改用这套方案。

### 更安全、更流畅的联机
- `UDPServer` 与 `UDPClient` 改用 Noise NK 握手，每个数据报都经过 ChaCha20-Poly1305 加密。
- 新增 WebTransport 传输，不可靠消息以 QUIC 数据报发送，不再受 TCP 队头阻塞影响，并支持连接失败时自动回退。
- 用 `*.wire.yaml` 描述消息结构，即可生成零分配的 Go 与 TypeScript 编解码器；配合抓包工具，排查网络问题更方便。

### 模组与插件
`mod.yaml` 第 2 版支持可选依赖、冲突声明、平台限制和纯内容模组；`Manager.ContentFS()` 按加载顺序叠加各模组的内容；宿主还能按能力授权向模组开放自定义 TSX 模块，并自动生成 TypeScript 类型声明。此外新增了运行时插件接口，文档也专门对比了编辑器插件、脚本模组和资源包的区别。

### 玩法、无障碍与细节打磨
- **动画补间**：`tween.Ease` 覆盖常见缓动曲线，`Sequence` 可用 `Then`、`With`、`Wait` 串联时间线，时间线和分组都能调速或暂停。
- **无障碍**：新增输入辅助（切换代替长按、连打代替按住、最短按压时长）、单声道与左右声道平衡，以及将 GAG 和 XAG 准则对应到引擎功能的中英双语无障碍指南。
- **物理与渲染**：2D 刚体求解器改为子步迭代，堆叠物体更稳定；3D 连续碰撞改用基于 GJK 的算法并新增 `Body.Bullet`，物体按岛屿整体休眠；分簇着色最多可同时显示 512 个局部光源。
- **安全修复**：0.2.1 加固了联机、自托管服务、KTX2 与 WAV 解码以及编辑器启动的本地智能体，0.2.2 让新建项目默认使用 0.2.1。

## 升级时需要注意

- **模块结构**：模块根目录从 `packages/game` 移到仓库根目录，所有库包统一放在 `pkg/` 下，请同步更新导入路径。
- **在线服务包**：各在线服务移入 `pkg/online`，`net` 更名为 `netplay`，不再与标准库重名。
- **UDP 握手**：`DialUDP` 需要在令牌之前传入服务器的 X25519 静态公钥，旧版（第 1 版）客户端将被拒绝连接。

完整更新日志请查看 [GitHub v0.2.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.2.0)，也可以从 [NSGo Game 首页](/zh/game/)开始了解。
