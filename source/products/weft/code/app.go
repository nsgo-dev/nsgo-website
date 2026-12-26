app.Run(app.Options{
	Name: "Acme Terminal",
	ID:   "acme-terminal",
	Settings: workspace.Settings{
		DarkTheme: "Dracula",
	},
	Disable: app.FeaturePairing |
		app.FeatureHosts,
})
