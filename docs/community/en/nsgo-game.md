---
title: Build 2D & 3D Games in Pure Go with NSGo Game
description: Write one Go codebase for desktop, mobile, and the web—complete with a visual scene editor and 27 ready-to-run game templates.
date: 2026-12-06
category: article
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
tags: [nsgo-game, 2d, 3d, game-engine, golang]
---

[NSGo Game](https://github.com/nsgo-dev/nsgo-game) ([nsgo.games](https://nsgo.games)) is a pure-Go 2D and 3D game engine built on NSGo—with zero C or cgo setup. One Go codebase runs on **macOS, iOS, Windows, Linux, Android, and WebAssembly**.

## Canvas for the World, Native Views for UI

Instead of rebuilding text rendering, IMEs, and menus inside a canvas, NSGo Game plays to each layer's strengths:

- **The game world** renders smoothly at 60 fps or native display refresh rate inside a GPU/canvas view.
- **HUDs, lobbies, chat boxes, and settings** stay standard native NSGo views, giving you crisp fonts, system IMEs, and accessibility for free.
- **Pay only for what you import**: 141 modular Go packages mean unused subsystems never bloat your build.

## 27 Ready-to-Run Templates

Jump straight into building with **27 tested starter templates** covering platformers, RPGs, roguelikes, tower defense, survivors, rhythm games, visual novels, 3D action, FPS, and racing. 2D and 3D share the same game loop, input mapping, audio mixer, and save system—plus built-in physics, lighting, and online multiplayer packages.

## Visual Editor & Text-Based Assets

- **Visual scene editor**: Run `go tool game editor` for a live viewport, scene tree, inspector, and asset browser.
- **Plain-text YAML assets**: Scenes, animations, materials, and level data live in schema-checked YAML—easy to review in Git and easy for AI coding agents to inspect and edit.
- **Beyond games**: Headless 3D rendering also powers offline 3D tooling like [Kiln](https://github.com/nsgo-dev/kiln-app).

## Try It in 30 Seconds

Requires Go 1.27+ and NSGo `v0.4.0+`:

```sh
# Create a project (pass -template <name> to pick from 27 templates)
go run github.com/nsgo-dev/game/cmd/game@latest new mygame

cd mygame
go tool nsgo dev              # Run natively on desktop with hot reload
go tool nsgo dev -target web  # Run in the browser via WebAssembly
```

Explore playable demos and tutorials at [nsgo.games](https://nsgo.games) or on [GitHub](https://github.com/nsgo-dev/nsgo-game).
