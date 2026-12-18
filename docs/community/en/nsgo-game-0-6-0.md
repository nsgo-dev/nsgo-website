---
title: "NSGo Game 0.6.0: Fluid & Cloth Simulation, Hardware Path Tracing & Anime Rendering"
description: NSGo v0.7.0 with its built-in updater, FLIP liquids and fire in fluid3d, colliding cloth, new glTF extensions, hardware path tracing, toon and anime rendering, and a stronger online/gameserver.
date: 2026-12-18
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.6.0"
tags: [release, nsgo-game, physics, gltf, rendering]
---

NSGo Game 0.6.0 moves to NSGo v0.7.0 and its built-in updater, adds liquid and fire simulation and colliding cloth, broadens glTF support, moves more path tracing onto the GPU, and brings anime-style rendering and a more capable game server.

## What's New

### NSGo v0.7.0 and the Built-In Updater
The root module, tools, examples and project templates all upgrade to NSGo v0.7.0. Editor releases now publish one signed `nsgo-update.yaml`, which NSGo's built-in updater reads instead of Sparkle.

### Liquids, Fire and Cloth
- `fluid3d.LiquidDomain` simulates deterministic FLIP liquid with obstacles and `SurfaceSDF` extraction.
- Optional fire adds fuel and flame grids; `SourceMask` lets any mesh or plane emit, and negative `buoyancy` makes cold smoke sink and pool.
- Cloth sheets interact through a shared `cloth3d.contactGroup`, with opt-in particle self-contact and continuous `cloth3d.meshSelfContact`.

### glTF Extensions
- `KHR_animation_pointer` channels animate materials, lights and cameras on import and export.
- `gltf.CompressGLB` writes meshopt-compressed GLBs, and `MSFT_lod` lets each node of a multi-node `.glb` switch its own LOD levels.
- `VRMC_materials_mtoon` 1.0 imports as cel shading, `ExportGLB` writes lights as `KHR_lights_punctual`, and custom `_`-prefixed vertex attributes round-trip.

### Hardware Path Tracing
Primary and bounced rays trace through a hardware BVH pass, with direct lighting, visibility and cutout shadows batched on the GPU. Area lights take `shape: disk`, a directional light's `angle` softens sun shadows, and camera `dof.fStop` and `dof.focusObject` add thin-lens depth of field.

### Toon and Anime Rendering
`render3d` adds anime gouache and cel shading with outline and film post-processing (`AnimePostPass`). Toon materials gain `toon.faceShadow` threshold maps, stepped highlights and a hair-strand band, and outlines can scale per vertex or by texture.

### Online and Gameplay Polish
- **Game server**: `online/gameserver` adds `Host.Do`, `Host.Call` and `Host.OnDrain`, `Autosave` with a per-key `SaveQueue`, custom metrics and per-room `Rooms.Close`; matches build on a worker pool.
- **Lighter packages**: `physics3d`, `world3d`, `stats`, `inventory` and `ability` no longer link NSGo, so headless servers and tools stay small.
- **Rendering**: Reversed-Z depth, pure-Go MikkTSpace tangents and parallel skinning that skips parts no camera or shadow can see.

## Upgrade Notes

- **Split packages**: Move `physics3d` debug drawing to `physics3d/physics3ddebug` and `TilemapStreamer` to `world3d/tilemapstream`; `SavePart` methods of `stats`, `inventory` and `ability` return `savepart.Part`.
- **Rendering**: The built-in WGSL shaders handle reversed-Z, `StaticMegaBatchOptions` is no longer comparable, and subsurface wrap now scales with surface curvature.
- **Stricter loading**: `ParseYarn` and `game check` reject `<<jump>>` targets that name no node; glTF channels with unknown targets go to `Animation.Skipped` instead of failing.
- **Replays**: `spatial.Hash` queries list items in insertion order again, which changes replays recorded on v0.4.0 or later.

See the full changelog in the [GitHub v0.6.0 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.6.0), or explore the [NSGo Game home page](/game/).
