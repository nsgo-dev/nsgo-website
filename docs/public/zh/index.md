---
title: 简介
description: 独立站点的示例文档首页。
order: 1
---

这是独立站点的示例文档首页。

## 示例代码

```go
package main

import (
	"github.com/nsgo-dev/nsgo"
	"github.com/nsgo-dev/nsgo/core"
	"github.com/nsgo-dev/nsgo/ui"
)

func main() { nsgo.Run(Root) }

func Root(cx *core.Scope) core.Node {
	return ui.Button{Text: "你好 NSGo"}
}
```

继续阅读[快速开始](getting-started.md)或查看[组件](components.md)。
