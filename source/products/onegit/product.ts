// Onegit's product of the site, at /onegit/: the worktree-centered Git client,
// with the docs of nsgo-dev/nsgo-onegit's docs/public/. Every fact comes from
// the project's README, ARCHITECTURE, code and tags; keep both languages
// saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-onegit';

/** The README's Development steps. */
const build = `git clone ${repo}.git
cd nsgo-onegit
GOWORK=off go mod download

# Run it, reloading after code changes
GOWORK=off go tool nsgo dev apps/onegit

# Or package installers into apps/onegit/dist/releases
GOWORK=off go tool nsgo build apps/onegit`;

/** Embedding the Git view, as its embedding test does. */
const embed = `import "github.com/nsgo-dev/nsgo-onegit/gitview"

view := gitview.New(gitview.Options{Dispatch: cx.Post})
view.Bind(cx)
cx.Cleanup(view.Close)
view.SetPath(worktree)

// Place the sync bar where you like, such as the title bar.
bar := view.ToolbarCompact(cx, nil)
body := view.Node()`;

// Each highlight's icon in a color of its own.
const whyColors = ['#2f9a88', '#e0704f', '#7c3aed'];
const worktreeColors = ['#2f9a88', '#0284c7', '#e0704f'];
const featureColors = ['#2f9a88', '#0284c7', '#e0704f', '#7c3aed', '#d97706', '#0d9488'];
const toolColors = ['#0d9488', '#e0704f', '#7c3aed', '#0284c7'];
const embedColors = ['#2f9a88', '#0284c7', '#e0704f'];
const buildColors = ['#2f9a88', '#0284c7', '#d97706'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'onegit',
	name: 'Onegit',
	group: 'apps',
	tags: ['apps', 'libraries'],
	tagline: { en: 'A worktree-centered Git client for many repositories', zh: '以 worktree 为中心、汇集多个仓库的 Git 客户端' },
	title: { en: 'Onegit: many Git repositories in one window', zh: 'Onegit：一个窗口里的所有 Git 仓库' },
	description: {
		en: 'Onegit is a worktree-centered native Git client: one sidebar for many repositories, worktrees switched in place without checkout, and full Git workflows from line staging to interactive rebase. Free and open source.',
		zh: 'Onegit 是以 worktree 为中心的原生 Git 客户端：一个侧边栏汇集多个仓库，不用 checkout 就地切换 worktree，从按行暂存到交互式变基的完整 Git 工作流。免费开源。',
	},
	logo: './products/onegit/assets/logo.png',
	theme: {
		palette: {
			dark: '#5ccab5',
			light: '#1f7a6a',
			gradientDark: 'linear-gradient(120deg, #a7eedf 0%, #5ccab5 45%, #f0906f 100%)',
			gradientLight: 'linear-gradient(120deg, #1f8a78 0%, #2a9784 45%, #d65f3c 100%)',
			ctaDark: '#2a9784',
			ctaLight: '#1f7a6a',
		},
		hero: 'center',
		backdrop: 'dots',
		surface: 'hairline',
	},
	public: './products/onegit/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: { copyright: '© 2026 ONEO' },
	home: {
		headline: { en: ['Many repositories.', 'One window.'], zh: ['所有仓库，', '一个窗口'] },
		lead: {
			en: 'Onegit gathers the repositories under a folder into one sidebar, switches worktrees in place without git checkout, and carries the whole Git workflow, from staging a line to an interactive rebase.',
			zh: 'Onegit 把一个文件夹下的仓库汇集到同一个侧边栏，不用 git checkout 就地切换 worktree，从暂存一行到交互式变基，完整的 Git 工作流都在这里。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/' },
			{ label: { en: 'Build from source', zh: '从源码构建' }, href: '#build', variant: 'secondary' },
		],
		chips: {
			en: ['Worktrees', 'Commit graph', 'Git Flow', 'Git LFS', 'Pull Requests'],
			zh: ['Worktree', '提交图谱', 'Git Flow', 'Git LFS', 'Pull Requests'],
		},
		visual: './products/onegit/components/Window.tsx',
		sections: {
			en: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: 'Why Onegit',
					title: 'Built around how you really work',
					columns: 3,
					items: paint(
						[
							{ icon: 'folders', title: 'Every repository, one sidebar', text: 'Scan a parent folder, or add, clone and initialize repositories. Pin and group them, give them icons, see ahead and behind, and jump with Quick Launch (⌘P).' },
							{ icon: 'git-branch', title: 'The worktree is the unit', text: 'Branch and working tree belong to a worktree. Choose one and Onegit shows it, never running git checkout or git switch.' },
							{ icon: 'hand', title: 'Writes only when you ask', text: 'Every Git write runs on your action, except remotes you set to fetch when a worktree opens. No polling, no file watching.' },
						],
						whyColors,
					),
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'worktrees',
					eyebrow: 'Worktrees',
					title: 'Switch worktrees, not branches',
					text: 'The graph marks each branch checked out in a worktree with a folder. Double-click one and the window moves there, while every other worktree stays as you left it.',
					items: paint(
						[
							{ icon: 'folder', title: 'Marked on the graph', text: 'A branch or commit another worktree holds carries its actions: open, lock, remove and copy path.' },
							{ icon: 'git-branch', title: 'Added where branches are', text: 'The Branches heading adds and prunes worktrees.' },
							{ icon: 'terminal', title: 'Open it anywhere', text: 'Open the active worktree in your file manager, terminal or editor, from Ghostty and iTerm to VS Code, Zed and Xcode.' },
						],
						worktreeColors,
					),
					component: './products/onegit/components/WorktreeGraph.tsx',
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'Features',
					title: 'The whole Git workflow, in reach',
					text: 'Everything from a one-line fix to a history rewrite, in dialogs and menus built from the state you are in.',
					items: paint(
						[
							{ icon: 'git-compare', title: 'Changes, line by line', text: 'Tree or flat lists with inline, side-by-side or image swipe diffs. Stage or discard single lines, manage .gitignore and patches, and commit with templates and drafts.' },
							{ icon: 'history', title: 'History that answers', text: 'The commit graph with ref filtering, history search, reflog, file history, blame and compare views, and issue links you can click.' },
							{ icon: 'git-merge', title: 'Conflicts, resolved', text: 'A 3-way resolver, or the external merge tool you set up. Nothing is saved or staged until you confirm.' },
							{ icon: 'git-pull-request', title: 'Rewrite with care', text: 'Interactive rebase, cherry-pick, revert, reset and Git Bisect, with a banner to continue or abort a stopped operation.' },
							{ icon: 'wrench', title: 'A whole toolbox', text: 'Branches, tags, remotes, stashes, submodules, Git Flow, Git LFS, Pull Requests, Repository Statistics and Repository Settings.' },
							{ icon: 'activity', title: 'Every command on record', text: 'The Activity Log streams each write’s output and cancels it mid-run.' },
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'tools',
					eyebrow: 'Integrations',
					title: 'Works with the tools you already use',
					columns: 2,
					items: paint(
						[
							{ icon: 'terminal', title: 'Terminals and editors', text: 'Terminal, iTerm, Ghostty, Warp, kitty, VS Code, Cursor, Zed, Xcode, JetBrains IDEs and more, detected on your machine.' },
							{ icon: 'git-compare', title: 'Diff and merge tools', text: 'Kaleidoscope, Beyond Compare, Araxis Merge, P4Merge, Meld, KDiff3, WinMerge, Sublime Merge, VS Code or your own.' },
							{ icon: 'command', title: 'Custom Commands', text: 'Your own commands, with input prompts and their output in a dialog. Bring the ones you have in Fork.' },
							{ icon: 'git-pull-request', title: 'Pull Requests', text: 'Pull and Merge Requests through the GitHub and GitLab CLIs, with web pages for other hosts.' },
						],
						toolColors,
					),
				},
				{
					type: 'split',
					id: 'embed',
					eyebrow: 'For NSGo apps',
					title: 'Put the Git view in your app',
					text: 'Onegit’s Git view is the public package gitview. An NSGo app needs only a dispatcher and a worktree path to show it.',
					items: paint(
						[
							{ icon: 'app-window', title: 'gitview.New', text: 'Sync bar, refs pane, changes, graph, dialogs and Git operations, in your app’s theme and language.' },
							{ icon: 'server', title: 'Options.Host', text: 'Run every Git command and file access on another machine, over your own protocol.' },
							{ icon: 'bell', title: 'OnWrite', text: 'Hear about each finished write to refresh what surrounds the view.' },
						],
						embedColors,
					),
					code: { lang: 'go', code: embed },
				},
				{
					type: 'split',
					id: 'build',
					eyebrow: 'Get Onegit',
					title: 'Build it from source',
					text: 'Onegit has no installers released yet. Build it on a Mac with Go 1.27.5 or later and Xcode; it needs Git on your PATH to run.',
					items: paint(
						[
							{ icon: 'play', title: 'Run it', text: 'go tool nsgo dev runs Onegit and reloads it after code changes.' },
							{ icon: 'package', title: 'Package it', text: 'go tool nsgo build makes macOS disk images, Windows installers, and Debian, Arch and AppImage packages, for x64 and Arm64.' },
							{ icon: 'scale', title: 'MIT licensed', text: 'Free and open source.' },
						],
						buildColors,
					),
					code: { lang: 'sh', code: build },
				},
				{
					type: 'end',
					logo: './products/onegit/assets/logo.png',
					title: 'Every repository, one window away.',
					text: 'Point Onegit at the folder you keep your code in and start where you left off.',
					actions: [
						{ label: 'Get started', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'cards',
					id: 'why',
					eyebrow: '为什么选 Onegit',
					title: '照着你真实的工作方式来',
					columns: 3,
					items: paint(
						[
							{ icon: 'folders', title: '所有仓库，一个侧边栏', text: '扫描父目录，或直接添加、克隆、初始化仓库。置顶、分组、设置图标，一眼看到领先和落后，用快速启动（⌘P）直达。' },
							{ icon: 'git-branch', title: '以 worktree 为单位', text: '分支和工作区都属于某个 worktree。选中哪个，Onegit 就显示哪个，从不执行 git checkout 或 git switch。' },
							{ icon: 'hand', title: '只在你操作时写入', text: '所有 Git 写入都由你的操作触发，只有设为打开 worktree 时自动获取的远程例外。不轮询，也不监视文件。' },
						],
						whyColors,
					),
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'worktrees',
					eyebrow: 'Worktree',
					title: '切换 worktree，而不是切换分支',
					text: '提交图谱用文件夹标出每个检出在 worktree 里的分支。双击它，窗口就切过去，其他 worktree 保持你离开时的样子。',
					items: paint(
						[
							{ icon: 'folder', title: '在图谱上标出', text: '其他 worktree 占用的分支或提交带有它的操作：打开、锁定、移除和复制路径。' },
							{ icon: 'git-branch', title: '在分支旁添加', text: '在“分支”标题处添加和清理 worktree。' },
							{ icon: 'terminal', title: '在哪儿都能打开', text: '用文件管理器、终端或编辑器打开当前 worktree，从 Ghostty、iTerm 到 VS Code、Zed 和 Xcode。' },
						],
						worktreeColors,
					),
					component: './products/onegit/components/WorktreeGraph.tsx',
				},
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: '功能',
					title: '完整的 Git 工作流，触手可及',
					text: '从一行修复到改写历史，对话框和菜单都按你当前的状态生成。',
					items: paint(
						[
							{ icon: 'git-compare', title: '逐行处理更改', text: '树状或平铺列表，内联、分栏或图片滑块对比。按行暂存或丢弃，管理 .gitignore 和补丁，用模板和草稿提交。' },
							{ icon: 'history', title: '有问必答的历史', text: '提交图谱支持按引用筛选、历史搜索、reflog、文件历史、追溯和对比视图，问题链接可直接点击。' },
							{ icon: 'git-merge', title: '冲突，迎刃而解', text: '三方冲突解决器，或你配置的外部合并工具。确认之前不保存、不暂存。' },
							{ icon: 'git-pull-request', title: '小心地改写', text: '交互式变基、拣选、还原、重置和 Git Bisect，中断的操作会在顶部横幅提供继续或中止。' },
							{ icon: 'wrench', title: '一整套工具箱', text: '分支、标签、远程、贮藏、子模块、Git Flow、Git LFS、Pull Requests、仓库统计和仓库设置。' },
							{ icon: 'activity', title: '每条命令都有记录', text: '活动日志实时显示每次写入的输出，运行中也能取消。' },
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'tools',
					eyebrow: '集成',
					title: '配合你已经在用的工具',
					columns: 2,
					items: paint(
						[
							{ icon: 'terminal', title: '终端和编辑器', text: 'Terminal、iTerm、Ghostty、Warp、kitty、VS Code、Cursor、Zed、Xcode、JetBrains IDE 等，自动检测本机已装的。' },
							{ icon: 'git-compare', title: '差异和合并工具', text: 'Kaleidoscope、Beyond Compare、Araxis Merge、P4Merge、Meld、KDiff3、WinMerge、Sublime Merge、VS Code，或你自己的工具。' },
							{ icon: 'command', title: '自定义命令', text: '你自己的命令，可弹出输入提示并在对话框中显示输出。还能导入 Fork 里已有的命令。' },
							{ icon: 'git-pull-request', title: 'Pull Requests', text: '通过 GitHub 和 GitLab 命令行处理 Pull Request 和 Merge Request，其他托管平台打开网页。' },
						],
						toolColors,
					),
				},
				{
					type: 'split',
					id: 'embed',
					eyebrow: '面向 NSGo 应用',
					title: '把 Git 视图放进你的应用',
					text: 'Onegit 的 Git 视图是公开包 gitview。NSGo 应用只需提供调度函数和 worktree 路径就能显示它。',
					items: paint(
						[
							{ icon: 'app-window', title: 'gitview.New', text: '同步工具栏、引用面板、更改、图谱、对话框和 Git 操作，沿用你应用的主题和语言。' },
							{ icon: 'server', title: 'Options.Host', text: '通过你自己的协议，在另一台机器上执行所有 Git 命令和文件访问。' },
							{ icon: 'bell', title: 'OnWrite', text: '每次写入完成都会通知你，好刷新视图周围的内容。' },
						],
						embedColors,
					),
					code: { lang: 'go', code: embed },
				},
				{
					type: 'split',
					id: 'build',
					eyebrow: '获取 Onegit',
					title: '从源码构建',
					text: 'Onegit 尚未发布安装包。在装有 Go 1.27.5 或更高版本和 Xcode 的 Mac 上构建；运行时需要能从 PATH 找到 Git。',
					items: paint(
						[
							{ icon: 'play', title: '运行', text: 'go tool nsgo dev 运行 Onegit，并在代码改动后重新加载。' },
							{ icon: 'package', title: '打包', text: 'go tool nsgo build 生成 macOS 磁盘映像、Windows 安装程序，以及 Linux 的 Debian、Arch 和 AppImage 安装包，支持 x64 和 Arm64。' },
							{ icon: 'scale', title: 'MIT 许可证', text: '免费开源。' },
						],
						buildColors,
					),
					code: { lang: 'sh', code: build },
				},
				{
					type: 'end',
					logo: './products/onegit/assets/logo.png',
					title: '所有仓库，近在一窗之间',
					text: '把 Onegit 指向你放代码的文件夹，从上次停下的地方继续。',
					actions: [
						{ label: '开始使用', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
