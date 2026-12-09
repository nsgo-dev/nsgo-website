// NSGo TSX's product of the site, at /tsx/: its home page and the docs of
// nsgo-dev/nsgo-tsx's docs/. Every fact comes from the project's README and
// docs; keep both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-tsx';

/** The README's app: a Go package that embeds its TSX and runs its entry. */
const goApp = `//go:embed *.tsx nsgo.yaml
var src embed.FS

var Root = compiler.App(src, "App.tsx")

func main() { nsgo.Run(Root) }`;

/** A signed package's capabilities, as the docs declare them in its nsgo.yaml. */
const capabilities = `plugins:
  github.com/nsgo-dev/nsgo-tsx/cmd/nsgo-tsx:
    limits: default
    capabilities:
      network:
        hosts: [api.example.com]
      open_url: true
      permissions: [camera]`;

// Each highlight's icon in a color of its own.
const featureColors = ['#3b82f6', '#8b5cf6', '#22a45d', '#f59e0b', '#0ea5e9', '#ec4899'];
const appColors = ['#6366f1', '#14b8a6', '#d97706'];
const packageColors = ['#22a45d', '#8b5cf6', '#0ea5e9'];
const templateColors = ['#3b82f6', '#ec4899', '#f59e0b', '#14b8a6', '#8b5cf6'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'tsx',
	name: 'NSGo TSX',
	tagline: { en: 'NSGo apps in TSX and Tailwind, with no Node', zh: '用 TSX 和 Tailwind 写 NSGo 应用，无需 Node' },
	title: {
		en: 'NSGo TSX: write NSGo apps in TSX, native views, no Node',
		zh: 'NSGo TSX：用 TSX 编写 NSGo 应用，原生视图，无需 Node',
	},
	description: {
		en: 'Write NSGo apps in TSX, styled with Tailwind classes and drawn by each platform’s native views, compiled ahead with no Node. Apps can also verify and run signed TSX packages and OTA updates, sandboxed and held to the capabilities they declare.',
		zh: '用 TSX 编写 NSGo 应用：用 Tailwind 类名设置样式，由各平台的原生视图绘制，提前编译，不需要 Node。应用还能校验并运行签名 TSX 包和 OTA 更新，包在沙盒中运行，只能使用它声明的权限。',
	},
	logo: './products/tsx/assets/logo.png',
	public: './products/tsx/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	// The home page's parts first, then the docs, community and feedback.
	nav: [
		'features',
		{ label: { en: 'Packages', zh: '签名包' }, href: '#packages' },
		{ label: { en: 'Templates', zh: '模板' }, href: '#templates' },
		'docs',
		'community',
		'feedback',
	],
	community: [
		{ label: 'NSGo', note: { en: 'The UI engine TSX apps run on', zh: 'TSX 应用运行的 UI 引擎' }, href: '/', icon: 'nsgo' },
		{ label: { en: 'NSGo Telegram', zh: 'NSGo Telegram 群组' }, note: '@nsgo_dev', href: 'https://t.me/nsgo_dev', icon: 'telegram' },
		{ label: 'Awesome NSGo', note: { en: 'Apps, libraries and resources', zh: '应用、库和资源' }, href: 'https://awesomensgo.dev/', icon: 'star' },
	],
	// The docs are one page, docs/<lang>/tsx.md; NSGo's guides cover the rest.
	docs: { dir: 'docs', entry: 'docs/tsx/' },
	footer: {
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: { en: ['Write NSGo apps', 'in TSX.'], zh: ['用 TSX，', '写 NSGo 应用。'] },
		lead: {
			en: 'Components in TSX, styled with Tailwind classes and drawn by each platform’s native views. The TSX is compiled ahead, so no Node is needed and packages ship no compiler.',
			zh: '用 TSX 写组件，用 Tailwind 类名设置样式，由各平台的原生视图绘制。TSX 提前编译，不需要 Node，发布的包里也不带编译器。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/tsx/' },
			{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
		],
		// The targets NSGo TSX shares with NSGo; NSGo's mini programs take Go apps alone.
		chips: {
			en: ['iOS', 'tvOS', 'watchOS', 'Android', 'HarmonyOS', 'macOS', 'Windows', 'Linux', 'Terminal', 'Web'],
			zh: ['iOS', 'tvOS', 'watchOS', 'Android', '鸿蒙', 'macOS', 'Windows', 'Linux', '终端', 'Web'],
		},
		visual: './products/tsx/components/AppMock.tsx',
		sections: {
			en: [
				{
					type: 'features',
					id: 'features',
					eyebrow: 'NSGo TSX',
					title: 'TSX on native views',
					items: paint(
						[
							{ icon: 'braces', title: 'TSX and Tailwind', text: 'Components and modules in TSX, styled with Tailwind classes; a theme file and the tailwind setting extend Tailwind’s theme.' },
							{ icon: 'smartphone', title: 'Native views', text: 'Each platform draws the app with its own views, on the same targets and Go version as NSGo.' },
							{ icon: 'package', title: 'No Node', text: 'nsgo dev and nsgo build compile the TSX ahead of time, so packages ship no compiler; go run and go test compile it as the app starts.' },
							{ icon: 'rotate-cw', title: 'Reload on save', text: 'nsgo dev reloads a saved TSX file in place, without building Go.' },
							{ icon: 'test-tube', title: 'Checked and tested', text: 'nsgo check type-checks the TSX and nsgo test runs its *.test.tsx files.' },
							{ icon: 'layers', title: 'Go from TSX', text: 'An app’s TSX imports its own Go components, functions and classes.' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'app',
					eyebrow: 'An app',
					title: 'A Go package that embeds its TSX',
					text: 'A TSX app is a Go package that embeds its sources and runs its entry. The nsgo tool builds, runs, checks and tests the TSX through the TSX plugin, a Go tool the app’s module pins as it pins nsgo.',
					items: paint(
						[
							{ icon: 'folder-plus', title: 'From a template', text: 'nsgo init -template github.com/nsgo-dev/nsgo-tsx#tsx writes a starter app with hot reload and tests.' },
							{ icon: 'puzzle', title: 'In an existing app', text: 'Add the plugin with go get -tool and enable it in nsgo.yaml.' },
							{ icon: 'terminal', title: 'One toolchain', text: 'You need Go and, for Apple’s targets, Xcode.' },
						],
						appColors,
					),
					code: { lang: 'go', code: goApp },
				},
				{
					type: 'split',
					id: 'packages',
					eyebrow: 'Signed packages',
					title: 'Run TSX an app downloads',
					text: 'An app can run TSX it downloads, such as its own screens delivered anew or plugins, once it verifies the package. The package runs sandboxed beside the app’s own views and is refused everything it does not declare.',
					items: paint(
						[
							{ icon: 'signature', title: 'Signed with your keys', text: 'A root key, kept offline, certifies release keys; nsgo tsx publish signs a .nsgopkg and nsgo tsx verify checks it.' },
							{ icon: 'shield-check', title: 'Held to its capabilities', text: 'The network hosts, files, permissions and app handlers a package may reach are declared in its nsgo.yaml, within limits.' },
							{ icon: 'cloud-down', title: 'OTA updates', text: 'Releases that change only an app’s TSX ship as signed packages a signed manifest points to, across iOS, Android, desktop and web.' },
						],
						packageColors,
					),
					code: { lang: 'yaml', code: capabilities },
				},
				{
					type: 'cards',
					id: 'templates',
					eyebrow: 'Templates',
					title: 'Start from a template',
					text: 'nsgo init -template github.com/nsgo-dev/nsgo-tsx#<name> creates an app that pins nsgo and the TSX plugin as tools in go.mod.',
					columns: 3,
					items: paint(
						[
							{ icon: 'code', title: '#tsx', text: 'A starter TSX app with hot reload and tests.' },
							{ icon: 'blocks', title: '#mixed', text: 'An app whose TSX imports a Go component, function and class.' },
							{ icon: 'notebook-pen', title: '#notes', text: 'An offline notes app on a navigation stack, stored on device.' },
							{ icon: 'server', title: '#server-todolist', text: 'A TSX to-do app with a gin, GORM and Postgres server; -services=false runs SQLite in-process.' },
							{ icon: 'key-round', title: '#plugin', text: 'A signed TSX plugin package declaring capabilities and limits: default.' },
						],
						templateColors,
					),
				},
				{
					type: 'end',
					logo: 'nsgo',
					title: 'Built on NSGo',
					text: 'NSGo TSX is a Go module beside NSGo. NSGo’s guides cover everything TSX shares with Go apps: layout, styles, building and publishing.',
					actions: [
						{ label: 'NSGo', href: '/' },
						{ label: 'NSGo docs', href: '/docs/' },
					],
				},
			],
			zh: [
				{
					type: 'features',
					id: 'features',
					eyebrow: 'NSGo TSX',
					title: '原生视图上的 TSX',
					items: paint(
						[
							{ icon: 'braces', title: 'TSX 和 Tailwind', text: '用 TSX 写组件和模块，用 Tailwind 类名设置样式；主题文件和 tailwind 设置可以扩展 Tailwind 的主题。' },
							{ icon: 'smartphone', title: '原生视图', text: '各平台用自己的视图绘制应用，目标平台和 Go 版本与 NSGo 相同。' },
							{ icon: 'package', title: '不需要 Node', text: 'nsgo dev 和 nsgo build 提前编译 TSX，发布的包里不带编译器；go run 和 go test 在应用启动时编译。' },
							{ icon: 'rotate-cw', title: '保存即重载', text: 'nsgo dev 在保存 TSX 文件后就地重新加载，不必重新构建 Go。' },
							{ icon: 'test-tube', title: '检查和测试', text: 'nsgo check 对 TSX 做类型检查，nsgo test 运行 *.test.tsx 文件。' },
							{ icon: 'layers', title: '从 TSX 调用 Go', text: '应用的 TSX 可以导入应用自己的 Go 组件、函数和类。' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'app',
					eyebrow: '应用',
					title: '嵌入 TSX 的 Go 包',
					text: 'TSX 应用是一个嵌入自身源码并运行入口的 Go 包。nsgo 工具通过 TSX 插件构建、运行、检查和测试 TSX；插件是一个 Go 工具，应用的模块像钉住 nsgo 一样钉住它。',
					items: paint(
						[
							{ icon: 'folder-plus', title: '从模板开始', text: 'nsgo init -template github.com/nsgo-dev/nsgo-tsx#tsx 创建一个带热重载和测试的基础应用。' },
							{ icon: 'puzzle', title: '加进已有应用', text: '用 go get -tool 添加插件，并在 nsgo.yaml 中启用。' },
							{ icon: 'terminal', title: '一套工具链', text: '需要 Go；Apple 平台还需要 Xcode。' },
						],
						appColors,
					),
					code: { lang: 'go', code: goApp },
				},
				{
					type: 'split',
					id: 'packages',
					eyebrow: '签名包',
					title: '运行应用下载的 TSX',
					text: '应用可以在校验包之后运行它下载的 TSX，比如重新下发的界面或插件。包在沙盒中运行，与应用自己的视图并列，没有声明的一律拒绝。',
					items: paint(
						[
							{ icon: 'signature', title: '用你的密钥签名', text: '离线保存的根密钥为发布密钥签发证书；nsgo tsx publish 签名 .nsgopkg，nsgo tsx verify 校验它。' },
							{ icon: 'shield-check', title: '只能用声明的权限', text: '包能访问的网络主机、文件、系统权限和应用处理函数都在它的 nsgo.yaml 中声明，并受资源限制约束。' },
							{ icon: 'cloud-down', title: 'OTA 更新', text: '只改动 TSX 的版本可以发布为签名包，由签名的清单指向，适用于 iOS、Android、桌面和网页。' },
						],
						packageColors,
					),
					code: { lang: 'yaml', code: capabilities },
				},
				{
					type: 'cards',
					id: 'templates',
					eyebrow: '模板',
					title: '从模板开始',
					text: 'nsgo init -template github.com/nsgo-dev/nsgo-tsx#<名称> 创建的应用会在 go.mod 里把 nsgo 和 TSX 插件钉为工具。',
					columns: 3,
					items: paint(
						[
							{ icon: 'code', title: '#tsx', text: '带热重载和测试的基础 TSX 应用。' },
							{ icon: 'blocks', title: '#mixed', text: 'TSX 导入应用自身 Go 组件、函数和类的混合应用。' },
							{ icon: 'notebook-pen', title: '#notes', text: '基于导航栈的离线笔记应用，笔记保存在设备上。' },
							{ icon: 'server', title: '#server-todolist', text: '自带 gin、GORM 和 Postgres 服务端的 TSX 待办应用；-services=false 在进程内使用 SQLite。' },
							{ icon: 'key-round', title: '#plugin', text: '声明 capabilities 与 limits: default 的签名 TSX 插件包。' },
						],
						templateColors,
					),
				},
				{
					type: 'end',
					logo: 'nsgo',
					title: '基于 NSGo',
					text: 'NSGo TSX 是 NSGo 旁边的一个 Go 模块。TSX 与 Go 应用共通的内容，布局、样式、构建和发布，都在 NSGo 的指南里。',
					actions: [
						{ label: 'NSGo', href: '/' },
						{ label: 'NSGo 文档', href: '/docs/' },
					],
				},
			],
		},
	},
});
