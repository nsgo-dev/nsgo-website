---
title: NSGo 0.2.0: HarmonyOS Preview, Apple IAP & Transparent Windows
description: Experimental HarmonyOS builds, StoreKit 2 in-app purchases for Apple platforms, and transparent click-through desktop windows.
date: 2026-11-19
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.2.0
tags: [release, harmonyos, storekit, desktop, webview]
---

NSGo 0.2.0 introduces experimental HarmonyOS support, built-in StoreKit 2 in-app purchases, and advanced desktop window controls for overlays and companion tools.

## What's New

### HarmonyOS Preview Target
Build, run, and test HarmonyOS apps from the CLI, rendering through native ArkUI views.

### Apple StoreKit 2 In-App Purchases
Enable purchases in `nsgo.yaml` to query products, complete signed transactions, restore purchases, and listen for updates across macOS, iOS, and tvOS—in Go, TSX, and tests.

### Transparent & Click-Through Desktop Windows
- Create borderless, shadow-free transparent windows and auto-sized panels that stay out of the taskbar.
- Support mouse click-through, multi-workspace visibility, and frontmost-app detection—ideal for desktop pets, HUDs, and floating utilities.

### Live Pixel Frames & Smoother Resizing
- Push live RGBA pixel frames straight to the screen without repeated image encoding.
- Windows now redraws smoothly frame-by-frame while resizing, and WebViews support setting cookies and pinch-to-zoom.

See the full changelog in the [GitHub v0.2.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.2.0).
