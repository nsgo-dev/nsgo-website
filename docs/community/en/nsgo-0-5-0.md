---
title: NSGo 0.5.0: WeChat & Douyin Mini Games, 2–7× Faster TSX
description: Build for WeChat and Douyin Mini Games, run TSX up to 7× faster on moejs, and record live MCP sessions into automated tests.
date: 2026-12-04
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.5.0
tags: [release, minigame, tsx, mcp, desktop]
---

NSGo 0.5.0 adds experimental mini-game targets, a much faster TSX runtime, test recording for AI-driven sessions, and smoother desktop integration.

## What's New

### WeChat & Douyin Mini Games
Two new experimental targets let you render NSGo interfaces directly onto WeChat and Douyin Mini Game canvases, with support for audio, networking, keyboard input, subpackages, and CLI publishing.

### 2–7× Faster TSX Runtime
TSX moved from `goja` to `moejs`, making execution 2× to 7× faster with far fewer allocations and tighter memory limit enforcement.

### Record MCP Sessions as Automated Tests
When an AI agent drives a running app through `nsgo mcp`, you can record its steps and export a standard Go test file that replays headlessly via `go tool nsgo test`.

### Better Desktop Integration
- Drag files straight out of your app into Finder, Explorer, or Linux file managers, and write files to the system clipboard.
- Desktop windows now use a unified title bar by default and restore their previous size and position without jumping.
- Added battery status APIs, live macOS camera preview, multi-key shortcut sequences, smoother scroll wheels, and ~7× faster headless software 3D rendering.

### Modular Formulas & Diagrams
Math formulas and Mermaid diagrams were split out of the core library (now part of [NSGo Rich](https://github.com/nsgo-dev/nsgo-rich)), so apps that don't need them pay zero size cost.

## Upgrade Notes

- Desktop title bars blend into content by default; switch back to the system title bar in window settings if needed.
- Apps using math or Mermaid rendering should import plugins from [NSGo Rich](https://github.com/nsgo-dev/nsgo-rich).

See the full changelog in the [GitHub v0.5.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.5.0), or start with [Getting Started](../../public/en/getting-started.md).
