// Weft's product of the site, at /weft/: a terminal whose sessions run in a
// server of their own, and the Go packages it is built from, with the docs of
// nsgo-dev/nsgo-terminal's docs/public/. Every fact comes from that
// repository's README, docs and code, and the commands shown are those of v0.1.2;
// what only its main branch has says so. Keep both languages saying the same
// thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-terminal';

const remoteCode = {
	en: `# save a server you reach over SSH
weft hosts add prod ssh://ops@10.0.4.12
weft -S prod ls

# bring one of its ports and a file here
weft -S prod forward -L 8080:127.0.0.1:8080
weft cp prod:/var/log/app.log ./app.log

# pair a phone: listen on the network, show the QR code, approve
weft server start --ws 0.0.0.0:7502
weft pair open
weft pair confirm`,
	zh: `# 保存一台通过 SSH 连接的服务器
weft hosts add prod ssh://ops@10.0.4.12
weft -S prod ls

# 把它的端口和文件带到本机
weft -S prod forward -L 8080:127.0.0.1:8080
weft cp prod:/var/log/app.log ./app.log

# 配对手机：监听网络，显示二维码，再批准
weft server start --ws 0.0.0.0:7502
weft pair open
weft pair confirm`,
};

const lua = (words: { mode: string; action: string; title: string }) => `-- ~/.config/weft/init.lua
weft.setting("dark_theme", "TokyoNight")
weft.bind("ctrl+a>|", "pane.split", { direction = "right" })

-- ${words.mode}
weft.mode("size", { exclusive = true })
weft.bind("ctrl+a>r", "client.mode.enter", { name = "size" })
weft.bind("size/h", "pane.resize", { direction = "left", amount = 5 })
weft.bind("size/escape", "client.mode.exit")

-- ${words.action}
weft.action({
  name = "workspace.side", title = "${words.title}",
  run = function()
    weft.client.queue("pane.split", { direction = "right" })
  end,
})`;

const luaCode = {
	en: lua({
		mode: 'a mode that takes the keys until you leave it',
		action: 'an entry of your own in the command palette',
		title: 'Open a pane beside this one',
	}),
	zh: lua({
		mode: '进入后独占按键的模式，退出才归还',
		action: '命令面板里你自己的一项',
		title: '在旁边打开一个窗格',
	}),
};

/** The embedding guide's ready-made app. */
const appCode = `package main

import (
	"github.com/nsgo-dev/nsgo-terminal/pkg/app"
	"github.com/nsgo-dev/nsgo-terminal/pkg/workspace"
)

func main() {
	app.Run(app.Options{
		Name:     "Acme Terminal",
		ID:       "acme-terminal",
		Settings: workspace.Settings{DarkTheme: "Dracula"},
		Disable:  app.FeaturePairing | app.FeatureHosts,
	})
}`;

/** The README's workspace. */
const workspaceCode = `func Root(cx *core.Scope) core.Node {
	terminals := workspace.New(cx, workspace.Options{AutoFocus: true})
	return core.View{
		Style: core.Style{
			Direction: core.Row,
			Width:     core.Pct(100),
			Height:    core.Pct(100),
		},
		Children: []core.Node{sidebar(terminals), terminals.View()},
	}
}`;

const openCode = (comment: string) => `terminals := workspace.New(cx, workspace.Options{
	Open: func(ctx context.Context, req workspace.OpenRequest) (workspace.Session, error) {
		// ${comment}
		conn, err := dial(ctx, "build-01", req.SessionID)
		return workspace.Session{ID: req.SessionID, Conn: conn}, err
	},
})`;

/** The icon's two strands in turn over a section's tiles, deep enough to show on white as on slate. */
const weave = <T,>(items: T[]) => items.map((item, i) => ({ ...item, color: i % 2 === 0 ? '#149a66' : '#0d8f9c' }));

