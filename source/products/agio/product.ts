// Agio's product of the site, at /agio/: the agent core of NSGo apps and the
// app built on it, with the docs of nsgo-dev/nsgo-agio's docs/public/. Moved
// from that repository's website/. Every fact comes from the project's
// README, ARCHITECTURE, release and the app's demo screenshots; keep both
// languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-agio';
const download = `${repo}/releases/latest`;

/** The README's usage, in one process. */
const single = `h := host.New(host.Options{Dir: workDir})

nsgo.Run(func(cx *core.Scope) core.Node {
	return chatview.App{Model: chatview.Bind(cx, h)}
}, nsgo.WindowSize(1040, 720))

h.Close()`;

/** The README's server. */
const server = `h := host.New(host.Options{Dir: workDir})
defer h.Close()

log.Fatal(wire.ListenAndServe(h, "127.0.0.1:7788", token))`;

/** The README's client. */
const client = `c, err := wire.Dial("127.0.0.1:7788", token)
if err != nil {
	log.Fatal(err)
}
defer c.Close()

nsgo.Run(func(cx *core.Scope) core.Node {
	return chatview.App{Model: chatview.Bind(cx, c)}
})`;

/** The release's install scripts. */
const install = `# macOS and Linux
curl -fsSL ${repo}/releases/latest/download/install.sh | sh

# Windows (PowerShell)
irm ${repo}/releases/latest/download/install.ps1 | iex

# The library
go get github.com/oneo-me/nsgo-agio`;

