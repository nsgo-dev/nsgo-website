---
title: "NSGo Game 0.2.0: Standalone Editor App, Touch Controls & Encrypted Netplay"
description: A signed desktop NSGo Game Editor, YAML-defined on-screen touch controls, encrypted UDP and WebTransport netplay, mod.yaml v2, and a cleaner module layout.
date: 2026-11-27
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.2.0"
tags: [release, nsgo-game, editor, touch, netplay]
---

NSGo Game 0.2.0 ships the editor as a signed desktop app, adds YAML-defined on-screen touch controls, encrypts UDP netplay and adds WebTransport, extends modding, and moves the Go module to the repository root with packages under `pkg/`.

## What's New

### Standalone NSGo Game Editor
The editor now ships as its own desktop application, packaged and signed on every release for macOS (notarized `.dmg`), Linux (`.deb`, `.pkg.tar.gz`, `.AppImage`) and Windows (`-setup.exe`) on x64 and arm64, with update appcasts and `install.sh`/`install.ps1` scripts. The new `nsgo-game` extension binary makes `nsgo game` work outside a Go module, and the remaining editor screens are localized into Simplified Chinese.

### On-Screen Touch Controls
- `input.TouchControls` builds a layer of controls from a versioned `TouchLayout` YAML file, anchored in the safe area and never smaller than 44 points.
- Controls drive the same actions and axes as keyboards and controllers, appear on the first touch and hide on keyboard or controller use.
- New `VirtualDPad` and button modes (`ButtonHold`, `ButtonToggle`, `ButtonTap`); Cave Run, Crypt Quest, Starburst and Lantern 3D now use them.

### Encrypted and Faster Netplay
- `UDPServer` and `UDPClient` move to a Noise NK handshake with per-datagram ChaCha20-Poly1305 encryption.
- A WebTransport transport delivers unreliable messages as QUIC datagrams without TCP head-of-line blocking, with a fallback dial.
- `*.wire.yaml` message schemas generate zero-allocation Go and TypeScript codecs, and packet capture helps debug traffic.

### Modding and Plugins
`mod.yaml` version 2 adds optional dependencies, conflicts, platforms and content-only mods; `Manager.ContentFS()` overlays mod content in load order; and hosts can expose custom TSX modules gated by capabilities, with generated TypeScript declarations. A new runtime plugin contract and a docs section comparing plugins, script mods and library packs round it out.

### Gameplay, Accessibility and Polish
- **Animation**: `tween.Ease` covers the standard easing families, `Sequence` builds timelines with `Then`, `With` and `Wait`, and timelines and groups can change speed or pause.
- **Accessibility**: Input motor assists (toggle, mash-to-hold, minimum press), mono audio and stereo balance, and a bilingual Accessibility Guide mapping GAG and XAG to engine features.
- **Physics & engine**: A substepped 2D rigid solver that keeps stacks standing, GJK-based 3D continuous collision with `Body.Bullet`, island sleeping, and up to 512 visible local lights through clustered shading.
- **Security fixes**: 0.2.1 hardens netplay, the self-hosted services, KTX2 and WAV decoding, and the editor's local agents, and 0.2.2 makes new projects start on 0.2.1.

## Upgrade Notes

- **Module layout**: The module root moves from `packages/game` to the repository root, with every library package under `pkg/`; update your imports.
- **Online packages**: Services move under `pkg/online`, and `net` is renamed `netplay` so it no longer shadows the standard library.
- **UDP handshake**: `DialUDP` now takes the server's static X25519 public key before the token, and version-1 clients are rejected.

See the full changelog in the [GitHub v0.2.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.2.0), or start from the [NSGo Game home page](/game/).
