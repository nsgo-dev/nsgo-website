---
title: Introduction
description: Example documentation overview page.
order: 1
---

This is an example documentation home page for the standalone site.

## Example code

```go
package main

import (
	"github.com/nsgo-dev/nsgo"
	"github.com/nsgo-dev/nsgo/core"
	"github.com/nsgo-dev/nsgo/ui"
)

func main() { nsgo.Run(Root) }

func Root(cx *core.Scope) core.Node {
	return ui.Button{Text: "Hello NSGo"}
}
```

Continue to [Getting started](getting-started.md) or explore [Components](components.md).
