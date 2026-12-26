weft.setting("dark_theme", "TokyoNight")
weft.bind("ctrl+a>|", "pane.split", {
  direction = "right",
})

weft.action({
  name = "workspace.side",
  title = "Open a pane beside this one",
  run = function()
    weft.client.queue("pane.split", {
      direction = "right",
    })
  end,
})
