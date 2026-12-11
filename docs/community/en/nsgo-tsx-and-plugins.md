---
title: Write UI in TSX & Render Native Math and Diagrams
description: Two optional extensions for NSGo: build native apps in TSX without Node, and render math formulas and Mermaid diagrams without a WebView.
date: 2026-12-05
category: article
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
tags: [nsgo-tsx, nsgo-rich, plugins, ecosystem]
---

To keep core NSGo fast and lightweight, larger optional features live in their own Go modules. Import only what your app actually needs.

## NSGo TSX: Native Apps in TSX, Without Node

Prefer writing UI with TSX and Tailwind classes? [NSGo TSX](https://github.com/nsgo-dev/nsgo-tsx) lets you do just that without installing Node or managing `node_modules`:

- **True native rendering**: Compiles ahead of time and renders with native platform views across iOS, macOS, Windows, Linux, Android, HarmonyOS, TV, watch, terminal, and web.
- **Signed sandboxed bundles**: Host apps can safely load remote signed TSX bundles inside strict permission and memory budgets.

## NSGo Rich: Native Math Formulas & Mermaid Diagrams

Chat, note-taking, and documentation apps often need math equations and flowcharts—without embedding a heavy browser engine. [NSGo Rich](https://github.com/nsgo-dev/nsgo-rich) draws both natively:

### Math Formulas
- Renders TeX and Typst equations inline or as blocks, aligned to body text with automatic line wrapping.
- Built for AI streaming: partial equations render cleanly as tokens arrive without flashing errors.
- Supports copying as TeX or MathML and accessible reading.

### Mermaid Diagrams
- Draws flowcharts, sequence diagrams, class diagrams, state machines, Gantt charts, mind maps, and timelines straight onto a native canvas.
- Adapts automatically to light and dark themes with clickable nodes and hover tooltips.

### One Line to Enable

Add both plugins to any Markdown `TextView`:

```go
textview.TextView{
	Markdown: source,
	Plugins:  rich.Plugins(),
}
```

You can also import `formula` or `diagram` separately so unused renderers and fonts stay out of your binary.
