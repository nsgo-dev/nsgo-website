// setup-nsgo's product of the site, at /setup-nsgo/: the GitHub Action that
// installs the nsgo CLI, with the docs of nsgo-dev/setup-nsgo's docs/public/.
// Every fact comes from the project's README and action.yml; keep both
// languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/setup-nsgo';
const marketplace = 'https://github.com/marketplace/actions/setup-nsgo';

/** The README's typical app workflow. */
const workflow = `jobs:
  build:
    runs-on: \${{ matrix.os }}
    strategy:
      matrix:
        os: [ubuntu-latest, macos-latest, windows-latest]
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-go@v7
        with:
          go-version-file: go.mod
      - uses: nsgo-dev/setup-nsgo@v1
        with:
          version: go.mod
          fetch: linux, macos, windows
      - run: nsgo check
      - run: nsgo test
      - run: nsgo build`;

/** The README's ways to pick a version. */
const stable = `- uses: nsgo-dev/setup-nsgo@v1
- run: nsgo version`;
const gomod = `- uses: nsgo-dev/setup-nsgo@v1
  with:
    version: go.mod
    working-directory: app`;
const nightly = `- uses: nsgo-dev/setup-nsgo@v1
  with:
    version: nightly`;
const exact = `- uses: nsgo-dev/setup-nsgo@v1
  with:
    version: v0.6.0 # or 0.6, or 0.6.1-nightly.20261210`;
const matrix = `strategy:
  matrix:
    nsgo: [stable, nightly, "0.5"]
steps:
  - uses: nsgo-dev/setup-nsgo@v1
    with:
      version: \${{ matrix.nsgo }}
  - run: nsgo test`;