// Each highlight's icon in a color of its own.
const twoColors = ['#0a7cff', '#22a45d'];
const appColors = ['#0a7cff', '#8b5cf6', '#22a45d', '#f59e0b', '#14b8a6', '#ec4899'];
const coreColors = ['#0a7cff', '#22a45d', '#8b5cf6', '#f59e0b', '#14b8a6', '#ec4899'];
const turnColors = ['#8b5cf6', '#f59e0b', '#22a45d'];
const tabColors = ['#0a7cff', '#14b8a6', '#8b5cf6'];
const wireColors = ['#0ea5e9', '#6366f1', '#d97706'];
const getColors = ['#0a7cff', '#22a45d', '#8b5cf6'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'agio',
	name: 'Agio',
	group: 'apps',
	tags: ['apps', 'libraries'],
	tagline: { en: 'The agent core of NSGo apps, and its app', zh: 'NSGo 应用的智能体核心，以及它的应用' },
	title: { en: 'Agio: coding agents, inside your app', zh: 'Agio：把编程智能体放进你的应用' },
	description: {
		en: 'Agio is the agent core of NSGo apps: it runs pi, Codex, Claude Code, OpenCode, Grok Build, Antigravity, Kiro, Muse Code, fx and CodeBuddy Code and shows their work on phones and desktops. Agio, the app, is that core on its own, for macOS, Windows and Linux.',
		zh: 'Agio 是 NSGo 应用的智能体核心：运行 pi、Codex、Claude Code、OpenCode、Grok Build、Antigravity、Kiro、Muse Code、fx 和 CodeBuddy Code，并在手机与桌面上展示它们的工作。Agio 应用就是这个核心本身，支持 macOS、Windows 和 Linux。',
	},
	logo: './products/agio/assets/logo.png',
	theme: {
		palette: {
			dark: '#3d9bff',
			light: '#0a6fe6',
			gradientDark: 'linear-gradient(125deg, #a8d2ff 0%, #3d9bff 52%, #7c8cff 100%)',
			gradientLight: 'linear-gradient(125deg, #0a7cff 0%, #0060d1 55%, #5b5ee0 100%)',
			ctaDark: '#0a7cff',
			ctaLight: '#0a6fe6',
		},
		hero: 'center',
		backdrop: 'glow',
		surface: 'hairline',
	},
	public: './products/agio/public',
	favicon: 'favicon.svg',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: { copyright: '© 2026 ONEO' },
	home: {
		headline: { en: ['Coding agents.', 'Inside your app.'], zh: ['编程智能体', '放进你的应用'] },
		lead: {
			en: 'Agio is the agent core of NSGo apps: it runs the coding agents you already use and shows their work on phones and desktops. Agio, the app, is that core on its own — to try, to test, or simply to use.',
			zh: 'Agio 是 NSGo 应用的智能体核心：运行你已经在用的编程智能体，并在手机与桌面上展示它们的工作。Agio 应用就是这个核心本身——拿来试用、测试，或者直接当工具用。',
		},
		actions: [
			{ label: { en: 'Download Agio', zh: '下载 Agio' }, href: download },
			{ label: { en: 'Documentation', zh: '文档' }, href: 'docs/', variant: 'secondary' },
		],
		chips: {
			en: ['macOS', 'Windows', 'Linux', 'arm64 · x64', 'Free and open source'],
			zh: ['macOS', 'Windows', 'Linux', 'arm64 · x64', '免费开源'],
		},
		visual: './products/agio/components/AppShot.tsx',
		sections: {
			en: [
				{ type: 'component', component: './products/agio/components/Agents.tsx' },
				{
					type: 'cards',
					id: 'what',
					eyebrow: 'What it is',
					title: 'One core, two ways to use it',
					text: 'Most of Agio is a Go module other NSGo apps build their development environments on. The rest is an app that shows what it can do.',
					columns: 2,
					items: paint(
						[
							{ icon: 'layers', title: 'The agent core of NSGo apps', text: 'Bring the agents you use into your own app: drivers, a host, a wire protocol and ready views behind one neutral API, with screens for phones and desktops and agents on every desktop system.' },
							{ icon: 'app-window', title: 'Agio, the app', text: 'The same core in a window of its own: a demo of what Agio does, a place to test it, and a simple tool for working with agents. Released on GitHub, and it updates itself.' },
						],
						twoColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'app',
					eyebrow: 'The app',
					title: 'Start a task, follow the agent',
					text: 'Pick the project and the model, and follow the agent as it works. Everything here comes from the library; the app adds the rest of a desktop tool.',
					component: './products/agio/components/NewShot.tsx',
					items: paint(
						[
							{ icon: 'folder-open', title: 'Tasks, not chats', text: 'New task asks which project to work in. Running tasks lead the sidebar, and all of them come back after a restart.' },
							{ icon: 'bot', title: 'The agents you already have', text: 'Add an agent CLI under Providers; Agio finds it on your login shell’s PATH and runs it with your own sign-in. Turn each of its models on or off.' },
							{ icon: 'terminal', title: 'Your project, one click away', text: 'The title bar opens a task’s folder in Finder, your terminal, your editor or your Git client.' },
							{ icon: 'palette', title: 'Made to look like yours', text: 'Color schemes for light and dark over a translucent window, an optional grain, in English or Chinese.' },
							{ icon: 'bell-ring', title: 'It tells you when it’s done', text: 'A sound and a notification when an agent stops, and the computer kept awake while agents work.' },
							{ icon: 'download', title: 'Up to date by itself', text: 'Signed releases on GitHub. Agio installs them in place on macOS and Windows, and opens the release on Linux.' },
						],
						appColors,
					),
				},
				{
					type: 'features',
					variant: 'grid',
					id: 'library',
					eyebrow: 'The library',
					title: 'The parts between a CLI and your window',
					text: 'Drivers translate, a host folds, and a view shows. Each layer only knows the one below it.',
					items: paint(
						[
							{ icon: 'plug', title: 'Many drivers, one vocabulary', text: 'Each agent speaks its own protocol. Agio turns them into the same events, turns and statuses; nothing above the drivers knows which one runs.' },
							{ icon: 'messages-square', title: 'Turns you can read', text: 'Thinking, tool calls, streamed Markdown and the time a turn took fold into a conversation. A running turn stays open; a finished one steps aside.' },
							{ icon: 'network', title: 'Here, or across the wire', text: 'host.Host runs agents on macOS, Windows or Linux. wire serves the same backend over TCP, a pipe or SSH, so a phone can show the agents a computer runs.' },
							{ icon: 'tablet-smartphone', title: 'Views for phones and desktops', text: 'chatview.App brings tasks, a sidebar, a composer, model and reasoning choices, settings and each account’s limits, built with NSGo.' },
							{ icon: 'server', title: 'A server without a UI', text: 'Everything below chatview is headless. A server builds without NSGo, and views reach agents only through agio.Backend.' },
							{ icon: 'shield-check', title: 'Nothing kept behind your back', text: 'Agio persists nothing; your app keeps a conversation’s cursor, folder and model. Keep a server private and give it a token.' },
						],
						coreColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'transcript',
					eyebrow: 'Turns',
					title: 'A transcript, not a log',
					text: 'Open a finished turn and read what happened: the reasoning, the files it opened, the commands it ran, the answer that streamed in.',
					component: './products/agio/components/DetailShot.tsx',
					items: paint(
						[
							{ icon: 'brain', title: 'Thinking', text: 'Reasoning stays a step, not a wall of text.' },
							{ icon: 'wrench', title: 'Tools', text: 'Each call keeps its target and its output.' },
							{ icon: 'file-text', title: 'Answer', text: 'The reply streams in as Markdown.' },
						],
						turnColors,
					),
				},
				{
					type: 'tabs',
					id: 'how',
					eyebrow: 'How it works',
					title: 'One contract, two places to run',
					text: 'A view shows an agio.Backend. A host is one; a wire client is another. Swap it, and the same window shows local or remote agents.',
					tabs: [
						{
							label: 'In this process',
							title: 'Agents on this machine',
							text: 'host.Host starts the agent CLIs on this machine and hands their conversations straight to the view. Run it with go tool nsgo dev cmd/agio.',
							items: paint([{ icon: 'cpu', title: 'One process', text: 'The way Agio, the app, runs its agents.' }], tabColors),
							code: { lang: 'go', code: single },
						},
						{
							label: 'As a server',
							title: 'Serve the same host',
							text: 'wire serves the same host over TCP with a token. It builds without NSGo, so it runs anywhere Go does. Try it with go run ./examples/server -token secret.',
							items: paint([{ icon: 'server', title: 'Headless', text: 'wire.Serve serves any byte stream too, such as an SSH session.' }], [tabColors[1]]),
							code: { lang: 'go', code: server },
						},
						{
							label: 'As a client',
							title: 'Agents somewhere else',
							text: 'wire.Client is a backend too. Hand it to the same chatview.App and the agents run somewhere else. Try it with AGIO_TOKEN=secret go tool nsgo dev examples/client.',
							items: paint([{ icon: 'smartphone', title: 'The same views', text: 'A phone or a desktop shows the agents a server runs.' }], [tabColors[2]]),
							code: { lang: 'go', code: client },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'wire',
					eyebrow: 'Built for the wire',
					title: 'Remote conversations that read live',
					columns: 3,
					items: paint(
						[
							{ icon: 'gauge', title: 'Published, not pushed', text: 'A served session coalesces changes and publishes at most about 30 times a second, so a reply reads live without flooding a slow link.' },
							{ icon: 'git-compare', title: 'Only what changed', text: 'Turns travel as transcript patches. Streamed text sends only what arrived, not the whole conversation again.' },
							{ icon: 'shield-check', title: 'Only its own processes', text: 'Agents start in their own process group. Stopping one stops what it started, and a host signals only what it launched.' },
						],
						wireColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'download',
					eyebrow: 'Get Agio',
					title: 'Download the app, or build on the core',
					text: 'Agio is on GitHub for macOS, Windows and Linux, on arm64 and x64, and updates itself. The library needs Go 1.27 and the agent CLIs you want on the login shell’s PATH.',
					items: paint(
						[
							{ icon: 'download', title: 'From the release', text: 'A disk image for macOS, an installer for Windows, and AppImage, Debian and Arch packages for Linux.' },
							{ icon: 'terminal', title: 'From a terminal', text: 'The release’s scripts install the app on macOS, Linux and Windows.' },
							{ icon: 'eye', title: 'Anonymous statistics', text: 'Agio counts when it is open and used and which agents messages go to, never prompts or folders; its settings turn this off.' },
						],
						getColors,
					),
					code: { lang: 'sh', code: install },
				},
				{
					type: 'end',
					logo: './products/agio/assets/logo.png',
					title: 'Bring coding agents into your app.',
					text: 'Download Agio to work with your agents, or build your own development environment on its core.',
					actions: [
						{ label: 'Download Agio', href: download },
						{ label: 'Documentation', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{ type: 'component', component: './products/agio/components/Agents.tsx' },
				{
					type: 'cards',
					id: 'what',
					eyebrow: '是什么',
					title: '一个核心，两种用法',
					text: 'Agio 的主体是一个 Go 模块，其他 NSGo 应用在它之上搭建自己的开发环境；其余部分是一个展示它能做什么的应用。',
					columns: 2,
					items: paint(
						[
							{ icon: 'layers', title: 'NSGo 应用的智能体核心', text: '把你在用的智能体接进自己的应用：驱动、host、wire 协议和现成的视图共用一套中立的 API，界面适配手机与桌面，智能体运行在各大桌面系统上。' },
							{ icon: 'app-window', title: 'Agio 应用', text: '同一个核心，装进它自己的窗口：用来演示 Agio 能做什么、测试它的功能，也是一个与智能体协作的简单工具。在 GitHub 发布，并会自动更新。' },
						],
						twoColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'app',
					eyebrow: '应用',
					title: '新建任务，看智能体完成',
					text: '选好项目和模型，看着智能体一步步完成。这里的一切都来自库，应用补上了桌面工具的其余部分。',
					component: './products/agio/components/NewShot.tsx',
					items: paint(
						[
							{ icon: 'folder-open', title: '是任务，不只是聊天', text: '新建任务时先选项目。进行中的任务排在侧边栏最前，重启后全部恢复。' },
							{ icon: 'bot', title: '用你已有的智能体', text: '在“提供商”中添加智能体 CLI，Agio 在登录 shell 的 PATH 中找到它，用你自己的登录状态运行；它的每个模型都可以单独开关。' },
							{ icon: 'terminal', title: '一键打开项目', text: '标题栏可以在访达、终端、编辑器或 Git 客户端中打开任务所在的文件夹。' },
							{ icon: 'palette', title: '照你的喜好来', text: '浅色与深色各有配色方案，铺在半透明的窗口上，可选颗粒质感，界面支持中文和英文。' },
							{ icon: 'bell-ring', title: '做完了会告诉你', text: '智能体停下时播放声音并发送通知，智能体工作时保持电脑唤醒。' },
							{ icon: 'download', title: '自己保持最新', text: '在 GitHub 发布签名的版本。macOS 和 Windows 上就地安装更新，Linux 上打开发布页面。' },
						],
						appColors,
					),
				},
				{
					type: 'features',
					variant: 'grid',
					id: 'library',
					eyebrow: '库',
					title: 'CLI 与你的窗口之间的那些部分',
					text: '驱动负责翻译，host 负责折叠，视图负责展示。每一层只认识下一层。',
					items: paint(
						[
							{ icon: 'plug', title: '多个驱动，一套词汇', text: '每个智能体各说各的协议。Agio 把它们变成同一套事件、轮次和状态；驱动之上，没有人知道正在运行哪一个。' },
							{ icon: 'messages-square', title: '读得懂的轮次', text: '思考、工具调用、流式 Markdown 和一轮所花的时间，折叠成一段对话。运行中的轮次保持展开，结束的轮次让到一边。' },
							{ icon: 'network', title: '就在本机，或隔着网络', text: 'host.Host 在 macOS、Windows 或 Linux 上运行智能体。wire 通过 TCP、管道或 SSH 提供同一个后端，手机也能展示电脑上运行的智能体。' },
							{ icon: 'tablet-smartphone', title: '手机与桌面的视图', text: 'chatview.App 带来任务、侧边栏、输入框、模型与推理档位、设置，以及每个账户的限额，用 NSGo 构建。' },
							{ icon: 'server', title: '没有 UI 的服务端', text: 'chatview 以下都是无头的。服务端不依赖 NSGo 就能构建，视图只通过 agio.Backend 接触智能体。' },
							{ icon: 'shield-check', title: '不在背后留下任何东西', text: 'Agio 不持久化任何东西；你的应用保存对话的 cursor、目录和模型。把服务端放在私有网络，并给它一个令牌。' },
						],
						coreColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'transcript',
					eyebrow: '轮次',
					title: '一份记录，不是日志',
					text: '展开一个结束的轮次，读一读发生了什么：推理、打开的文件、运行的命令、流式写出的回答。',
					component: './products/agio/components/DetailShot.tsx',
					items: paint(
						[
							{ icon: 'brain', title: '思考', text: '推理是一个步骤，不是一堵文字墙。' },
							{ icon: 'wrench', title: '工具', text: '每次调用都保留目标和输出。' },
							{ icon: 'file-text', title: '回答', text: '回复以 Markdown 流式写出。' },
						],
						turnColors,
					),
				},
				{
					type: 'tabs',
					id: 'how',
					eyebrow: '工作方式',
					title: '一个契约，两个运行地点',
					text: '视图展示 agio.Backend。host 是一个，wire 客户端是另一个。换掉它，同一个窗口就能展示本机或远程的智能体。',
					tabs: [
						{
							label: '在本进程',
							title: '智能体在本机运行',
							text: 'host.Host 在本机启动智能体 CLI，把它们的对话直接交给视图。用 go tool nsgo dev cmd/agio 运行。',
							items: paint([{ icon: 'cpu', title: '一个进程', text: 'Agio 应用就是这样运行智能体的。' }], tabColors),
							code: { lang: 'go', code: single },
						},
						{
							label: '作为服务端',
							title: '提供同一个 host',
							text: 'wire 用令牌通过 TCP 提供同一个 host。它不依赖 NSGo，Go 能跑的地方它都能跑。用 go run ./examples/server -token secret 试试。',
							items: paint([{ icon: 'server', title: '无头运行', text: 'wire.Serve 也能通过任意字节流提供服务，例如 SSH 会话。' }], [tabColors[1]]),
							code: { lang: 'go', code: server },
						},
						{
							label: '作为客户端',
							title: '智能体在别处运行',
							text: 'wire.Client 也是一个后端。把它交给同一个 chatview.App，智能体就在别处运行。用 AGIO_TOKEN=secret go tool nsgo dev examples/client 试试。',
							items: paint([{ icon: 'smartphone', title: '同样的视图', text: '手机或桌面展示服务端运行的智能体。' }], [tabColors[2]]),
							code: { lang: 'go', code: client },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'wire',
					eyebrow: '为网络而生',
					title: '远程对话，读起来是实时的',
					columns: 3,
					items: paint(
						[
							{ icon: 'gauge', title: '发布，而不是推送', text: '服务端上的会话会合并变化，每秒最多发布约 30 次，回复读起来是实时的，又不会淹没慢连接。' },
							{ icon: 'git-compare', title: '只发送变化', text: '轮次以补丁的形式传输。流式文本只发送新到达的部分，而不是整段对话重来。' },
							{ icon: 'shield-check', title: '只碰自己的进程', text: '智能体在自己的进程组中启动。停掉一个，就停掉它启动的东西；host 只给自己启动的进程发信号。' },
						],
						wireColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'download',
					eyebrow: '获取 Agio',
					title: '下载应用，或基于核心开发',
					text: 'Agio 在 GitHub 发布，支持 macOS、Windows 和 Linux，arm64 与 x64，并会自动更新。库需要 Go 1.27，以及登录 shell 的 PATH 中你想用的智能体 CLI。',
					items: paint(
						[
							{ icon: 'download', title: '从发布页下载', text: 'macOS 用磁盘映像，Windows 用安装程序，Linux 有 AppImage、Debian 和 Arch 安装包。' },
							{ icon: 'terminal', title: '在终端中安装', text: '发布附带的脚本可在 macOS、Linux 和 Windows 上安装应用。' },
							{ icon: 'eye', title: '匿名统计', text: 'Agio 统计应用何时打开和使用、消息发给了哪些智能体，从不包含提示词或文件夹；可在设置中关闭。' },
						],
						getColors,
					),
					code: { lang: 'sh', code: install },
				},
				{
					type: 'end',
					logo: './products/agio/assets/logo.png',
					title: '把编程智能体放进你的应用',
					text: '下载 Agio 与你的智能体协作，或在它的核心之上搭建你自己的开发环境。',
					actions: [
						{ label: '下载 Agio', href: download },
						{ label: '文档', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
