weft.setting("dark_theme", "TokyoNight")
weft.bind("ctrl+a>|", "pane.split", {
  direction = "right",
})

weft.action({
  name = "workspace.side",
  title = "在旁边打开一个窗格",
  run = function()
    weft.client.queue("pane.split", {
      direction = "right",
    })
  end,
})
