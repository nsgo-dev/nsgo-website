---
title: NSGo 0.3.4: One-Line Installer & Faster Setup
description: Prebuilt binaries with a one-line install script, template-based project setup, a themed terminal component, and a live Web FPS overlay.
date: 2026-11-26
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.3.4
tags: [release, cli, web, android, gpu]
---

NSGo 0.3.4 streamlines getting started with prebuilt binaries, smoother project initialization, built-in diagnostics, and key stability fixes.

## What's New

### Prebuilt Binaries & One-Line Install
Every release now ships prebuilt `nsgo` binaries for macOS, Linux, and Windows with checksum verification. On macOS and Linux, install in one line:

```sh
curl -fsSL https://nsgo.dev/install.sh | sh
```

### Faster Project Setup with Templates
`nsgo init` can now pick named templates from any Go module and automatically writes complete dependency files so `nsgo dev` works immediately.

### Themed Terminal & Web FPS Overlay
- Added a themed terminal view whose context menus and touch shortcut bars follow your app's light and dark theme.
- Append `?nsgo-fps` to Web builds to inspect live frame rate and main-thread render timings.

## Key Fixes

- Fixed Android pinch-to-zoom jitter, tap hit-testing, and embedded video playback when views are hidden.
- Fixed GPU resource cleanup, Metal alignment edge cases, and Windows single-instance file/link passing.

See the full changelog in the [GitHub v0.3.4 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.3.4).