export default defineProduct({
	id: 'weft',
	name: 'Weft',
	group: 'apps',
	tags: ['apps', 'libraries'],
	tagline: {
		en: 'Terminal sessions that outlive every window, on every device',
		zh: '终端会话不随窗口关闭，每台设备都能接上',
	},
	title: {
		en: 'Weft: terminal sessions that outlive every window',
		zh: 'Weft：不随窗口关闭的终端会话',
	},
	description: {
		en: 'Weft runs your terminals in a server of their own, so desktop, phone, web and command line share the same live sessions. With coding-agent status, a prompt queue and Lua configuration, and Go packages for building your own terminal.',
		zh: 'Weft 把终端放在独立的服务端里运行，桌面、手机、网页和命令行共用同一批会话。它显示编程智能体的状态，支持提示词队列和 Lua 配置，也提供 Go 包，供你做自己的终端应用。',
	},
	logo: './products/weft/assets/logo.png',
	theme: {
		// The icon's mint and teal. The kit writes white on a filled button, so
		// the dark one here is deep enough for that; the home page's own is the
		// mint, with slate words on it (styles.css).
		palette: {
			dark: '#5cf2b4',
			light: '#0b7a6e',
			gradientDark: 'linear-gradient(100deg, #a9ffdb 0%, #5cf2b4 42%, #12b8a6 100%)',
			gradientLight: 'linear-gradient(100deg, #0a8f74 0%, #0b7a6e 46%, #171f26 100%)',
			ctaDark: '#0b7a6e',
			ctaLight: '#171f26',
		},
		hero: 'center',
		backdrop: 'beam',
		surface: 'hairline',
	},
	public: './products/weft/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	docs: {
		sidebar: [
			{ label: { en: 'Start', zh: '开始' }, items: ['docs', 'docs/quick-start', 'docs/mobile'] },
			{ label: { en: 'Use', zh: '使用' }, items: ['docs/agents', 'docs/config', 'docs/cli'] },
			{ label: { en: 'Build', zh: '开发' }, items: ['docs/embed', 'docs/architecture'] },
		],
	},
	footer: { copyright: '© 2026 ONEO' },
	home: {
		headline: {
			en: ['Close the window.', 'Keep the session.'],
			zh: ['窗口可以关，', '会话一直在。'],
		},
		lead: {
			en: 'Weft runs your terminals in a server of their own. Desktop, phone, web and command line all look at the same live session, and closing one of them stops nothing.',
			zh: 'Weft 把终端放在独立的服务端里运行。桌面、手机、网页和命令行看到的是同一个正在运行的会话，关掉哪一个都不会中断。',
		},
		actions: [
			{ label: { en: 'Download Weft', zh: '下载 Weft' }, href: '#get' },
			{ label: { en: 'Documentation', zh: '文档' }, href: 'docs/', variant: 'secondary' },
		],
		chips: {
			en: ['macOS', 'Windows', 'Linux', 'Phones and web from source', 'MIT'],
			zh: ['macOS', 'Windows', 'Linux', '手机与网页版可自行构建', 'MIT'],
		},
		visual: './products/weft/components/Loom.tsx',
		sections: {
			en: [
				{ type: 'component', component: './products/weft/components/PromptQueue.tsx' },
				{
					type: 'features',
					id: 'workspace',
					eyebrow: 'Workspace',
					title: 'More than shells side by side',
					text: 'Tabs, nested splits and floating panes, with what you check between commands in the same window.',
					items: weave([
						{ icon: 'globe', title: 'A browser in a split', text: 'Ports your panes listen on appear in the sidebar. Click one to open the page beside its server.' },
						{ icon: 'git-compare', title: 'Diffs and files', text: 'weft diff shows unstaged or staged changes, or the last commit. Markdown and source files open in panes too.' },
						{ icon: 'layout-dashboard', title: 'Layouts to reuse', text: 'Save tabs, splits and commands as a recipe. Three come with Weft: agent-dev, agent-review and web-preview.' },
						{ icon: 'git-branch', title: 'Where each tab is', text: 'The sidebar shows the branch of every tab’s folder, and marks one with uncommitted changes.' },
						{ icon: 'panel-bottom', title: 'One key away', text: 'Turn on Quick Terminal, and Alt+` drops a terminal over whatever app you are in.' },
						{ icon: 'terminal', title: 'Your dotfiles stay yours', text: 'zsh, bash and fish report their folder and each command’s result without a line in your dotfiles.' },
					]),
				},
				{
					type: 'split',
					id: 'reach',
					eyebrow: 'Remote',
					title: 'The server can be anywhere',
					text: 'The same app and the same commands work with a server on this computer, across the room or in a data center.',
					items: weave([
						{ icon: 'server', title: 'SSH as you have set it up', text: 'Weft goes through your own OpenSSH, with its config, jump hosts and keys. It needs no open port and no token.' },
						{ icon: 'scan-qr', title: 'Phones pair by QR code', text: 'Compare a six-digit code on both screens. Each phone gets a token of its own, which you can revoke.' },
						{ icon: 'key-round', title: 'No one connects unasked', text: 'TCP and WebSocket need a paired device or the server’s token, even on the same computer. Web pages also need their origin allowed.' },
						{ icon: 'plug', title: 'Ports and files come along', text: 'Forward a port in either direction, or copy files and folders, over the same connection.' },
					]),
					code: { lang: 'sh', code: remoteCode.en },
				},
				{
					type: 'split',
					id: 'lua',
					eyebrow: 'Configuration',
					title: 'Set up in Lua, live as you reload',
					text: 'One init.lua holds your settings, keys and commands. Reloading it restarts nothing.',
					items: weave([
						{ icon: 'import', title: 'Bring your terminal’s settings', text: 'weft import reads the font, theme and more from Ghostty, Kitty or Alacritty, and shows the Lua before it writes any.' },
						{ icon: 'keyboard', title: 'Keys the way you think', text: 'Chain keys, or make a mode that has the keyboard to itself. weft keymap lists what each key does and which line set it.' },
						{ icon: 'shield-check', title: 'Mistakes stay harmless', text: 'weft config check finds the line at fault. A broken file leaves the last good one in place, and scripts run in a sandbox.' },
					]),
					code: { lang: 'lua', code: luaCode.en },
				},
				{
					type: 'tabs',
					id: 'build',
					eyebrow: 'For developers',
					title: 'Build your own terminal from the same parts',
					text: 'Weft is made of Go packages with no cgo, and gets nothing yours cannot. They are on the main branch and not in v0.1.2: go get github.com/nsgo-dev/nsgo-terminal@main',
					tabs: [
						{
							label: 'app',
							title: 'A finished app under your name',
							text: 'One call gives you the whole app. The ID keeps its configuration, server and data apart from the user’s Weft. Add your own commands and panes, and turn off what you do not need.',
							code: { lang: 'go', code: appCode },
						},
						{
							label: 'workspace',
							title: 'Terminals inside your NSGo app',
							text: 'Tabs, nested splits, floating panes, find and shortcuts as one view beside your own. It saves nothing and starts no server, and an app can hold several.',
							code: { lang: 'go', code: workspaceCode },
						},
						{
							label: 'Open',
							title: 'Sessions from wherever you keep them',
							text: 'A pane runs the user’s shell, or anything you can read from and write to. That works on phones and the web too, and a dropped connection returns to the same session.',
							code: { lang: 'go', code: openCode('your own connection: any io.ReadWriteCloser') },
						},
					],
				},
				{ type: 'component', component: './products/weft/components/Install.tsx' },
				{
					type: 'end',
					logo: './products/weft/assets/logo.png',
					title: 'Start something long. Then close the window.',
					text: 'It will be further along when you come back.',
					actions: [
						{ label: 'Quick start', href: 'docs/quick-start/' },
						{ label: 'Documentation', href: 'docs/', variant: 'secondary' },
						{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
					],
				},
			],
			zh: [
				{ type: 'component', component: './products/weft/components/PromptQueue.tsx' },
				{
					type: 'features',
					id: 'workspace',
					eyebrow: '工作区',
					title: '不只是并排的命令行',
					text: '标签页、嵌套分屏和浮动窗格，敲命令之间要看的东西也在同一个窗口里。',
					items: weave([
						{ icon: 'globe', title: '分屏里的浏览器', text: '窗格里监听的端口会出现在侧边栏，点一下，就在服务旁边打开网页。' },
						{ icon: 'git-compare', title: '差异和文件', text: 'weft diff 显示未暂存或已暂存的改动，或上一次提交。Markdown 和源码也能在窗格里打开。' },
						{ icon: 'layout-dashboard', title: '布局可以复用', text: '把标签页、分屏和命令存成模板。自带 agent-dev、agent-review 和 web-preview 三个。' },
						{ icon: 'git-branch', title: '每个标签页在哪', text: '侧边栏显示每个标签页所在目录的分支，有未提交的改动会标出来。' },
						{ icon: 'panel-bottom', title: '一键唤出', text: '开启 Quick Terminal 后，在任何应用里按 Alt+` 都能拉下一个终端。' },
						{ icon: 'terminal', title: '不改你的 dotfiles', text: 'zsh、bash 和 fish 会自动报告所在目录和每条命令的结果，配置文件里一行都不用加。' },
					]),
				},
				{
					type: 'split',
					id: 'reach',
					eyebrow: '远程',
					title: '服务端在哪都行',
					text: '无论服务端在本机、隔壁房间还是机房，用的都是同一个应用、同一套命令。',
					items: weave([
						{ icon: 'server', title: '沿用你的 SSH 设置', text: 'Weft 通过你自己的 OpenSSH 连接，配置、跳板机和密钥照常生效，不用开端口，也不用令牌。' },
						{ icon: 'scan-qr', title: '手机扫码配对', text: '核对两边屏幕上的六位数字即可。每部手机都有自己的令牌，可以单独撤销。' },
						{ icon: 'key-round', title: '没有凭据就连不上', text: 'TCP 和 WebSocket 连接要用配对过的设备或服务端的令牌，在本机上也一样。网页还要先允许它的来源。' },
						{ icon: 'plug', title: '端口和文件一起带上', text: '双向转发端口、复制文件和文件夹，都走同一条连接。' },
					]),
					code: { lang: 'sh', code: remoteCode.zh },
				},
				{
					type: 'split',
					id: 'lua',
					eyebrow: '配置',
					title: '用 Lua 配置，重新加载就生效',
					text: '设置、按键和命令都写在一个 init.lua 里，重新加载不会重启任何东西。',
					items: weave([
						{ icon: 'import', title: '带上原来终端的设置', text: 'weft import 从 Ghostty、Kitty 或 Alacritty 读取字体、主题等设置，先给你看 Lua，再决定要不要写入。' },
						{ icon: 'keyboard', title: '按键随你安排', text: '可以连按几组键，也可以定义独占键盘的模式。weft keymap 会列出每个键的作用和它来自哪一行。' },
						{ icon: 'shield-check', title: '写错了也不要紧', text: 'weft config check 会指出错在哪一行。文件有误时继续使用上一份正确的配置，脚本在沙箱里运行。' },
					]),
					code: { lang: 'lua', code: luaCode.zh },
				},
				{
					type: 'tabs',
					id: 'build',
					eyebrow: '面向开发者',
					title: '用同样的部件，做你自己的终端',
					text: 'Weft 由不依赖 cgo 的 Go 包组成，它能用的你都能用。这些包在 main 分支上，v0.1.2 还没有：go get github.com/nsgo-dev/nsgo-terminal@main',
					tabs: [
						{
							label: 'app',
							title: '一个署你名字的完整应用',
							text: '一次调用就得到整个应用。ID 让它的配置、服务端和数据与用户的 Weft 互不相干。你可以加入自己的命令和窗格，也可以关掉不需要的功能。',
							code: { lang: 'go', code: appCode },
						},
						{
							label: 'workspace',
							title: '把终端放进你的 NSGo 应用',
							text: '标签页、嵌套分屏、浮动窗格、查找和快捷键合成一个视图，放在你的界面旁边。它不保存任何东西，也不启动服务端，一个应用里可以放好几个。',
							code: { lang: 'go', code: workspaceCode },
						},
						{
							label: 'Open',
							title: '会话从哪里来由你决定',
							text: '窗格可以运行用户的 shell，也可以接上任何能读写的连接，在手机和网页上同样可用。连接断开后，会回到原来的会话。',
							code: { lang: 'go', code: openCode('你自己的连接：任何 io.ReadWriteCloser') },
						},
					],
				},
				{ type: 'component', component: './products/weft/components/Install.tsx' },
				{
					type: 'end',
					logo: './products/weft/assets/logo.png',
					title: '跑个耗时的任务，然后关掉窗口',
					text: '等你回来，它已经往前走了一大截。',
					actions: [
						{ label: '快速开始', href: 'docs/quick-start/' },
						{ label: '文档', href: 'docs/', variant: 'secondary' },
						{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
					],
				},
			],
		},
	},
});
