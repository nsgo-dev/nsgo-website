// nsgo-pet's product of the site, at /pet/: the desktop pet and the pet
// engine other NSGo apps embed, with the docs of nsgo-dev/nsgo-pet's
// docs/public/. Moved from that repository's website/; its clips, in public/,
// are copied from its resources/pets/. Every fact comes from the project's
// README, CHANGELOG, docs and pet manifests; keep both languages saying the
// same thing. The home page shows the app; the engine is for developers, in
// the docs.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-pet';
const download = `${repo}/releases/latest`;

/** The README's engine, in a view of the app's own layout. */
const embed = `packs, err := pet.LoadDir(dir)
if len(packs) == 0 {
	return err
}

func Sidebar(cx *core.Scope) core.Node {
	p := pet.New(cx, packs[0], pet.Options{
		Menu:    menu,
		Context: func() pet.Context { return pet.Context{Working: busy.Get()} },
	})
	cx.Post(p.Start)
	return p.View()
}`;

// Each highlight's icon in a color of its own.
const featureColors = ['#3b82f6', '#ec4899', '#f59e0b', '#22a45d', '#8b5cf6', '#0ea5e9'];
const platformColors = ['#3b82f6', '#f59e0b', '#94a3b8'];
const engineColors = ['#3b82f6', '#ec4899', '#22a45d'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'pet',
	name: 'nsgo-pet',
	group: 'apps',
	tags: ['apps', 'libraries'],
	tagline: { en: 'A desktop pet for macOS and Linux', zh: 'macOS 和 Linux 的桌面宠物' },
	title: { en: 'nsgo-pet: a desktop pet for macOS and Linux', zh: 'nsgo-pet：macOS 和 Linux 的桌面宠物' },
	description: {
		en: 'A desktop pet for macOS and Linux built with NSGo: it floats above your windows, greets you, reacts to your clicks and naps at night. Its pet engine is a Go module other NSGo apps embed.',
		zh: '用 NSGo 构建的 macOS 和 Linux 桌面宠物：浮在窗口之上，向你打招呼、回应你的点击，夜里还会打盹。它的宠物引擎是一个 Go 模块，其他 NSGo 应用可以嵌入。',
	},
	logo: './products/pet/assets/logo.png',
	theme: {
		palette: {
			dark: '#7ab4ff',
			light: '#2563eb',
			gradientDark: 'linear-gradient(120deg, #bcd9ff 0%, #7ab4ff 48%, #f49ac1 100%)',
			gradientLight: 'linear-gradient(120deg, #2563eb 0%, #4f6ef7 50%, #db2777 100%)',
			ctaDark: '#3b82f6',
			ctaLight: '#2563eb',
		},
		hero: 'split',
		backdrop: 'glow',
		surface: 'editorial',
	},
	public: './products/pet/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: { copyright: '© 2026 nsgo-dev' },
	home: {
		headline: { en: ['A pet that lives', 'on your desktop.'], zh: ['住在你桌面上的', '小宠物'] },
		lead: {
			en: 'nsgo-pet floats above your windows on macOS and Linux. It greets you, reacts to your clicks, walks along the bottom of the screen and naps at night.',
			zh: 'nsgo-pet 浮在 macOS 和 Linux 的窗口之上。它会向你打招呼、回应你的点击、沿着屏幕底部走动，夜里还会打盹。',
		},
		actions: [
			{ label: { en: 'Download for free', zh: '免费下载' }, href: download },
			{ label: { en: 'Get started', zh: '入门指南' }, href: 'docs/', variant: 'secondary' },
		],
		chips: { en: ['macOS', 'Linux', '11 pets', 'Free and open source'], zh: ['macOS', 'Linux', '11 只宠物', '免费开源'] },
		visual: './products/pet/components/PetBuddy.tsx',
		sections: {
			en: [
				{ type: 'component', component: './products/pet/components/PetGallery.tsx' },
				{
					type: 'features',
					variant: 'grid',
					id: 'app',
					eyebrow: 'The app',
					title: 'Company that stays out of the way',
					items: paint(
						[
							{ icon: 'layers', title: 'Above everything', text: 'Floats in a transparent window above other windows, on every Space and over full-screen apps, and stays off the Dock and the taskbar.' },
							{ icon: 'mouse-pointer-click', title: 'Clicks pass through', text: 'Takes the pointer only on the pet’s body, so clicks elsewhere reach the window below.' },
							{ icon: 'calendar-clock', title: 'Knows what time it is', text: 'Plays events chosen by time of day, season, meals, festivals and whether an editor or a terminal is in front.' },
							{ icon: 'footprints', title: 'Alive under the pointer', text: 'Reacts to clicks, dangles while dragged and walks along the bottom of the screen.' },
							{ icon: 'paw', title: 'Eleven pets', text: 'Switch between them in the settings the tray icon opens; your choice is remembered.' },
							{ icon: 'package-down', title: 'Updates itself', text: 'Installs updates from the repository’s releases, checked daily and from the settings.' },
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: 'Platforms',
					title: 'On macOS and Linux today',
					text: 'Download the disk image for macOS, or the Debian package, Arch package or AppImage for Linux, on arm64 and x64.',
					columns: 3,
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS · runs', text: 'Plays the HEVC clips with alpha.' },
							{ icon: 'monitor', title: 'Linux · runs', text: 'Plays the WebM clips through GStreamer’s bad plugins, which the Debian and Arch packages install. Floats on X11; on Wayland it can neither float nor move itself.' },
							{ icon: 'hourglass', title: 'Windows · not yet released', text: 'Windows x64 runs on main, decoding the WebM clips with libvpx, ahead of the next release.' },
						],
						platformColors,
					),
				},
				{
					type: 'split',
					id: 'engine',
					eyebrow: 'The engine',
					title: 'Put a pet in your NSGo app',
					text: 'The engine behind nsgo-pet is the Go module github.com/nsgo-dev/nsgo-pet/pet: the pack format, the clip rules and the view that plays them. It ships no pets; your app brings its own packs, each under its own license.',
					items: paint(
						[
							{ icon: 'sidebar', title: 'In your layout or its own window', text: 'Show a pet as a view among your own, or in a window of its own that its walks and drags move.' },
							{ icon: 'folder-open', title: 'Packs, not code', text: 'A pack is a folder of clips and the rules that choose them, so a new pet needs no code.' },
							{ icon: 'app-window', title: 'Your app stays in charge', text: 'It owns the windows, menus and lifecycle; the engine opens no tray, stores nothing and never quits the app.' },
						],
						engineColors,
					),
					code: { lang: 'go', code: embed },
				},
				{
					type: 'end',
					logo: './products/pet/assets/logo.png',
					title: 'Let her keep you company.',
					text: 'nsgo-pet is free and open source. Released builds send an anonymous pageview as they start and when you switch pets; the settings turn it off.',
					actions: [
						{ label: 'Download for free', href: download },
						{ label: 'Get started', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{ type: 'component', component: './products/pet/components/PetGallery.tsx' },
				{
					type: 'features',
					variant: 'grid',
					id: 'app',
					eyebrow: '应用',
					title: '陪着你，却不挡着你',
					items: paint(
						[
							{ icon: 'layers', title: '浮在最上层', text: '在透明窗口里浮于其他窗口之上，出现在每个桌面空间和全屏应用上，不占程序坞和任务栏。' },
							{ icon: 'mouse-pointer-click', title: '点击可穿透', text: '只有宠物身体部分接收指针，点在别处会落到下面的窗口。' },
							{ icon: 'calendar-clock', title: '知道现在几点', text: '按时段、季节、饭点、节日，以及前台是不是编辑器或终端来挑选要播放的事件。' },
							{ icon: 'footprints', title: '指针下活灵活现', text: '点击有反应，拖动时悬空晃动，还会沿着屏幕底部走动。' },
							{ icon: 'paw', title: '十一只宠物', text: '在托盘图标打开的设置里切换，并记住你的选择。' },
							{ icon: 'package-down', title: '自动更新', text: '从存储库的发行版安装更新，每天检查一次，也可在设置里检查。' },
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: '平台',
					title: '现已支持 macOS 和 Linux',
					text: 'macOS 下载磁盘映像，Linux 下载 Debian 包、Arch 包或 AppImage，支持 arm64 与 x64。',
					columns: 3,
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS · 可用', text: '播放带透明通道的 HEVC 动画。' },
							{ icon: 'monitor', title: 'Linux · 可用', text: '通过 GStreamer 的 bad 插件播放 WebM 动画，Debian 和 Arch 包会自动安装。在 X11 上可以浮于顶层；在 Wayland 上无法浮于顶层，也无法自己移动。' },
							{ icon: 'hourglass', title: 'Windows · 尚未发布', text: 'main 分支已能在 Windows x64 上运行，用 libvpx 解码 WebM 动画，将随下一个版本发布。' },
						],
						platformColors,
					),
				},
				{
					type: 'split',
					id: 'engine',
					eyebrow: '引擎',
					title: '把宠物放进你的 NSGo 应用',
					text: 'nsgo-pet 背后的引擎是 Go 模块 github.com/nsgo-dev/nsgo-pet/pet：宠物包格式、动画规则和播放它们的视图。它不带任何宠物，由你的应用自带宠物包，各包遵循各自的许可。',
					items: paint(
						[
							{ icon: 'sidebar', title: '放进布局，或放进自己的窗口', text: '把宠物作为视图放在你自己的界面里，或者放进它自己的窗口，走动和拖动都会移动这个窗口。' },
							{ icon: 'folder-open', title: '宠物包，不是代码', text: '宠物包是一个装着动画和挑选规则的文件夹，新增一只宠物不需要写代码。' },
							{ icon: 'app-window', title: '应用说了算', text: '窗口、菜单和生命周期都归你的应用；引擎不开托盘、不存储任何东西，也从不退出应用。' },
						],
						engineColors,
					),
					code: { lang: 'go', code: embed },
				},
				{
					type: 'end',
					logo: './products/pet/assets/logo.png',
					title: '让她陪着你',
					text: 'nsgo-pet 免费开源。发布版会在启动和切换宠物时发送一次匿名访问统计，可在设置中关闭。',
					actions: [
						{ label: '免费下载', href: download },
						{ label: '入门指南', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
