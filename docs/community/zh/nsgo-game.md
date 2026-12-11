---
title: 用纯 Go 做 2D/3D 游戏：认识 NSGo Game
description: 写一套 Go 代码就能发布到桌面、手机和网页，自带可视化场景编辑器与 27 套游戏起步模板。
date: 2026-12-06
category: article
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
tags: [nsgo-game, 2d, 3d, 游戏引擎, golang]
---

[NSGo Game](https://github.com/nsgo-dev/nsgo-game)（官网 [nsgo.games](https://nsgo.games)）是基于 NSGo 打造的纯 Go 2D/3D 游戏引擎，不需要配置复杂的 C/C++ 工具链。写一套 Go 代码，就能运行在 **macOS、iOS、Windows、Linux、Android 和浏览器** 上。

## 游戏画面用画布，菜单界面用原生

做游戏时最麻烦的往往不是玩法本身，而是聊天框、字体排版、多语言输入法和设置页。NSGo Game 把这两件事分得很清楚：

- **游戏世界**：在高性能画布中以 60 fps 或屏幕原生刷新率流畅渲染。
- **游戏界面**：血条、背包、暂停菜单、登录大厅和设置页直接用 NSGo 原生控件搭建，天然支持清晰的原生字体、系统输入法和无障碍。
- **按需打包**：引擎拆分成 141 个独立模块，用不到的功能不会被编译进最终安装包。

## 27 套现成模板，开箱就能改

不想从零写起？内置了 **27 套可运行的起步模板**，覆盖横版跳跃、RPG、肉鸽、塔防、幸存者、音游、视觉小说、3D 动作、第一人称射击和赛车等常见类型。

2D 和 3D 共用同一套主循环、按键映射、音频混音和存档系统，你可以自由组合精灵动画、瓦片地图、2D 光照、3D PBR 材质、物理碰撞以及联机与排行榜服务。

## 自带可视化编辑器，也适合 AI 协作

- **可视化场景编辑器**：运行 `go tool game editor` 即可打开，支持拖拽摆放物体、调节属性和实时预览。
- **全文本 YAML 资产**：场景、关卡、动画和数值表都以纯文本 YAML 保存，在 Git 里一目了然，也很方便让 AI 辅助生成和修改关卡。
- **不止做游戏**：支持无窗口离线渲染 3D 画面，也能用来做 3D 展示和自动化出图（例如 [Kiln](https://github.com/nsgo-dev/kiln-app)）。

## 30 秒跑起第一个项目

需要 Go 1.27+ 与 NSGo `v0.4.0+`：

```sh
# 创建项目（可用 -template 指定模板）
go run github.com/nsgo-dev/game/cmd/game@latest new mygame

cd mygame
go tool nsgo dev              # 在桌面直接运行并热重载
go tool nsgo dev -target web  # 在浏览器里运行
```

想看在线试玩演示和完整教程，可以访问 [nsgo.games](https://nsgo.games) 或 [GitHub 仓库](https://github.com/nsgo-dev/nsgo-game)。
