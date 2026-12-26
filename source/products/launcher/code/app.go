// Root is the app's first screen.
func Root(cx *core.Scope) core.Node {
	count := core.NewSignal(cx, 0)
	return core.View{Style: core.Style{
		FlexGrow: 1, Padding: core.All(24),
		PaddingEnv: core.EnvAll(core.EnvSafeArea), Gap: 16,
	}, Children: []core.Node{
		core.Text{Content: "myapp", Style: core.Style{
			FontSize: 28, FontWeight: core.FontWeightBold,
		}},
		core.Text{TestID: "presses", ContentFunc: func() string {
			n := count.Get()
			if n == 1 {
				return "Pressed 1 time"
			}
			return fmt.Sprintf("Pressed %d times", n)
		}},
		base.Button{OnPress: func(core.PressEvent) {
			count.Update(func(n int) int { return n + 1 })
		}, Label: "Press me", Style: core.Style{
			Background: core.RGB(0x0969da), CornerRadius: 8,
			Padding: core.Symmetric(10, 16), AlignSelf: core.AlignStart,
			Active: &core.Style{Opacity: core.Alpha(0.8)},
		}, Children: []core.Node{
			core.Text{Content: "Press me", Style: core.Style{
				Color: core.RGB(0xffffff),
			}},
		}},
	}}
}
