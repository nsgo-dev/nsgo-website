// NSGo Launcher's product of the site, at /launcher/: the desktop app people
// start NSGo with, and the docs of nsgo-dev/nsgo-launcher's docs/public/. The
// reader has never made an app. Every fact comes from that repository's README,
// docs and code, and the names of buttons from its views. Keep both languages
// saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-launcher';

/** Runs the launcher without installing it, as the README shows. */
const run = 'go run github.com/nsgo-dev/nsgo-launcher@latest';

// Each highlight's icon in a color of its own.
const whyColors = ['#ea580c', '#0284c7', '#16a34a'];
const codeColors = ['#0284c7', '#7c3aed', '#ea580c'];
const featureColors = ['#ea580c', '#7c3aed', '#0284c7', '#16a34a', '#d97706', '#e11d48'];
const systemColors = ['#ea580c', '#0284c7', '#16a34a'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'launcher',
	name: 'NSGo Launcher',
	group: 'start',
	tags: ['apps', 'tools'],
	tagline: {
		en: 'The place to start with NSGo, from an empty computer to a running app',
		zh: '从这里开始用 NSGo，从一台空电脑到跑起来的应用',
	},
	title: {
		en: 'NSGo Launcher: the place to start with NSGo',
		zh: 'NSGo Launcher：从这里开始用 NSGo',
	},
	description: {
		en: 'A desktop app for macOS, Windows and Linux that takes you from an empty computer to a running app or game, then manages your projects, SDK versions, components and plugins in one window.',
		zh: '适用于 macOS、Windows 和 Linux 的桌面应用。带你从一台空电脑走到跑起来的应用或游戏，之后在一个窗口里管理项目、SDK 版本、组件和插件。',
	},
	logo: './products/launcher/assets/logo.png',
	theme: {
		// The icon's orange running into its red.
		palette: {
			dark: '#ff9a5c',
			light: '#bd3c17',
			gradientDark: 'linear-gradient(100deg, #ffc48f 0%, #ff9a4d 50%, #f2453d 100%)',
			gradientLight: 'linear-gradient(100deg, #e8622a 0%, #c9301f 100%)',
			ctaDark: '#bd3c17',
			ctaLight: '#bd3c17',
		},
		hero: 'center',
		backdrop: 'glow',
		surface: 'cinema',
	},
	public: './products/launcher/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	docs: { entry: 'docs/launcher/' },
	footer: { copyright: '© 2026 NSGo', license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` } },
	home: {
		headline: {
			en: ['From an empty computer', 'to a running app'],
			zh: ['从一台空电脑，', '到跑起来的应用'],
		},
		lead: {
			en: 'NSGo Launcher is the place to start with NSGo. It checks what your computer needs, makes your first app or game from a template, and looks after the projects that follow.',
			zh: 'NSGo Launcher 是开始用 NSGo 的地方。它检查电脑上缺什么，用模板做出你的第一个应用或游戏，之后的项目也在这里管理。',
		},
		actions: [
			{ label: { en: 'Get the launcher', zh: '下载启动器' }, href: '#get' },
			{ label: { en: 'Read the guide', zh: '阅读指南' }, href: 'docs/launcher/', variant: 'secondary' },
		],
		chips: ['macOS', 'Windows', 'Linux', 'Apache-2.0'],
		visual: './products/launcher/components/FirstSteps.tsx',
		sections: {
			en: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: 'Why start here',
					title: 'Made for your very first app',
					columns: 3,
					items: paint(
						[
							{ icon: 'circle-check', title: 'One thing to install', text: 'NSGo apps need Go. The launcher checks whether you have it, and links the download when it is missing or too old.' },
							{ icon: 'layers', title: 'Start from something that works', text: 'Every template is a project that already runs. Choose one, give it a name, and change it from there.' },
							{ icon: 'mouse-pointer-click', title: 'Buttons first, commands later', text: 'Create, run, check and build with a button. The build log shows each command and its output, for when you want to learn them.' },
						],
						whyColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'first-app',
					eyebrow: 'Your first app',
					title: 'One screen, small enough to read',
					text: 'This is all the code of the blank template’s screen. Write another name in place of myapp, and watch the window.',
					items: paint(
						[
							{ icon: 'type', title: 'A title', text: 'core.Text puts words on the screen.' },
							{ icon: 'hash', title: 'A count', text: 'core.NewSignal keeps the number. When it changes, the text that reads it follows.' },
							{ icon: 'mouse-pointer-click', title: 'A button', text: 'OnPress says what a press does: here, add one.' },
						],
						codeColors,
					),
					component: './products/launcher/components/FirstEdit.tsx',
				},
				{
					type: 'tabs',
					id: 'templates',
					eyebrow: 'Templates',
					title: 'Make an app, or make a game',
					text: 'Choose on the welcome page, and switch in the title bar whenever you like.',
					tabs: [
						{
							label: 'Apps',
							title: 'Tools, notes and dashboards',
							text: 'Start from a blank window, a notes app, or a to-do list with its own Go server. The app side leaves out everything only games need.',
							component: './products/launcher/components/AppTemplates.tsx',
						},
						{
							label: 'Games',
							title: '2D, 3D and online',
							text: 'All 27 templates are games you can play first and then change, and the examples walk you through their code step by step.',
							component: './products/launcher/components/GameTemplates.tsx',
						},
					],
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'Features',
					title: 'Everything after that, in the same window',
					text: 'The launcher looks after your projects once the first one runs.',
					items: paint(
						[
							{ icon: 'folder-open', title: 'Projects', text: 'Create or import a project, then run, check, build and publish it from its own page. The build log shows what every command said.' },
							{ icon: 'package', title: 'SDK versions', text: 'Install, switch and remove NSGo and NSGo Game releases, or use a checkout of the source.' },
							{ icon: 'component', title: 'Components', text: 'Add ready-made NSGo parts to a project, and see which ones it already has.' },
							{ icon: 'users', title: 'Community', text: 'Browse apps and games other people made, and install them.' },
							{ icon: 'cube', title: 'Kiln scenes', text: 'Inspect, preview, bake and export 3D scenes for your game.' },
							{ icon: 'plug', title: 'Plugins', text: 'Extend the launcher with a YAML file or a Go package, and install asset packs from the marketplace.' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'get',
					eyebrow: 'Get NSGo Launcher',
					title: 'Download it, or run it with Go',
					text: 'Free and open source. Download the package for your system, or run the launcher with Go 1.27.5 or later without installing it.',
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS', text: 'Apple silicon and Intel.' },
							{ icon: 'app-window', title: 'Windows', text: 'x64 and Arm64.' },
							{ icon: 'terminal', title: 'Linux', text: 'x64 and Arm64.' },
						],
						systemColors,
					),
					code: { lang: 'sh', code: run },
					component: './products/launcher/components/Download.tsx',
				},
				{
					type: 'end',
					logo: './products/launcher/assets/logo.png',
					title: 'Your first app is four steps away.',
					text: 'Open the launcher, follow the welcome page, and press Run.',
					actions: [
						{ label: 'Get the launcher', href: '#get' },
						{ label: 'Read the guide', href: 'docs/launcher/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: '为什么从这里开始',
					title: '为你的第一个应用准备',
					columns: 3,
					items: paint(
						[
							{ icon: 'circle-check', title: '只需要装一样', text: 'NSGo 应用需要 Go。启动器会检查电脑上有没有，没有或版本太旧时给出下载链接。' },
							{ icon: 'layers', title: '从能跑的项目开始', text: '每个模板都是已经能运行的项目。挑一个，起个名字，再慢慢改成你的。' },
							{ icon: 'mouse-pointer-click', title: '先点按钮，再学命令', text: '新建、运行、检查和构建都有按钮。构建日志会显示每条命令和它的输出，想学时随时能看。' },
						],
						whyColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'first-app',
					eyebrow: '你的第一个应用',
					title: '只有一个界面，很快就能读完',
					text: '这就是空白模板界面的全部代码。把 myapp 换成别的名字，看看窗口。',
					items: paint(
						[
							{ icon: 'type', title: '一行标题', text: 'core.Text 把文字放到界面上。' },
							{ icon: 'hash', title: '一个计数', text: 'core.NewSignal 记住这个数。它一变，用到它的文字也跟着变。' },
							{ icon: 'mouse-pointer-click', title: '一个按钮', text: 'OnPress 写明按下后做什么：这里是加一。' },
						],
						codeColors,
					),
					component: './products/launcher/components/FirstEdit.tsx',
				},
				{
					type: 'tabs',
					id: 'templates',
					eyebrow: '模板',
					title: '做应用，或者做游戏',
					text: '在欢迎页选一个，之后随时可以在标题栏切换。',
					tabs: [
						{
							label: '应用',
							title: '工具、笔记和数据看板',
							text: '可以从空白窗口、笔记应用，或者自带 Go 服务端的待办清单开始。做应用时，只有游戏才用得到的功能都不会出现。',
							component: './products/launcher/components/AppTemplates.tsx',
						},
						{
							label: '游戏',
							title: '2D、3D 和联机',
							text: '27 个模板都是能玩的游戏，先玩再改；示例还会一步步带你读源码。',
							component: './products/launcher/components/GameTemplates.tsx',
						},
					],
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: '功能',
					title: '之后的事，也在这个窗口里',
					text: '第一个项目跑起来以后，启动器继续照看你的项目。',
					items: paint(
						[
							{ icon: 'folder-open', title: '项目', text: '新建或导入项目，然后在它自己的页面上运行、检查、构建和发布。构建日志里能看到每条命令的输出。' },
							{ icon: 'package', title: 'SDK 版本', text: '安装、切换和移除 NSGo 与 NSGo Game 的发布版，也可以用本地检出的源码。' },
							{ icon: 'component', title: '组件', text: '给项目加上现成的 NSGo 组件，也能看到已经加过哪些。' },
							{ icon: 'users', title: '社区', text: '看看别人做的应用和游戏，喜欢就安装。' },
							{ icon: 'cube', title: 'Kiln 场景', text: '为游戏查看、预览、烘焙和导出 3D 场景。' },
							{ icon: 'plug', title: '插件', text: '用一个 YAML 文件或 Go 包扩展启动器，还能从市场安装资产包。' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'get',
					eyebrow: '获取 NSGo Launcher',
					title: '下载安装，或者用 Go 直接运行',
					text: '免费开源。下载适合你系统的安装包；有 Go 1.27.5 或更新的版本时，也可以不安装直接运行。',
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS', text: 'Apple 芯片和 Intel。' },
							{ icon: 'app-window', title: 'Windows', text: 'x64 和 Arm64。' },
							{ icon: 'terminal', title: 'Linux', text: 'x64 和 Arm64。' },
						],
						systemColors,
					),
					code: { lang: 'sh', code: run },
					component: './products/launcher/components/Download.tsx',
				},
				{
					type: 'end',
					logo: './products/launcher/assets/logo.png',
					title: '离你的第一个应用，只有四步',
					text: '打开启动器，跟着欢迎页走，然后点“运行”。',
					actions: [
						{ label: '下载启动器', href: '#get' },
						{ label: '阅读指南', href: 'docs/launcher/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
