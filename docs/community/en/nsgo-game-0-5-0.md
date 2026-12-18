---
title: "NSGo Game 0.5.0: NSGo Launcher, Light Baking & Sheen/Subsurface Materials"
description: A native NSGo Launcher hub, area-light baking and a fuller CPU path tracer, sheen and subsurface materials, and animation retargeting, collected across the 0.5.0 to 0.5.4 releases.
date: 2026-12-09
category: release
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
version: "Game v0.5.0"
tags: [release, nsgo-game, launcher, lightbake, materials]
---

NSGo Game 0.5.0 introduces the NSGo Launcher desktop hub, and the 0.5.1 to 0.5.4 patch releases that followed within two days add area-light baking, a much more faithful path tracer, sheen and subsurface materials, and animation retargeting.

## What's New

### NSGo Launcher
`game launcher` opens a native desktop hub for both NSGo Game projects (`game.yaml`) and standalone NSGo Apps (`nsgo.yaml`). It launches the Scene Editor, runs `nsgo build` and `game release` pipelines, and bundles a Kiln 3D modeling workspace, runnable examples, all 27 game and 7 NSGo App starter templates, an offline docs reader and a plugin system. 0.5.1 adds App and Game workspace modes, a signed Plugin & Asset Marketplace, Community and Components views, and nine built-in Kiln examples, with installers for macOS, Windows and Linux on x64 and arm64.

### Light Baking and Path Tracing
- `lightbake.BakeScene` bakes area lights marked `bake: static`, with soft shadows whose penumbra follows the light's size.
- `RenderCamera` and `game render -renderer pathtrace` now light scenes with area lights and trace skinned and morphed meshes, terrains, fur, decals, vertex colors, 3D labels and sprites as the rasterizer draws them.
- The editor gains a dockable 3D Bake, Render & Export panel for lightmaps, CSG-to-GLB baking, path-traced previews and `ExportGLB`.

### Sheen, Subsurface and Richer Materials
- Material files take `sheen` and `subsurface`, and `KHR_materials_sheen`, `KHR_materials_diffuse_transmission` and `KHR_materials_volume` import into them.
- A `heightMap` adds parallax relief, and `toon` blocks take `smoothness`, `threshold` and `shadowColor`, with skinned toon shading and outlines.
- `ExportGLB` writes clearcoat, IOR, unlit, transmission, morph targets, animations and `_LOD<n>` levels, and reports settings glTF cannot carry.

### Animation Retargeting
`anim3d.Retarget` plays a clip authored on one rig on another, and `Library` retargets whole animation packs from several glTF files. Bone maps add a `quadruped` profile and custom profiles, and glTF collider nodes under a skin joint become per-bone hitboxes.

### Rendering and Tooling Polish
- **Lighting**: Cascaded directional shadows, soft area-light shadows, lit decals with normal maps, and OpenEXR `.exr` sky panoramas.
- **Examples**: `showcase3d`, a sunset town square with skinned characters, a physical sky, fog, bloom and GPU fireflies.
- **Errors & checks**: `sceneformat.FieldError` and `scenemodel.ObjectError` name the field or object at fault, and `game check` covers label styles, LDtk levels and 3D label fonts.

## Upgrade Notes

- **NSGo v0.6.0**: 0.5.4 upgrades to NSGo v0.6.0, raising the template and editor Go minimum to 1.27.5.
- **Test helpers**: `random.AssertDeterministic` and `AssertDeterministicSteps` are removed in 0.5.1; use `randomtest.AssertDeterministic` and `randomtest.AssertDeterministicSteps`.
- **gameui**: Its types are now aliases of `gameui/gamewidget`; source code compiles unchanged, but `%T` and `reflect` report the new package.

See the full details in the [GitHub v0.5.4 Release](https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.5.4), or explore the [NSGo Game home page](/game/).
