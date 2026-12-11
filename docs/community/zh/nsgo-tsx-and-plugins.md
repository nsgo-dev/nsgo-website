---
title: 用 TSX 写界面，原生显示数学公式和图表
description: 介绍两个实用扩展：不用装 Node 就能写 TSX 原生应用，以及不靠浏览器就能直接画数学公式和 Mermaid 图表。
date: 2026-12-05
category: article
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
tags: [nsgo-tsx, nsgo-rich, 插件, 生态]
---

为了让主框架保持轻快，我们把几个重量级但不是每个项目都用得到的能力，做成了独立的按需扩展。用到什么装什么，不用就不占安装包体积。

## NSGo TSX：不用装 Node，也能用 TSX 写原生应用

如果你更习惯前端的 TSX 和 Tailwind 写法，可以直接使用 [NSGo TSX](https://github.com/nsgo-dev/nsgo-tsx)：

- **零 Node 依赖**：不需要配置 Node 或庞大的 `node_modules`，界面依然由系统原生控件绘制。
- **覆盖主流平台**：支持 iOS、macOS、Windows、Linux、Android、鸿蒙、手表、电视、终端与 Web。
- **支持安全热更新**：宿主应用可以加载经过签名的远程 TSX 包，并严格限制它的权限和内存用量。

## NSGo Rich：不用内嵌浏览器，原生画公式和图表

做 AI 对话、笔记或文档类应用时，经常需要展示数学公式和流程图。以前往往要塞进一个沉重的 WebView，现在用 [NSGo Rich](https://github.com/nsgo-dev/nsgo-rich) 就能直接原生绘制：

### 数学公式
- 支持 TeX 和 Typst 语法，行内公式会自动对齐正文基线，长公式会自动折行。
- 针对 AI 流式输出做了优化：回答还在逐字生成时，不会因为公式没写完而闪烁或报错。
- 支持复制为 TeX，也支持中英文无障碍朗读。

### Mermaid 图表
- 直接在原生画布上绘制流程图、时序图、类图、状态图、甘特图、思维导图等常见图表。
- 自动跟随应用的浅色/深色主题，支持节点点击和悬停提示。

### 一行代码接入

把公式和图表同时接入 Markdown 视图，只需要一行：

```go
textview.TextView{
	Markdown: source,
	Plugins:  rich.Plugins(),
}
```

公式和图表也可以按需单独引入，只用图表就不会把数学字体打进安装包里。
