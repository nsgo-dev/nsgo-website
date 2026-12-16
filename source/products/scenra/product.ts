// Scenra's product of the site, at /scenra/: the desktop designer and the
// editor other NSGo apps embed, with the docs of nsgo-dev/nsgo-scenra's
// docs/public/. Moved from that repository's website/. Every fact comes from
// the project's README, ARCHITECTURE, release and the app's demo
// screenshots; keep both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-scenra';
const download = `${repo}/releases/latest`;

// The Scenra files the format's tabs show: the music app the screenshots
// open, whose files keep their names in English in both languages.
const design = `design device=phone name="Phone/Now playing"
box class="flex-1 bg-zinc-950"
  use status-bar variant=dark class="px-6"
  icon chevron-down class="size-5 text-white/70" tap="close"
  image "Album art" src="assets/cover.jpg" class="size-64 rounded-3xl"
  text "Blue in Green" class="text-2xl font-bold text-white"
  box class="flex-row items-center justify-between px-8"
    icon skip-back class="size-7 text-white"
    box class="size-16 items-center justify-center rounded-full bg-white"
      icon pause class="size-7 text-zinc-900"
    end
    icon skip-forward class="size-7 text-white" note="Next in the playlist"
  end
end`;

const component = `component width=fill name="Phone/Mini player"
box name=player class="flex-row items-center gap-3 rounded-2xl bg-white p-2"
  image "Album art" name=cover class="size-10 rounded-xl"
  box class="flex-1"
    text "Blue in Green" name=title class="text-xs font-semibold"
    text "Miles Davis" name=artist class="text-[10px] text-zinc-400"
  end
  box name=toggle class="size-9 items-center justify-center rounded-full bg-rose-600"
    icon pause name=toggle-icon class="size-4 text-white"
  end
end
variant paused toggle-icon=play`;

const flow = `flow name="Phone: from Discover to the player"
node open "Open the app" kind=start
node feed "See the daily mix" note="The banner plays right away"
node pick "Tap where?" kind=decision
node list "Open a playlist"
node daily "Play the daily mix"
node play "Open the player"
open -> feed
feed -> pick
pick -> list "playlist card"
pick -> daily "daily mix"
list -> play "a song"
daily -> play`;

/** The README's command line. */
const cli = `# Open a folder and bring the window to the front
scenra open ~/projects/shop

# Show a design without taking the focus
scenra show home.scenra --design sign-in

# What the tab shows, its selection and problems
scenra view

# Report problems without the app
scenra check designs/`;

/** The README's editor in an app of one's own. */
const embed = `nsgo.Run(func(cx *core.Scope) core.Node {
	e := scenraview.New(cx, scenraview.Options{})
	e.OpenPath("designs")
	return core.View{
		Style: core.Style{Direction: core.Row, FlexGrow: 1},
		Children: []core.Node{
			scenraview.Sidebar{Editor: e},
			scenraview.Workspace{Editor: e},
		},
	}
})`;

/** The release's install scripts. */
const install = `# macOS and Linux
curl -fsSL ${repo}/releases/latest/download/install.sh | sh

# Windows (PowerShell)
irm ${repo}/releases/latest/download/install.ps1 | iex`;

