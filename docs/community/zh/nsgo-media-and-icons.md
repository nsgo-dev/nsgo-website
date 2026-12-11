---
title: 给应用加上视频播放、图标和现成组件
description: 介绍生态里三个最常用的工具：自定义视频播放器核心、近三千枚原生图标，以及能直接拷进项目修改的复杂组件。
date: 2026-12-03
category: article
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
tags: [nsgo-media, 图标, 组件, cli, 生态]
---

除了基础的按钮和输入框，NSGo 生态还准备了几套开箱即用的工具，帮你省去从零造轮子的时间。

## 1. NSGo Media：自己定制界面的视频播放器

[NSGo Media](https://github.com/nsgo-dev/nsgo-media) 基于 FFmpeg，支持 **macOS、Windows、Linux 和 iOS**。

它把「播放内核」和「界面外观」完全分开：解码、音画同步、拖动进度、字幕和硬件加速都由它搞定，而播放按钮、进度条和外观皮肤完全由你自己用 NSGo 组件自由设计。

```go
func Root(cx *core.Scope) core.Node {
	p := player.New(cx)
	p.Open("movie.mkv")
	return core.View{Children: []core.Node{
		player.View{Player: p},
		ui.Button{Text: "Play", OnPress: p.Play},
	}}
}
```

仓库里还附带了一个完整的桌面播放器示例 **NSGo Player** 可供参考。

## 2. 两套原生图标库，流畅且零 JS

- **[NSGo Kubai Icons](https://github.com/nsgo-dev/nsgo-icons-kubai)**：包含 2,945 枚精致图标，支持自动跟随主题色、渐变、阴影和角标，悬停动效直接按屏幕刷新率流畅播放。
- **[NSGo Flag Icons](https://github.com/nsgo-dev/nsgo-icons-flags)**：收录 271 面国家和地区旗帜，提供 `4:3` 和 `1:1` 两种比例，全平台原生渲染。

## 3. 一键把复杂组件拷进自己项目

聊天界面、代码编辑器、终端、文件选择器这类复杂模块，往往需要根据业务深度修改。通过 `nsgo add`，你可以直接把它们的源码拷贝到项目里，想怎么改就怎么改：

| 组件 | 适合用来做什么 |
| --- | --- |
| `chat` | 完整的对话列表、输入框和消息操作栏 |
| `code-editor` | 代码高亮编辑器 |
| `diff-view` | 带批注的代码对比视图 |
| `commit-graph` | Git 提交历史分支图 |
| `file-picker` | 带侧边栏的文件选择弹窗 |
| `flow-diagram` | 可拖拽连线的流程图 |
| `rich-editor` | 富文本编辑器 |
| `terminal` | 应用内置终端窗口 |

```sh
nsgo add -list         # 查看可用组件
nsgo add code-editor   # 拷贝到当前项目
nsgo diff              # 对比上游更新
nsgo remove code-editor
```

更多用法请查看[拷贝组件文档](../../public/zh/copying-components.md)。
