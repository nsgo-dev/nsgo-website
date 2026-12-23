// NSGo Remote's product of the site, at /remote/: the low-latency remote
// desktop app and Go library over your own VPN or tunnel, with the docs of
// nsgo-dev/nsgo-remote's docs/public/. Every fact comes from that repository's
// README, ARCHITECTURE, requirements and performance measurements; keep both
// languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-remote';

/** Building the desktop and iOS apps from source, as the README shows. */
const buildCode = {
	en: `git clone ${repo}
cd nsgo-remote/app

go tool nsgo build              # macOS, Windows and Linux packages in app/dist/releases
go tool nsgo build -target ios  # an iPhone and iPad package`,
	zh: `git clone ${repo}
cd nsgo-remote/app

go tool nsgo build              # macOS、Windows 和 Linux 安装包，在 app/dist/releases 里
go tool nsgo build -target ios  # iPhone 和 iPad 安装包`,
};

// Each highlight's icon in a color of its own.
const whyColors = ['#ea580c', '#0284c7', '#16a34a'];
const featureColors = ['#ea580c', '#7c3aed', '#0284c7', '#16a34a', '#d97706', '#e11d48'];
const latencyColors = ['#ea580c', '#d97706', '#0284c7'];
const platformColors = ['#ea580c', '#0284c7', '#16a34a', '#7c3aed'];
const buildColors = ['#ea580c', '#0284c7', '#7c3aed'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'remote',
	name: 'NSGo Remote',
	group: 'libraries',
	tags: ['libraries', 'apps'],
	tagline: {
		en: 'Low-latency remote desktop over your own VPN or tunnel',
		zh: '运行在你自己的 VPN 或隧道上的低延迟远程桌面',
	},
	title: {
		en: 'NSGo Remote: low-latency remote desktop over your own tunnel',
		zh: 'NSGo Remote：跑在你自己的 VPN 或隧道上的低延迟远程桌面',
	},
	description: {
		en: 'A low-latency remote desktop for people who already reach their machines through a VPN or tunnel: hardware H.264, HEVC and AV1, display matching, sound, clipboard and files, with no accounts or relays — as an app and a Go library built on NSGo.',
		zh: '专为已经通过 VPN 或隧道访问自己机器的人打造的低延迟远程桌面：硬件 H.264、HEVC 和 AV1、显示器自适应、声音、剪贴板与文件传输，没有账号和中继——既是应用，也是基于 NSGo 的 Go 库。',
	},
	logo: './products/remote/assets/logo.png',
	theme: {
		palette: {
			dark: '#ff7a2f',
			light: '#c84b0a',
			gradientDark: 'linear-gradient(125deg, #ffd1a6 0%, #ff7a2f 50%, #fb7185 100%)',
			gradientLight: 'linear-gradient(125deg, #ea580c 0%, #c84b0a 56%, #be123c 100%)',
			ctaDark: '#ea580c',
			ctaLight: '#c84b0a',
		},
		hero: 'center',
		backdrop: 'glow',
		surface: 'hud',
	},
	public: './products/remote/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: {
		copyright: '© 2026 ONEO',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: {
			en: ['Your desktop,', 'at wire speed.'],
			zh: ['你的桌面，', '直达眼前。'],
		},
		lead: {
			en: 'A low-latency remote desktop for people who already reach their machines through a VPN or tunnel. Share macOS, Windows and Linux desktops and connect from them or iOS — with no accounts, no discovery and no relays.',
			zh: '专为已经通过 VPN 或隧道访问自己机器的人打造的低延迟远程桌面。共享 macOS、Windows 和 Linux 桌面，并从桌面端或 iOS 连接——没有账号、没有设备发现，也没有中继服务器。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/' },
			{ label: { en: 'GitHub', zh: 'GitHub' }, href: repo, variant: 'secondary', icon: 'github' },
		],
		chips: {
			en: ['macOS', 'Windows', 'Linux', 'iOS & iPadOS', 'Apache-2.0'],
			zh: ['macOS', 'Windows', 'Linux', 'iOS 与 iPadOS', 'Apache-2.0'],
		},
		visual: './products/remote/components/RemoteSession.tsx',
		sections: {
			en: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: 'Why NSGo Remote',
					title: 'The channel is already yours',
					columns: 3,
					items: paint(
						[
							{
								icon: 'shield-check',
								title: 'No accounts or relays',
								text: 'Skip cloud sign-ins and relay servers. Connect straight by IP address and port over Tailscale, WireGuard, SSH port forwarding or frp.',
							},
							{
								icon: 'maximize',
								title: 'Display follows your window',
								text: 'The server’s display matches your window with the closest mode or a virtual display, and restores its original mode when you leave.',
							},
							{
								icon: 'gauge',
								title: 'Built for low latency',
								text: 'Hardware H.264, HEVC and AV1, frame-bounded queues and GPU rendering — measured at 11.8 ms median capture-to-decode over LAN.',
							},
						],
						whyColors,
					),
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'The app',
					title: 'Everything a daily remote desktop needs',
					text: 'One native app connects to your machines and shares this desktop from the tray, keeping out of your way.',
					items: paint(
						[
							{
								icon: 'monitor',
								title: 'Exact-fit & multi-display',
								text: 'Watch one display or every display side by side. macOS and Hyprland add virtual displays matching your window’s exact pixels without bars.',
							},
							{
								icon: 'cpu',
								title: 'Hardware H.264, HEVC & AV1',
								text: 'Negotiates the best codec both ends accelerate in hardware, and adjusts bit rate and frame rate automatically as the link changes.',
							},
							{
								icon: 'volume',
								title: 'Synced desktop sound',
								text: 'Plays the server’s sound on the client, delaying audio to match the picture and correcting clock drift smoothly without skips.',
							},
							{
								icon: 'files',
								title: 'Clipboard & files both ways',
								text: 'Sync text, images and files in either direction or one-way. Drop files of any size onto a session window, or send files back from the tray.',
							},
							{
								icon: 'eye',
								title: 'Shared viewing & read-only',
								text: 'One client controls while others watch. Either the server or any saved connection can enforce read-only mode with zero input or writes.',
							},
							{
								icon: 'lock',
								title: 'Tray & locked screens',
								text: 'Closing the window keeps the server running in the tray and starts it at sign-in. Unlock macOS screens or send Ctrl+Alt+Del on Windows.',
							},
						],
						featureColors,
					),
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'latency',
					eyebrow: 'Low latency',
					title: 'Drop frames, never delay a click',
					text: 'NSGo Remote carries input, sound, video and files over one reliable byte stream, prioritizing responsiveness over buffering.',
					items: paint(
						[
							{
								icon: 'activity',
								title: 'Frame-bounded queues',
								text: 'Capture keeps only the newest frame, the encoder takes one at a time, and one waiting picture is replaced as soon as a newer one arrives.',
							},
							{
								icon: 'keyboard',
								title: 'Local cursor & physical keys',
								text: 'Keys travel as USB HID usages regardless of layout, and the client renders the cursor locally so pointer movement never waits for video.',
							},
							{
								icon: 'gauge',
								title: 'Measured in milliseconds',
								text: '11.8 ms median capture-to-decode at 1080p via VideoToolbox, and 59.8 fps 4K GPU drawing at 31% of a core on an M1 Max.',
							},
						],
						latencyColors,
					),
					component: './products/remote/components/StreamLanes.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: 'Platforms',
					title: 'Share desktops, connect from anywhere',
					text: 'The same app shares macOS, Windows and Linux desktops and connects from all three plus iPhone and iPad.',
					columns: 4,
					items: paint(
						[
							{
								icon: 'laptop',
								title: 'macOS',
								text: 'Server & client. VideoToolbox, CoreAudio, CGVirtualDisplay exact-fit sizing and locked Screen Sharing unlock.',
							},
							{
								icon: 'app-window',
								title: 'Windows',
								text: 'Server & client. Hardware Media Foundation, WASAPI, display mode restore and an optional user-mode HID driver.',
							},
							{
								icon: 'terminal',
								title: 'Linux',
								text: 'Server & client. Hyprland/wlroots with headless virtual outputs, GNOME & KDE via the desktop portal, and X11.',
							},
							{
								icon: 'smartphone',
								title: 'iOS & iPadOS',
								text: 'Immersive full-screen client with touch-to-mouse input, hardware decoding and an accessory bar for modifiers and arrows.',
							},
						],
						platformColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: 'Get NSGo Remote',
					title: 'Build from source, or embed in Go',
					text: 'Prebuilt packages are not published yet. Build desktop and iOS packages with Go 1.27.5 or later, and read the documentation to embed host.Host or client.SessionView in your own NSGo app.',
					items: paint(
						[
							{
								icon: 'package',
								title: 'Desktop & iOS builds',
								text: 'go tool nsgo build outputs macOS, Windows and Linux packages under app/dist/releases, and -target ios builds for iPhone and iPad.',
							},
							{
								icon: 'code',
								title: 'Embeddable Go library',
								text: 'Run host.Host and client.SessionView over TCP or any io.ReadWriteCloser; the full API guide lives in the Go library docs.',
							},
							{
								icon: 'layers',
								title: 'Safe defaults',
								text: 'The server starts off and listens only on 127.0.0.1:47100 until you bind it to your VPN address and allow port 47100.',
							},
						],
						buildColors,
					),
					code: { lang: 'sh', code: buildCode.en },
				},
				{
					type: 'end',
					logo: './products/remote/assets/logo.png',
					title: 'Reach your machines without the detours.',
					text: 'Set up NSGo Remote over your VPN or SSH tunnel, or embed its server and client sessions directly into your Go app.',
					actions: [
						{ label: 'Get started', href: 'docs/' },
						{ label: 'Go library', href: 'docs/library/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: '为什么选择 NSGo Remote',
					title: '通道本来就是你的',
					columns: 3,
					items: paint(
						[
							{
								icon: 'shield-check',
								title: '无账号、无中继',
								text: '省去云端登录和中继服务器。通过 Tailscale、WireGuard、SSH 端口转发或 frp，直接按 IP 地址和端口连接。',
							},
							{
								icon: 'maximize',
								title: '显示跟随你的窗口',
								text: '服务端显示器自动切换为最接近的模式或创建虚拟显示器匹配你的窗口，会话结束后恢复原来的模式。',
							},
							{
								icon: 'gauge',
								title: '为低延迟而生',
								text: '硬件 H.264、HEVC 和 AV1、按帧限界的队列与 GPU 绘制——局域网 1080p 采集到解码中位延迟实测 11.8 ms。',
							},
						],
						whyColors,
					),
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: '应用',
					title: '日常远程桌面所需的一切',
					text: '同一个原生应用，既连接你的其他机器，也在托盘里静静共享本机桌面。',
					items: paint(
						[
							{
								icon: 'monitor',
								title: '精确适配与多显示器',
								text: '查看单个显示器，或把所有显示器拼在一起。macOS 与 Hyprland 可按窗口像素创建虚拟显示器，铺满画面不留黑边。',
							},
							{
								icon: 'cpu',
								title: '硬件 H.264、HEVC 与 AV1',
								text: '自动协商两端共同支持的硬件编解码器，并根据链路状况动态调整码率与帧率。',
							},
							{
								icon: 'volume',
								title: '同步播放桌面声音',
								text: '在客户端播放服务端声音，按画面延迟对齐，并通过微调播放速率平滑校正时钟漂移而不跳帧。',
							},
							{
								icon: 'files',
								title: '双向剪贴板与文件传输',
								text: '支持双向或单向同步文字、图片与文件。把任意大小的文件拖进会话窗口即可传到服务端桌面，托盘菜单也可随时回传。',
							},
							{
								icon: 'eye',
								title: '多人观看与只读模式',
								text: '一个客户端控制，其余客户端观看；服务端或单个连接都可以设为只读，屏蔽输入、剪贴板写入与上传。',
							},
							{
								icon: 'lock',
								title: '托盘驻留与锁屏处理',
								text: '关闭窗口后服务端继续在托盘运行并支持登录时启动；支持解锁 macOS 锁屏，或在 Windows 上发送 Ctrl+Alt+Del。',
							},
						],
						featureColors,
					),
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'latency',
					eyebrow: '低延迟',
					title: '宁可丢帧，绝不拖慢一次点击',
					text: 'NSGo Remote 在单条可靠字节流上复用输入、声音、视频与文件，把响应速度放在一切缓冲之前。',
					items: paint(
						[
							{
								icon: 'activity',
								title: '按帧限界的队列',
								text: '采集只保留最新帧，编码器每次只取一帧，等待发送的画面一有新帧到达就直接替换。',
							},
							{
								icon: 'keyboard',
								title: '本地光标与物理键位',
								text: '按键按 USB HID 物理键位传输，不受两端键盘布局影响；光标由客户端本地绘制，移动无需等待视频帧。',
							},
							{
								icon: 'gauge',
								title: '以毫秒衡量的实测表现',
								text: 'M1 Max 上 VideoToolbox 1080p 采集到解码中位延迟 11.8 ms；4K 画面通过 GPU 绘制可达 59.8 fps，仅占单核 31% CPU。',
							},
						],
						latencyColors,
					),
					component: './products/remote/components/StreamLanes.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: '平台',
					title: '共享桌面，随处连接',
					text: '同一个应用可共享 macOS、Windows 与 Linux 桌面，并从这三端以及 iPhone 和 iPad 连接。',
					columns: 4,
					items: paint(
						[
							{
								icon: 'laptop',
								title: 'macOS',
								text: '服务端与客户端。VideoToolbox、CoreAudio、CGVirtualDisplay 精确尺寸适配与锁屏 Screen Sharing 解锁。',
							},
							{
								icon: 'app-window',
								title: 'Windows',
								text: '服务端与客户端。Media Foundation 硬件加速、WASAPI、显示模式恢复，以及可选的用户态 HID 驱动。',
							},
							{
								icon: 'terminal',
								title: 'Linux',
								text: '服务端与客户端。支持 Hyprland/wlroots 无头虚拟输出、GNOME 与 KDE 桌面门户，以及 X11。',
							},
							{
								icon: 'smartphone',
								title: 'iOS 与 iPadOS',
								text: '沉浸式全屏客户端，支持触控映射鼠标、硬件解码，以及带修饰键和方向键的键盘扩展栏。',
							},
						],
						platformColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: '获取 NSGo Remote',
					title: '从源码构建，或作为 Go 库嵌入',
					text: '目前尚未发布预编译安装包。可使用 Go 1.27.5 及以上版本构建桌面与 iOS 安装包，或查阅文档将 host.Host 与 client.SessionView 嵌入你自己的 NSGo 应用。',
					items: paint(
						[
							{
								icon: 'package',
								title: '桌面与 iOS 构建',
								text: 'go tool nsgo build 在 app/dist/releases 生成 macOS、Windows 和 Linux 安装包，-target ios 生成 iPhone 与 iPad 安装包。',
							},
							{
								icon: 'code',
								title: '可嵌入的 Go 库',
								text: '在 TCP 或任意 io.ReadWriteCloser 上运行 host.Host 与 client.SessionView，完整用法见 Go 库文档。',
							},
							{
								icon: 'layers',
								title: '默认即保守',
								text: '服务端默认关闭，且仅监听 127.0.0.1:47100，需要你手动设为 VPN 地址并放行 47100 端口。',
							},
						],
						buildColors,
					),
					code: { lang: 'sh', code: buildCode.zh },
				},
				{
					type: 'end',
					logo: './products/remote/assets/logo.png',
					title: '不绕远路，直达你的机器',
					text: '在你的 VPN 或 SSH 隧道上用起 NSGo Remote，或将它的服务端与客户端会话直接嵌入你的 Go 应用。',
					actions: [
						{ label: '开始使用', href: 'docs/' },
						{ label: 'Go 库文档', href: 'docs/library/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
