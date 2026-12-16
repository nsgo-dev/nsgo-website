// Hando's product of the site, at /hando/: the LocalSend-compatible file
// sharing app, with the docs of nsgo-dev/nsgo-hando's docs/public/. Moved from
// that repository's website/. Every fact comes from the project's README,
// ARCHITECTURE, locales and release; keep both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-hando';
const download = `${repo}/releases/latest`;

/** The release's install scripts. */
const install = `# macOS and Linux
curl -fsSL ${repo}/releases/latest/download/install.sh | sh

# Windows (PowerShell)
irm ${repo}/releases/latest/download/install.ps1 | iex`;

// Each highlight's icon in a color of its own.
const whyColors = ['#16a34a', '#0d9488', '#0284c7'];
const stepColors = ['#16a34a', '#0d9488', '#0284c7'];
const featureColors = ['#16a34a', '#d97706', '#e11d48', '#0d9488', '#7c3aed', '#0284c7'];
const specColors = ['#0d9488', '#16a34a', '#0284c7', '#d97706'];
const privacyColors = ['#16a34a', '#0d9488', '#0284c7'];
const getColors = ['#16a34a', '#0284c7', '#7c3aed'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'hando',
	name: 'Hando',
	group: 'apps',
	tags: ['apps'],
	tagline: { en: 'Private file sharing on your local network', zh: '局域网里的私密文件互传' },
	title: { en: 'Hando: private file sharing on your local network', zh: 'Hando：局域网里的私密文件互传' },
	description: {
		en: 'Send files, folders and messages between Mac, Windows, Linux, iOS and Android over your local network, without a server or an account. Free, open source and compatible with LocalSend.',
		zh: '在 Mac、Windows、Linux、iOS 和 Android 之间通过局域网发送文件、文件夹和消息，不需要服务器，也不需要账号。免费开源，兼容 LocalSend。',
	},
	logo: './products/hando/assets/logo.png',
	theme: {
		palette: {
			dark: '#3ecf8e',
			light: '#0f7a55',
			gradientDark: 'linear-gradient(125deg, #b6f0d4 0%, #3ecf8e 50%, #2bb3c0 100%)',
			gradientLight: 'linear-gradient(125deg, #16a36a 0%, #0f7a55 55%, #0e7490 100%)',
			ctaDark: '#16a36a',
			ctaLight: '#0f7a55',
		},
		hero: 'split',
		backdrop: 'beam',
		surface: 'bento',
	},
	public: './products/hando/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: { copyright: '© 2026 ONEO' },
	home: {
		headline: { en: ['Send files.', 'Keep them close.'], zh: ['传文件，', '就在身边'] },
		lead: {
			en: 'Hando hands files, folders and messages straight from one device to another over your Wi-Fi. Mac to PC, iPhone to Android. No cloud, no account, no upload.',
			zh: 'Hando 让文件、文件夹和消息在同一个 Wi-Fi 下直接从一台设备传到另一台。Mac 到 PC，iPhone 到 Android。没有云端，没有账号，也不上传。',
		},
		actions: [
			{ label: { en: 'Download Hando', zh: '下载 Hando' }, href: download },
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/', variant: 'secondary' },
		],
		chips: {
			en: ['macOS', 'Windows', 'Linux', 'iOS', 'Android'],
			zh: ['macOS', 'Windows', 'Linux', 'iOS', 'Android'],
		},
		visual: './products/hando/components/HeroShots.tsx',
		sections: {
			en: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: 'Why Hando',
					title: 'The shortest path is the room you’re in',
					columns: 3,
					items: paint(
						[
							{ icon: 'wifi', title: 'On your network', text: 'Direct device-to-device transfers. Nothing is uploaded, and no server sits in the middle.' },
							{ icon: 'shield-check', title: 'Encrypted by default', text: 'HTTPS with mutual TLS, pinned to the peer’s fingerprint. Plain HTTP stays for older setups.' },
							{ icon: 'link', title: 'Speaks LocalSend', text: 'The official LocalSend apps use the same protocol, so the other device doesn’t need Hando.' },
						],
						whyColors,
					),
				},
				{
					type: 'features',
					variant: 'grid',
					id: 'how',
					eyebrow: 'How it works',
					title: 'Three steps, one Wi-Fi',
					text: 'No pairing codes, no accounts, no setup. Open Hando on both devices and it finds the rest.',
					columns: 3,
					items: paint(
						[
							{ icon: 'radar', title: 'Find each other', text: 'Both devices announce themselves on the local network. Nearby devices appear in a moment, and favorites stay in the list even while offline.' },
							{ icon: 'folder-up', title: 'Pick what to send', text: 'Choose files or a whole folder, or write a short message, then pick the device beside you. On desktops, drop files on it.' },
							{ icon: 'circle-check', title: 'They accept. It’s done.', text: 'They review the request and accept. Progress shows for every file, and checksums are verified as the files land.' },
						],
						stepColors,
					),
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'Features',
					title: 'A small app that thinks of everything',
					text: 'The details that make a transfer feel effortless, on the desk and in your hand.',
					items: paint(
						[
							{ icon: 'files', title: 'Everything you’d carry', text: 'Files, whole folders or a quick message. Send several, watch each one, and cancel a transfer you change your mind about.' },
							{ icon: 'star', title: 'The devices you keep close', text: 'Star a device to keep it in reach while it’s offline. Quick Save accepts its transfers without a prompt — for the phone on your desk, not the café downstairs.' },
							{ icon: 'key-round', title: 'A PIN for everyone else', text: 'Set a receive PIN so only the people you tell can send to you.' },
							{ icon: 'fingerprint', title: 'Checksums, not hope', text: 'When the sender offers a SHA-256, Hando verifies it before a received file gets its final name.' },
							{ icon: 'history', title: 'A history you can reopen', text: 'Every finished transfer stays in the app, ready to open its folder.' },
							{ icon: 'app-window', title: 'Native at a glance', text: 'A sidebar on desktops, a tab bar on phones, light and dark, English and Simplified Chinese.' },
						],
						featureColors,
					),
				},
				{
					type: 'tabs',
					id: 'screens',
					eyebrow: 'Screens',
					title: 'At home on every screen',
					text: 'The same app, shaped for the device in your hand.',
					tabs: [
						{
							label: 'macOS',
							title: 'A sidebar for the desk',
							text: 'Favorites, nearby devices and transfers in one window, with the address it receives on and its fingerprint at the top.',
							component: './products/hando/components/MacShot.tsx',
						},
						{
							label: 'iPhone',
							title: 'A tab bar for the thumb',
							text: 'Nearby devices, transfers and settings, one tap apart.',
							component: './products/hando/components/IphoneShot.tsx',
						},
						{
							label: 'Android',
							title: 'The same layout on Android',
							text: 'Nearby devices, transfers and settings, in light or dark.',
							component: './products/hando/components/AndroidShot.tsx',
						},
					],
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'localsend',
					eyebrow: 'Compatibility',
					title: 'It already speaks LocalSend',
					text: 'Hando implements LocalSend protocol v2.2, so it sends to and receives from the official apps. It has been checked by hand against LocalSend CLI 1.18.2, both ways. Hando is not affiliated with the LocalSend project.',
					items: paint(
						[
							{ icon: 'radar', title: 'Discovery', text: 'IPv4 multicast on 224.0.0.167:53317, with a scan of the local network as a fallback.' },
							{ icon: 'lock', title: 'Transport', text: 'HTTPS with mutual TLS by default; plain HTTP for older setups.' },
							{ icon: 'fingerprint', title: 'Integrity', text: 'SHA-256 checksums verified before a received file is saved.' },
							{ icon: 'folders', title: 'Transfers', text: 'Several files, folder structure, text messages and receive PINs.' },
						],
						specColors,
					),
					component: './products/hando/components/Protocol.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'privacy',
					eyebrow: 'Privacy',
					title: 'No cloud, no account, no detour',
					text: 'Hando creates no account and connects to no Hando service. Anonymous usage statistics, never files or devices, can be turned off in Settings.',
					columns: 3,
					items: paint(
						[
							{ icon: 'arrow-left-right', title: 'Device to device', text: 'Files travel directly between the two devices.' },
							{ icon: 'shield-check', title: 'Pinned per transfer', text: 'Mutual TLS, pinned to the peer’s certificate for every transfer.' },
							{ icon: 'folder-check', title: 'Where you chose', text: 'Received files stay in the folder you choose.' },
						],
						privacyColors,
					),
				},
				{
					type: 'split',
					id: 'download',
					eyebrow: 'Download',
					title: 'Take it with you',
					text: 'Free and open source under the MIT license. Get the package for your platform from the latest release; installed copies update from the releases.',
					items: paint(
						[
							{ icon: 'monitor', title: 'Desktops', text: 'A disk image for macOS, an installer for Windows, and Debian, Arch and AppImage packages for Linux, on arm64 and x64.' },
							{ icon: 'smartphone', title: 'Phones', text: 'An .apk for Android, and an .ipa for iOS, unsigned unless a signing profile is configured.' },
							{ icon: 'terminal', title: 'From a terminal', text: 'The release’s scripts install Hando on macOS, Linux and Windows.' },
						],
						getColors,
					),
					code: { lang: 'sh', code: install },
				},
				{
					type: 'end',
					logo: './products/hando/assets/logo.png',
					title: 'Send it to the device beside you.',
					text: 'Download Hando for your desktop and your phone, or open it next to the LocalSend app you already have.',
					actions: [
						{ label: 'Download Hando', href: download },
						{ label: 'Get started', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: '为什么选择 Hando',
					title: '最短的路，就在你所在的房间',
					columns: 3,
					items: paint(
						[
							{ icon: 'wifi', title: '只在局域网', text: '设备之间直接传输。没有上传，也没有服务器挡在中间。' },
							{ icon: 'shield-check', title: '默认加密', text: 'HTTPS 双向 TLS，并固定对端的证书指纹。兼容旧设备时可改用普通 HTTP。' },
							{ icon: 'link', title: '会说 LocalSend', text: '官方 LocalSend 应用使用同一协议，不必两台设备都装 Hando。' },
						],
						whyColors,
					),
				},
				{
					type: 'features',
					variant: 'grid',
					id: 'how',
					eyebrow: '工作原理',
					title: '三步，一个 Wi-Fi',
					text: '没有配对码，没有账号，也不用设置。在两台设备上打开 Hando，剩下的交给它。',
					columns: 3,
					items: paint(
						[
							{ icon: 'radar', title: '互相发现', text: '两台设备在局域网中广播自己，附近的设备很快出现。收藏的设备即使离线，也会留在列表里。' },
							{ icon: 'folder-up', title: '选择要传的内容', text: '选择文件或整个文件夹，也可以写一条短消息，然后选中身边的设备。在桌面端，直接把文件拖到设备上。' },
							{ icon: 'circle-check', title: '对方接收，完成', text: '对方确认请求后开始传输。每个文件都显示进度，文件保存前还会校验哈希。' },
						],
						stepColors,
					),
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: '功能',
					title: '小巧，但什么都想到了',
					text: '让一次传输变得轻松的细节，无论在手边还是桌面上。',
					items: paint(
						[
							{ icon: 'files', title: '想传的，一次带走', text: '文件、整个文件夹或一条消息。可以一次发多个，逐个查看进度，改变主意时可以取消。' },
							{ icon: 'star', title: '把常用设备留在身边', text: '给设备加星，离线时也能看到。开启快速保存后，收藏设备发来的内容无需确认——适合桌上那台手机，而不是楼下的咖啡店。' },
							{ icon: 'key-round', title: '其余的人，需要 PIN', text: '设置接收 PIN 后，只有知道 PIN 的人才能发给你。' },
							{ icon: 'fingerprint', title: '校验，而不是祈祷', text: '发送方提供 SHA-256 时，Hando 会在文件写入最终名称前完成校验。' },
							{ icon: 'history', title: '记录都在，随时再打开', text: '完成的传输会留在应用里，随时打开所在文件夹。' },
							{ icon: 'app-window', title: '一眼就是原生应用', text: '桌面使用侧边栏，手机使用标签栏；浅色、深色、英文和简体中文都已备好。' },
						],
						featureColors,
					),
				},
				{
					type: 'tabs',
					id: 'screens',
					eyebrow: '界面',
					title: '每一块屏幕，都恰到好处',
					text: '同一个应用，随手里的设备变换形态。',
					tabs: [
						{
							label: 'macOS',
							title: '桌面上是侧边栏',
							text: '收藏、附近设备和传输都在一个窗口里，顶部显示本机的接收地址和指纹。',
							component: './products/hando/components/MacShot.tsx',
						},
						{
							label: 'iPhone',
							title: '手机上是标签栏',
							text: '附近设备、传输和设置，拇指一点就能切换。',
							component: './products/hando/components/IphoneShot.tsx',
						},
						{
							label: 'Android',
							title: 'Android 上也是同样的布局',
							text: '附近设备、传输和设置，浅色或深色。',
							component: './products/hando/components/AndroidShot.tsx',
						},
					],
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'localsend',
					eyebrow: '兼容性',
					title: '它本来就会说 LocalSend',
					text: 'Hando 实现 LocalSend v2.2 协议，可以和官方应用互相收发，已与 LocalSend CLI 1.18.2 双向手动测试。Hando 与 LocalSend 项目没有隶属关系。',
					items: paint(
						[
							{ icon: 'radar', title: '发现', text: 'IPv4 组播 224.0.0.167:53317；没有回应时扫描本地网段。' },
							{ icon: 'lock', title: '传输', text: '默认使用 HTTPS 双向 TLS；兼容旧设备时可使用普通 HTTP。' },
							{ icon: 'fingerprint', title: '校验', text: '接收文件保存前验证 SHA-256 校验和。' },
							{ icon: 'folders', title: '内容', text: '多个文件、文件夹结构、文字消息和接收 PIN。' },
						],
						specColors,
					),
					component: './products/hando/components/Protocol.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'privacy',
					eyebrow: '隐私',
					title: '没有云，没有账号，没有绕路',
					text: 'Hando 不创建账号，也不连接任何 Hando 服务。匿名使用统计从不包含文件或设备，可在设置中关闭。',
					columns: 3,
					items: paint(
						[
							{ icon: 'arrow-left-right', title: '设备直达设备', text: '文件直接在两台设备之间传输。' },
							{ icon: 'shield-check', title: '每次传输都固定证书', text: '双向 TLS，每次传输都固定对端证书。' },
							{ icon: 'folder-check', title: '存在你选的地方', text: '收到的文件只保存在你选择的文件夹。' },
						],
						privacyColors,
					),
				},
				{
					type: 'split',
					id: 'download',
					eyebrow: '下载',
					title: '带上它',
					text: 'MIT 许可证，免费开源。从最新版本中选择适合你平台的安装包；已安装的 Hando 会从发布页更新。',
					items: paint(
						[
							{ icon: 'monitor', title: '桌面', text: 'macOS 用磁盘映像，Windows 用安装程序，Linux 有 Debian、Arch 和 AppImage 安装包，支持 arm64 与 x64。' },
							{ icon: 'smartphone', title: '手机', text: 'Android 用 .apk；iOS 用 .ipa，未配置签名描述文件时为未签名包。' },
							{ icon: 'terminal', title: '在终端中安装', text: '发布附带的脚本可在 macOS、Linux 和 Windows 上安装 Hando。' },
						],
						getColors,
					),
					code: { lang: 'sh', code: install },
				},
				{
					type: 'end',
					logo: './products/hando/assets/logo.png',
					title: '发给身边那台设备',
					text: '在电脑和手机上下载 Hando，或者和你已经在用的 LocalSend 一起打开。',
					actions: [
						{ label: '下载 Hando', href: download },
						{ label: '开始使用', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