// Each highlight's icon in a color of its own.
const featureColors = ['#5b5ee0', '#22a45d', '#f59e0b', '#ec4899', '#0ea5e9', '#14b8a6'];
const assistantColors = ['#5b5ee0', '#ec4899', '#22a45d', '#f59e0b', '#0ea5e9', '#14b8a6'];
const flowColors = ['#22a45d', '#f59e0b', '#8b5cf6'];
const formatColors = ['#5b5ee0', '#ec4899', '#22a45d'];
const folderColors = ['#0ea5e9', '#8b5cf6', '#d97706'];
const cliColors = ['#5b5ee0', '#f59e0b', '#14b8a6'];
const libraryColors = ['#6366f1', '#22a45d', '#ec4899'];
const getColors = ['#5b5ee0', '#22a45d', '#0ea5e9'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'scenra',
	name: 'Scenra',
	group: 'apps',
	tags: ['apps', 'libraries'],
	tagline: { en: 'Screens and flow charts drawn by your coding agent', zh: '由编程智能体画出界面和流程图' },
	title: { en: 'Scenra: design apps by talking', zh: 'Scenra：把应用设计，说出来' },
	description: {
		en: 'Scenra is a desktop designer whose assistant, the coding agent you already use, draws an app’s screens and flow charts in plain-text files you keep. For macOS, Windows and Linux.',
		zh: 'Scenra 是一款桌面设计工具：它的助手就是你已经在用的编程智能体，把应用的界面和流程图画进你自己保存的纯文本文件。支持 macOS、Windows 和 Linux。',
	},
	logo: './products/scenra/assets/logo.png',
	theme: {
		palette: {
			dark: '#8587ff',
			light: '#4f52d6',
			gradientDark: 'linear-gradient(125deg, #c7c8ff 0%, #8587ff 50%, #f0a3c8 100%)',
			gradientLight: 'linear-gradient(125deg, #5b5ee0 0%, #4340c4 50%, #c2417d 100%)',
			ctaDark: '#5b5ee0',
			ctaLight: '#4f52d6',
		},
		hero: 'center',
		backdrop: 'dots',
		surface: 'bento',
	},
	public: './products/scenra/public',
	favicon: 'favicon.svg',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: { copyright: '© 2026 ONEO' },
	home: {
		headline: { en: ['Design apps.', 'By talking.'], zh: ['把应用设计', '说出来'] },
		lead: {
			en: 'Describe the app you have in mind. Scenra’s assistant, the coding agent you already use, draws its screens and flow charts as you agree, in plain-text files that live beside your code.',
			zh: '说出你脑海里的应用。Scenra 的助手就是你已经在用的编程智能体，边商量边画出界面和流程图，存成放在代码旁边的纯文本文件。',
		},
		actions: [
			{ label: { en: 'Download Scenra', zh: '下载 Scenra' }, href: download },
			{ label: { en: 'Documentation', zh: '文档' }, href: 'docs/', variant: 'secondary' },
		],
		chips: {
			en: ['macOS', 'Windows', 'Linux', 'Plain-text .scenra', 'Free and open source'],
			zh: ['macOS', 'Windows', 'Linux', '纯文本 .scenra', '免费开源'],
		},
		visual: './products/scenra/components/AppShot.tsx',
		sections: {
			en: [
				{ type: 'component', component: './products/scenra/components/Agents.tsx' },
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'Designs',
					title: 'Drafts that look like the app',
					text: 'Not wireframes in grey boxes: screens drawn from a few primitives shaped by Tailwind CSS classes, so a draft can look like anything.',
					items: paint(
						[
							{ icon: 'tablet-smartphone', title: 'Phone, tablet and desktop', text: 'Boxes, texts, icons, images and SVG, laid out by Tailwind classes. Zoom, pan and select any element on the canvas.' },
							{ icon: 'mouse-pointer-click', title: 'Screens that play', text: 'Press an element to open another screen, close the one shown or switch tabs. A window’s content can be another design, so its sidebar stays as you play.' },
							{ icon: 'component', title: 'Components, with variants', text: 'A tab bar is drawn once and used everywhere. A use picks variants, changes the texts and styles its component names, and fills its slots.' },
							{ icon: 'sticky-note', title: 'Notes on elements', text: 'Select an element to read its properties and notes, recording what the design itself cannot show.' },
							{ icon: 'languages', title: 'Words, variables and pictures', text: 'Pictures in assets/, words in locales/ catalogs, and variables with modes in variables.yaml, shared by every design.' },
							{ icon: 'git-branch', title: 'A tab for every folder', text: 'Each project opens in a tab with its own conversations, and in a Git repository each file shows the lines it changed since the last commit.' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'assistant',
					eyebrow: 'The assistant',
					title: 'Talk on the right, draw in the middle',
					text: 'The assistant asks what it needs, then writes the folder’s files as the Scenra skill teaches it. Each file redraws as it writes.',
					component: './products/scenra/components/PhoneShot.tsx',
					items: paint(
						[
							{ icon: 'eye', title: 'It sees what you see', text: 'Scenra tells the agent which file is open and what you selected, so “make this bigger” means the element you picked.' },
							{ icon: 'sticky-note', title: 'Notes stay true', text: 'The assistant reads the notes across your designs and updates them as it changes the screens.' },
							{ icon: 'code', title: 'It reads your code', text: 'Conversations work in the open folder, so the agent can read the project and chart how the code there really works.' },
							{ icon: 'undo', title: 'One step to undo', text: 'Sending a message saves your changes, and each turn of the assistant undoes as one step, however many files it touched.' },
							{ icon: 'history', title: 'Conversations that come back', text: 'A folder keeps its conversations, and opening it again resumes them. New ones start with the agent, model and reasoning level chosen last.' },
							{ icon: 'bot', title: 'Agents you choose', text: 'Settings shows the agents Scenra found and turns them or their models on and off. A small model of your choice can title new conversations.' },
						],
						assistantColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'flows',
					eyebrow: 'Flows',
					title: 'Flows of their own',
					text: 'What happens on a screen stays in its design. The workflows between screens, such as checkout or sign-up, are flow charts in flows/, all in one place.',
					component: './products/scenra/components/FlowShot.tsx',
					items: paint(
						[
							{ icon: 'workflow', title: 'Steps', text: 'Starts, steps and ends, each with a note.' },
							{ icon: 'split', title: 'Decisions', text: 'Branches labeled by the choice made.' },
							{ icon: 'grid', title: 'Layout', text: 'Laid out for you, top to bottom or left to right.' },
						],
						flowColors,
					),
				},
				{
					type: 'tabs',
					id: 'format',
					eyebrow: 'The format',
					title: 'Plain text you can read, diff and commit',
					text: 'No database and no lock-in. A .scenra file is a few readable lines, which an agent edits best and a pull request reviews well.',
					tabs: [
						{
							label: 'Design',
							title: 'mobile-now-playing.scenra',
							text: 'A screen at the top of the folder: elements shaped by classes, taps that play, and notes for what a drawing cannot show.',
							items: paint([{ icon: 'smartphone', title: 'Designs', text: 'Windows and screens sit at the top of the folder.' }], [formatColors[0]]),
							code: { lang: 'text', code: design },
						},
						{
							label: 'Component',
							title: 'components/mini-player.scenra',
							text: 'A piece screens share. It names the elements a use may change and declares its variants, such as paused.',
							items: paint([{ icon: 'component', title: 'Components', text: 'Drawn once in components/ and used by every screen.' }], [formatColors[1]]),
							code: { lang: 'text', code: component },
						},
						{
							label: 'Flow',
							title: 'flows/mobile-feed-to-player.scenra',
							text: 'A workflow as nodes and edges. Scenra lays it out, so the file says only what happens.',
							items: paint([{ icon: 'workflow', title: 'Flows', text: 'Listed atop the sidebar, apart from the screens.' }], [formatColors[2]]),
							code: { lang: 'text', code: flow },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'folder',
					eyebrow: 'Projects',
					title: 'One folder, one place for each kind',
					text: 'A project is flat, so a file’s name alone links to it, and moving it between folders breaks nothing.',
					columns: 3,
					items: paint(
						[
							{ icon: 'app-window', title: 'Designs', text: 'Windows and screens sit at the top of the folder, grouped in the sidebar by names such as Phone/Discover.' },
							{ icon: 'layers', title: 'components/ · views/', text: 'What screens share; views fill the outlets of their windows and play inside them.' },
							{ icon: 'image', title: 'flows/ · assets/', text: 'Flow charts are listed atop the sidebar; pictures are named by their path, such as assets/latte.jpg.' },
						],
						folderColors,
					),
				},
				{
					type: 'split',
					id: 'command-line',
					eyebrow: 'Command line and 3D',
					title: 'Drive Scenra from a terminal',
					text: 'scenra drives the running app from a terminal, a script or a coding agent, starting it when it is not running; what it changes shows in the window at once.',
					items: paint(
						[
							{ icon: 'terminal', title: 'On your PATH', text: 'The Windows and Linux installers put scenra on the PATH; on macOS, Install Command Line Tool… in the Scenra menu links it.' },
							{ icon: 'cube', title: '3D models with Kiln', text: 'Designs show 3D models straight from their sources in assets/, and you turn them on the canvas.' },
							{ icon: 'sparkles', title: 'Kiln for the assistant', text: 'The assistant runs the kiln command line built into the app to import, rig, animate and export models or render turntables and sprite sheets.' },
						],
						cliColors,
					),
					code: { lang: 'sh', code: cli },
				},
				{
					type: 'split',
					id: 'library',
					eyebrow: 'For developers',
					title: 'Put Scenra’s editor in your app',
					text: 'scenraview gives other NSGo apps the same editor and assistant: lay out its sidebar, canvas and conversation yourself, or take the whole window.',
					items: paint(
						[
							{ icon: 'bot', title: 'Agents through Agio', text: 'The assistant runs the agents of an Agio backend, taught the format by the skills Scenra ships.' },
							{ icon: 'eye', title: 'Read-only views', text: 'Still, Showcase, Cover, Preview and Thumbnail draw files, components and projects on a canvas of the app’s own.' },
							{ icon: 'file-code', title: 'The format without NSGo', text: 'flowfile reads and writes .scenra files, and Check reports a folder’s problems without an editor.' },
						],
						libraryColors,
					),
					code: { lang: 'go', code: embed },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'download',
					eyebrow: 'Get Scenra',
					title: 'Download Scenra',
					text: 'Installers for macOS on Apple silicon, Windows on x64 and ARM64, and Linux on x64, on GitHub. Scenra checks for updates daily and installs them itself.',
					items: paint(
						[
							{ icon: 'download', title: 'From the release', text: 'A disk image for macOS, setup programs for Windows, and AppImage, Debian and Arch packages for Linux.' },
							{ icon: 'terminal', title: 'From a terminal', text: 'The release’s scripts install the app on macOS, Linux and Windows.' },
							{ icon: 'shield-check', title: 'Anonymous statistics', text: 'Release builds count use under a random install ID, never designs, messages or paths; Settings › Statistics turns them off.' },
						],
						getColors,
					),
					code: { lang: 'sh', code: install },
				},
				{
					type: 'end',
					logo: './products/scenra/assets/logo.png',
					title: 'Design your next app by talking.',
					text: 'Download Scenra, open a folder and describe the app you have in mind.',
					actions: [
						{ label: 'Download Scenra', href: download },
						{ label: 'Documentation', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{ type: 'component', component: './products/scenra/components/Agents.tsx' },
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: '设计',
					title: '草稿就像应用本身',
					text: '不是灰色方框的线框图：界面由几种基本元素搭成，外观由 Tailwind CSS 类控制，草稿可以是任何样子。',
					items: paint(
						[
							{ icon: 'tablet-smartphone', title: '手机、平板和桌面', text: '盒子、文字、图标、图片和 SVG，用 Tailwind 类排布。在画布上缩放、平移，选中任意元素。' },
							{ icon: 'mouse-pointer-click', title: '界面可以演示', text: '按下一个元素，就能打开另一个界面、关闭当前界面或切换标签。窗口的内容区可以是另一个设计，演示时侧边栏保持不动。' },
							{ icon: 'component', title: '带变体的组件', text: '标签栏画一次，处处使用。每次使用可以挑选变体，修改组件开放的文字和样式，并填充它留出的插槽。' },
							{ icon: 'sticky-note', title: '元素上的备注', text: '选中元素即可在属性中查看它的备注，记下设计图本身画不出来的东西。' },
							{ icon: 'languages', title: '文案、变量和图片', text: '图片放在 assets/，文案放在 locales/ 目录，带模式的变量放在 variables.yaml，所有设计共用。' },
							{ icon: 'git-branch', title: '一个文件夹一个标签页', text: '每个项目在自己的标签页中打开，各有各的对话；在 Git 仓库里，每个文件都会显示自上次提交以来改动的行数。' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'assistant',
					eyebrow: '助手',
					title: '右边说，中间画',
					text: '助手先问清需要什么，再按 Scenra 技能教的方式写文件夹里的文件。每个文件边写边重画。',
					component: './products/scenra/components/PhoneShot.tsx',
					items: paint(
						[
							{ icon: 'eye', title: '你看到的，它也知道', text: 'Scenra 告诉智能体打开的是哪个文件、你选中了什么，所以“把这个放大”说的就是你选中的元素。' },
							{ icon: 'sticky-note', title: '备注始终准确', text: '助手会读取设计里的备注，并在修改界面时同步保持它们准确。' },
							{ icon: 'code', title: '它会读你的代码', text: '对话在打开的文件夹中进行，智能体可以读取项目，把代码真实的运作方式画成流程。' },
							{ icon: 'undo', title: '一步撤销', text: '发送消息时保存你的修改；助手的每一轮无论改了多少文件，都作为一步撤销。' },
							{ icon: 'history', title: '对话不会丢', text: '每个文件夹保存自己的对话，再次打开时自动恢复。新对话沿用上次选择的智能体、模型和推理档位。' },
							{ icon: 'bot', title: '智能体由你挑', text: '设置中列出 Scenra 找到的智能体，可以开关它们和它们的模型；还可以用一个你选的小模型为新对话起标题。' },
						],
						assistantColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'flows',
					eyebrow: '流程',
					title: '流程自成一张图',
					text: '界面上发生的事留在它的设计里；界面之间的工作流，例如结账或注册，是 flows/ 中的流程图，集中在一处。',
					component: './products/scenra/components/FlowShot.tsx',
					items: paint(
						[
							{ icon: 'workflow', title: '步骤', text: '开始、步骤和结束，每个都可以带备注。' },
							{ icon: 'split', title: '决策', text: '分支以所做的选择标注。' },
							{ icon: 'grid', title: '布局', text: '自动排布，自上而下或从左到右。' },
						],
						flowColors,
					),
				},
				{
					type: 'tabs',
					id: 'format',
					eyebrow: '文件格式',
					title: '能读、能 diff、能提交的纯文本',
					text: '没有数据库，也没有厂商锁定。.scenra 文件就是几行可读的文字，智能体改得好，pull request 也审得清。',
					tabs: [
						{
							label: '设计',
							title: 'mobile-now-playing.scenra',
							text: '放在文件夹顶层的界面：由类控制外观的元素、可以演示的点击，以及记下画不出来的东西的备注。',
							items: paint([{ icon: 'smartphone', title: '设计', text: '窗口和界面放在文件夹顶层。' }], [formatColors[0]]),
							code: { lang: 'text', code: design },
						},
						{
							label: '组件',
							title: 'components/mini-player.scenra',
							text: '界面之间共享的部件。它给可修改的元素命名，并声明自己的变体，例如 paused。',
							items: paint([{ icon: 'component', title: '组件', text: '在 components/ 中画一次，所有界面都能用。' }], [formatColors[1]]),
							code: { lang: 'text', code: component },
						},
						{
							label: '流程',
							title: 'flows/mobile-feed-to-player.scenra',
							text: '由节点和连线组成的工作流。布局交给 Scenra，文件里只写发生了什么。',
							items: paint([{ icon: 'workflow', title: '流程', text: '列在侧边栏最上方，与界面分开。' }], [formatColors[2]]),
							code: { lang: 'text', code: flow },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'folder',
					eyebrow: '项目',
					title: '一个文件夹，每种文件各有其位',
					text: '项目是扁平的，只凭文件名就能引用它，在文件夹之间移动也不会断开任何链接。',
					columns: 3,
					items: paint(
						[
							{ icon: 'app-window', title: '设计', text: '窗口和界面放在文件夹顶层，在侧边栏里按 Phone/Discover 这样的名字分组。' },
							{ icon: 'layers', title: 'components/ · views/', text: '界面共享的部分；子视图填充窗口的出口，在窗口里演示。' },
							{ icon: 'image', title: 'flows/ · assets/', text: '流程图列在侧边栏最上方；图片按路径引用，例如 assets/latte.jpg。' },
						],
						folderColors,
					),
				},
				{
					type: 'split',
					id: 'command-line',
					eyebrow: '命令行与 3D',
					title: '在终端里驱动 Scenra',
					text: 'scenra 命令从终端、脚本或编程智能体驱动正在运行的应用，没运行时会先启动它；改动立即显示在窗口里。',
					items: paint(
						[
							{ icon: 'terminal', title: '加入 PATH', text: 'Windows 和 Linux 安装程序会把 scenra 放进 PATH；macOS 上在 Scenra 菜单中选择“安装命令行工具…”来链接它。' },
							{ icon: 'cube', title: '用 Kiln 显示 3D 模型', text: '设计直接从 assets/ 中的源文件显示 3D 模型，并可在画布上转动。' },
							{ icon: 'sparkles', title: '助手也能用 Kiln', text: '助手运行应用内置的 kiln 命令行，导入、绑定骨骼、制作动画、导出模型，或渲染转台图和精灵图。' },
						],
						cliColors,
					),
					code: { lang: 'sh', code: cli },
				},
				{
					type: 'split',
					id: 'library',
					eyebrow: '开发者',
					title: '把 Scenra 的编辑器放进你的应用',
					text: 'scenraview 为其他 NSGo 应用提供同样的编辑器和助手：自己排布侧边栏、画布和对话，或者直接用整个窗口。',
					items: paint(
						[
							{ icon: 'bot', title: '通过 Agio 运行智能体', text: '助手运行 Agio 后端的智能体，由 Scenra 附带的技能教会它这种格式。' },
							{ icon: 'eye', title: '只读视图', text: 'Still、Showcase、Cover、Preview 和 Thumbnail 在应用自己的画布上绘制文件、组件和项目。' },
							{ icon: 'file-code', title: '不依赖 NSGo 的格式库', text: 'flowfile 读写 .scenra 文件，Check 不打开编辑器就能报告文件夹中的问题。' },
						],
						libraryColors,
					),
					code: { lang: 'go', code: embed },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'download',
					eyebrow: '获取 Scenra',
					title: '下载 Scenra',
					text: '在 GitHub 下载安装包：macOS 支持 Apple 芯片，Windows 支持 x64 和 ARM64，Linux 支持 x64。Scenra 每天检查更新并自行安装。',
					items: paint(
						[
							{ icon: 'download', title: '从发布页下载', text: 'macOS 用磁盘映像，Windows 用安装程序，Linux 有 AppImage、Debian 和 Arch 安装包。' },
							{ icon: 'terminal', title: '在终端中安装', text: '发布附带的脚本可在 macOS、Linux 和 Windows 上安装应用。' },
							{ icon: 'shield-check', title: '匿名统计', text: '正式版本以随机安装 ID 统计使用情况，从不包含设计、消息或路径；可在设置 › 统计中关闭。' },
						],
						getColors,
					),
					code: { lang: 'sh', code: install },
				},
				{
					type: 'end',
					logo: './products/scenra/assets/logo.png',
					title: '把下一个应用的设计说出来',
					text: '下载 Scenra，打开一个文件夹，说出你脑海里的应用。',
					actions: [
						{ label: '下载 Scenra', href: download },
						{ label: '文档', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