// Each highlight's icon in a color of its own.
const featureColors = ['#2563eb', '#0d9488', '#7c3aed', '#d97706', '#16a34a'];
const flowColors = ['#2563eb', '#d97706', '#16a34a'];
const cacheColors = ['#0d9488', '#2563eb', '#7c3aed', '#d97706'];
const platformColors = ['#d97706', '#64748b', '#2563eb'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'setup-nsgo',
	name: 'setup-nsgo',
	group: 'tools',
	tags: ['tools'],
	tagline: { en: 'Install the NSGo CLI in GitHub Actions', zh: '在 GitHub Actions 中安装 NSGo CLI' },
	title: { en: 'setup-nsgo: install the NSGo CLI in GitHub Actions', zh: 'setup-nsgo：在 GitHub Actions 中安装 NSGo CLI' },
	description: {
		en: 'A fast, zero-dependency GitHub Action that installs the NSGo CLI on Linux, macOS and Windows, and prefetches the pinned archives nsgo build packages.',
		zh: '一个快速、零依赖的 GitHub Action：在 Linux、macOS 和 Windows 上安装 NSGo CLI，并预先下载 nsgo build 打包所需的固定版本归档。',
	},
	logo: './products/setup-nsgo/assets/logo.svg',
	theme: {
		palette: 'cobalt',
		hero: 'center',
		backdrop: 'grid',
		surface: 'hairline',
	},
	public: './products/setup-nsgo/public',
	favicon: 'favicon.svg',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: { license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` } },
	home: {
		headline: { en: ['nsgo on every runner,', 'in one step.'], zh: ['一个步骤，', '让每个运行器都有 nsgo'] },
		lead: {
			en: 'setup-nsgo is a fast, zero-dependency GitHub Action that installs the NSGo CLI on Linux, macOS and Windows, and prefetches the pinned archives nsgo build packages.',
			zh: 'setup-nsgo 是一个快速、零依赖的 GitHub Action，在 Linux、macOS 和 Windows 上安装 NSGo CLI，并预先下载 nsgo build 打包所需的固定版本归档。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/' },
			{ label: { en: 'Marketplace', zh: 'Marketplace' }, href: marketplace, variant: 'secondary' },
		],
		chips: {
			en: ['Linux', 'macOS', 'Windows', 'x86_64 · arm64', 'Zero dependencies'],
			zh: ['Linux', 'macOS', 'Windows', 'x86_64 · arm64', '零依赖'],
		},
		visual: './products/setup-nsgo/components/WorkflowRun.tsx',
		sections: {
			en: [
				{
					type: 'cards',
					id: 'why',
					columns: 3,
					eyebrow: 'Why setup-nsgo',
					title: 'Nothing to compile, nothing to boot',
					text: 'NSGo builds with Go, so set up Go first; setup-nsgo puts nsgo itself on the path.',
					items: paint(
						[
							{ icon: 'download', title: 'Prebuilt binary', text: 'Downloads the release archive for the runner and checks it against the release’s checksums.txt; nothing is compiled.' },
							{ icon: 'file-code', title: 'Version from go.mod', text: 'version: go.mod installs exactly the nsgo the module pins, so nsgo runs as is instead of delegating to go tool nsgo.' },
							{ icon: 'layers', title: 'Two-tier caching', text: 'The runner’s tool cache first, instant on self-hosted runners and repeated steps, then actions/cache.' },
							{ icon: 'package', title: 'Pinned downloads', text: 'fetch downloads what nsgo fetch -target lists, such as Sparkle, WinSparkle and AppImage runtimes, verified and cached, so nsgo build doesn’t download them every run.' },
							{ icon: 'terminal', title: 'No runtime to boot', text: 'A composite action of plain Bash and Windows PowerShell, with no Node, Docker or package manager step.' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'workflow',
					eyebrow: 'A typical app workflow',
					title: 'Check, test and build on three systems',
					text: 'The version the module pins, and the archives nsgo build packages for every desktop target, before the first nsgo command.',
					items: paint(
						[
							{ icon: 'file-code', title: 'version: go.mod', text: 'A replace of github.com/nsgo-dev/nsgo wins over the require, as nsgo itself reads it.' },
							{ icon: 'package', title: 'fetch: linux, macos, windows', text: 'The pinned archives land in NSGO_DOWNLOADS_DIR, which nsgo build reads instead of downloading.' },
							{ icon: 'circle-check', title: 'Then nsgo, as is', text: 'nsgo check, nsgo test and nsgo build run straight from the PATH.' },
						],
						flowColors,
					),
					code: { lang: 'yaml', code: workflow },
				},
				{
					type: 'tabs',
					id: 'versions',
					eyebrow: 'Versions',
					title: 'Stable, nightly or exactly what you pin',
					text: 'One input picks it: stable by default, nightly, the version go.mod pins, a partial version or an exact release.',
					tabs: [
						{ label: 'Stable', title: 'The latest release', text: 'The default. It costs one HEAD request to releases/latest.', code: { lang: 'yaml', code: stable } },
						{ label: 'go.mod', title: 'The version go.mod pins', text: 'A release with prebuilt archives is downloaded. A pin with none, a pseudo-version, a fork or a directory, is built from the module with Go and cached by its pin.', code: { lang: 'yaml', code: gomod } },
						{ label: 'Nightly', title: 'The newest nightly build of main', text: 'nsgo-dev/setup-nsgo@nightly defaults to the nightly channel too.', code: { lang: 'yaml', code: nightly } },
						{ label: 'Exact or partial', title: 'A release, or the highest under a version', text: 'A partial version picks the highest release under it, prereleases excluded.', code: { lang: 'yaml', code: exact } },
						{ label: 'Matrix', title: 'Test across NSGo versions', text: 'Run the same tests on stable, nightly and an older line.', code: { lang: 'yaml', code: matrix } },
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'caching',
					eyebrow: 'Network and caching',
					title: 'Few requests, two caches, every file checked',
					columns: 2,
					items: paint(
						[
							{ icon: 'gauge', title: 'Few requests', text: 'stable costs one HEAD request; exact versions and go.mod resolve with none. nightly and partial versions list releases with the token.' },
							{ icon: 'hard-drive', title: 'The tool cache first', text: 'nsgo goes under $RUNNER_TOOL_CACHE, so a self-hosted runner reuses it without touching the Actions cache.' },
							{ icon: 'package', title: 'Only what is new', text: 'The fetched archives are keyed by the list nsgo fetch prints; a list that changes restores the previous cache and downloads only what is new.' },
							{ icon: 'shield-check', title: 'Checked before use', text: 'The binary is checked against the release’s checksums.txt, and every fetched file against its pinned SHA-256.' },
						],
						cacheColors,
					),
				},
				{
					type: 'cards',
					id: 'platforms',
					eyebrow: 'Supported platforms',
					title: 'Linux, macOS and Windows, on both architectures',
					text: 'Releases follow semantic versioning: @v1 moves to the latest v1.x.y; pin a full tag or a commit SHA for fully reproducible workflows.',
					columns: 3,
					items: paint(
						[
							{ icon: 'terminal', title: 'Linux', text: 'x86_64 and arm64.' },
							{ icon: 'laptop', title: 'macOS', text: 'arm64 (Apple silicon) and x86_64.' },
							{ icon: 'monitor', title: 'Windows', text: 'x86_64 and arm64.' },
						],
						platformColors,
					),
				},
				{
					type: 'end',
					logo: './products/setup-nsgo/assets/logo.svg',
					title: 'Add nsgo to your workflow.',
					text: 'One step after setup-go, on every runner your app builds on.',
					actions: [
						{ label: 'Get started', href: 'docs/' },
						{ label: 'Marketplace', href: marketplace },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'cards',
					id: 'why',
					columns: 3,
					eyebrow: '为什么用 setup-nsgo',
					title: '无需编译，也无需启动运行时',
					text: 'NSGo 用 Go 构建，所以先安装 Go；setup-nsgo 把 nsgo 本身放进 PATH。',
					items: paint(
						[
							{ icon: 'download', title: '预编译二进制', text: '下载对应运行器的发布归档，并用发布中的 checksums.txt 校验，不编译任何东西。' },
							{ icon: 'file-code', title: '按 go.mod 选择版本', text: 'version: go.mod 安装模块固定的那个 nsgo，nsgo 可以直接运行，不必交给 go tool nsgo。' },
							{ icon: 'layers', title: '两级缓存', text: '先用运行器的工具缓存，自托管运行器和重复步骤即时可用，再用 actions/cache。' },
							{ icon: 'package', title: '固定版本的下载', text: 'fetch 下载 nsgo fetch -target 列出的文件（如 Sparkle、WinSparkle、AppImage 运行时），校验后缓存，nsgo build 不必每次都重新下载。' },
							{ icon: 'terminal', title: '无需启动运行时', text: '由纯 Bash 和 Windows PowerShell 组成的复合 Action，没有 Node、Docker 或包管理器步骤。' },
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'workflow',
					eyebrow: '典型的应用工作流',
					title: '在三个系统上检查、测试和构建',
					text: '在第一条 nsgo 命令之前，装好模块固定的版本，并下载 nsgo build 为每个桌面目标打包所需的归档。',
					items: paint(
						[
							{ icon: 'file-code', title: 'version: go.mod', text: '与 nsgo 自己的读法相同：github.com/nsgo-dev/nsgo 的 replace 优先于 require。' },
							{ icon: 'package', title: 'fetch: linux, macos, windows', text: '固定版本的归档放进 NSGO_DOWNLOADS_DIR，nsgo build 从这里读取而不再下载。' },
							{ icon: 'circle-check', title: '然后直接运行 nsgo', text: 'nsgo check、nsgo test 和 nsgo build 直接从 PATH 运行。' },
						],
						flowColors,
					),
					code: { lang: 'yaml', code: workflow },
				},
				{
					type: 'tabs',
					id: 'versions',
					eyebrow: '版本',
					title: '稳定版、夜间版，或你固定的那个版本',
					text: '一个输入就能选：默认稳定版，也可以是夜间版、go.mod 固定的版本、部分版本或确切发布。',
					tabs: [
						{ label: '稳定版', title: '最新发布', text: '默认值，只需向 releases/latest 发一次 HEAD 请求。', code: { lang: 'yaml', code: stable } },
						{ label: 'go.mod', title: 'go.mod 固定的版本', text: '有预编译归档的发布直接下载；没有的固定版本（伪版本、分叉或目录）用 Go 从模块构建，并按固定版本缓存。', code: { lang: 'yaml', code: gomod } },
						{ label: '夜间版', title: 'main 最新的夜间构建', text: 'nsgo-dev/setup-nsgo@nightly 默认也使用夜间通道。', code: { lang: 'yaml', code: nightly } },
						{ label: '确切或部分版本', title: '一个发布，或某个版本下最高的发布', text: '部分版本会选择其下最高的发布，不含预发布。', code: { lang: 'yaml', code: exact } },
						{ label: '矩阵', title: '在多个 NSGo 版本上测试', text: '在稳定版、夜间版和较旧的版本线上运行同样的测试。', code: { lang: 'yaml', code: matrix } },
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'caching',
					eyebrow: '网络与缓存',
					title: '请求很少，两级缓存，每个文件都校验',
					columns: 2,
					items: paint(
						[
							{ icon: 'gauge', title: '请求很少', text: 'stable 只需一次 HEAD 请求；确切版本和 go.mod 不需要请求。nightly 和部分版本用令牌列出发布。' },
							{ icon: 'hard-drive', title: '先用工具缓存', text: 'nsgo 安装在 $RUNNER_TOOL_CACHE 下，自托管运行器可以直接复用，不碰 Actions 缓存。' },
							{ icon: 'package', title: '只下载新增的', text: '下载的归档以 nsgo fetch 打印的列表为键；列表变化时恢复上一份缓存，只下载新增的部分。' },
							{ icon: 'shield-check', title: '使用前先校验', text: '二进制用发布中的 checksums.txt 校验，每个下载的文件都校验其固定的 SHA-256。' },
						],
						cacheColors,
					),
				},
				{
					type: 'cards',
					id: 'platforms',
					eyebrow: '支持的平台',
					title: 'Linux、macOS 和 Windows，两种架构',
					text: '发布遵循语义化版本：@v1 指向最新的 v1.x.y；要完全可复现，请固定完整标签或提交 SHA。',
					columns: 3,
					items: paint(
						[
							{ icon: 'terminal', title: 'Linux', text: 'x86_64 与 arm64。' },
							{ icon: 'laptop', title: 'macOS', text: 'arm64（Apple 芯片）与 x86_64。' },
							{ icon: 'monitor', title: 'Windows', text: 'x86_64 与 arm64。' },
						],
						platformColors,
					),
				},
				{
					type: 'end',
					logo: './products/setup-nsgo/assets/logo.svg',
					title: '把 nsgo 加进你的工作流',
					text: '在 setup-go 之后加一个步骤，你的应用在哪个运行器上构建，nsgo 就在哪里。',
					actions: [
						{ label: '开始使用', href: 'docs/' },
						{ label: 'Marketplace', href: marketplace },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
