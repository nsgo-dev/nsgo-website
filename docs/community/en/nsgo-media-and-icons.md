---
title: Add Video Playback, Icons & Ready-Made Components
description: Meet three practical building blocks in the NSGo ecosystem: a customizable video player core, nearly 3,000 native icons, and copy-in UI modules.
date: 2026-12-03
category: article
author: NSGo Team
authorUrl: https://github.com/nsgo-dev
tags: [nsgo-media, icons, components, cli, ecosystem]
---

Beyond standard buttons and inputs, the NSGo ecosystem includes ready-to-use libraries and copyable UI modules so you can ship faster without reinventing the hard parts.

## 1. NSGo Media: Custom-Styled Video Playback

[NSGo Media](https://github.com/nsgo-dev/nsgo-media) brings FFmpeg-powered video playback to **macOS, Windows, Linux, and iOS**.

It handles decoding, audio/video sync, seeking, subtitles, and hardware acceleration while leaving the controls and chrome entirely up to you:

```go
func Root(cx *core.Scope) core.Node {
	p := player.New(cx)
	p.Open("movie.mkv")
	return core.View{Children: []core.Node{
		player.View{Player: p},
		ui.Button{Text: "Play", OnPress: p.Play},
	}}
}
```

A full reference desktop app, **NSGo Player**, is included in the repository.

## 2. Crisp Native Icons with Zero Runtime JS

- **[NSGo Kubai Icons](https://github.com/nsgo-dev/nsgo-icons-kubai)**: 2,945 layered icons with accent tinting, gradients, shadows, badges, and smooth native hover animations.
- **[NSGo Flag Icons](https://github.com/nsgo-dev/nsgo-icons-flags)**: 271 country and region flags in `4:3` and `1:1` ratios, rendered natively everywhere.

## 3. Copy Complex Components Into Your Own Code

Complex views like chat threads, code editors, and terminals almost always need custom tweaks. With `nsgo add`, you copy the source directly into your project and own it completely:

| Component | What it's for |
| --- | --- |
| `chat` | Message list, composer, actions, and search |
| `code-editor` | Syntax-highlighted code editor |
| `diff-view` | Code diff viewer with inline annotations |
| `commit-graph` | Git history branch graph |
| `file-picker` | Modal file picker with sidebar and breadcrumbs |
| `flow-diagram` | Interactive node-and-edge flow diagram |
| `rich-editor` | Rich text editor |
| `terminal` | Embedded terminal emulator |

```sh
nsgo add -list
nsgo add code-editor
nsgo diff
nsgo remove code-editor
```

See [Copying Components](../../public/en/copying-components.md) for custom registries and license tracking.
