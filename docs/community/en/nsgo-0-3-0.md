---
title: NSGo 0.3.0: Audio, Picture-in-Picture, Sensors & Terminal Apps
description: Full cross-platform audio and PiP, QR scanning and sensors, terminal app targets, broader packaging formats, and complete memory cleanup.
date: 2026-11-23
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: v0.3.0
tags: [release, audio, video, publish, terminal, mcp]
---

NSGo 0.3.0 is a major release that expands multimedia, hardware sensors, terminal rendering, store packaging, and memory lifecycle management across platforms.

## What's New

### Cross-Platform Audio & Picture-in-Picture
- Audio playback and seamless looping now span Windows, Linux, Android, and Web, with microphone recording on Windows and Linux.
- Native Picture-in-Picture is supported on macOS, tvOS, Android, and Web.

### Camera, Sensors & Discovery
- Added QR/barcode scanning on macOS, Windows, Linux, and Android, photo capture on desktop, and speech recognition on Android and Windows.
- Added APIs for network status, thermal state, refresh rate, foldable hinges, and local network service discovery.

### Multi-Format Packaging & Store Uploads
- `nsgo publish` can validate and upload builds to App Store Connect (TestFlight) and Google Play.
- Added Flatpak, signed MSIX, AppImage, Homebrew Cask, winget manifests, and universal macOS packages.

### Run NSGo Apps in the Terminal
NSGo apps can now run directly inside macOS, Windows, and Linux terminals, and the built-in terminal view supports images, clipboard, mouse input, and search.

### Richer Components & Complete Memory Cleanup
- Added a code editor, localized emoji picker, drag-and-drop, Android blur, and Web Liquid Glass effects.
- Closed windows, popovers, navigation stacks, and shaders now release memory cleanly.

See the full changelog in the [GitHub v0.3.0 Release](https://github.com/nsgo-dev/nsgo/releases/tag/v0.3.0).
