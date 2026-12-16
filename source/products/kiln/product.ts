// Kiln's product of the site, at /kiln/: the headless 3D tool for agents, with
// the docs of nsgo-dev/headless-kiln's docs/public/. Every fact comes from that
// repository's README; keep both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/headless-kiln';

/** The Go library's usage, as the README shows it. */
const library = `sc, ds, err := kiln.LoadModel("model.glb", kiln.ModelOptions{
	NormalizeSize:  2.0,
	StudioLighting: true,
})

sess, err := kiln.NewSession(sc, kiln.SessionOptions{
	Width:       640,
	Height:      360,
	Transparent: true,
	MSAA:        4,
})
defer sess.Close()

bounds, _, _ := sc.Bounds("")
cam := kiln.OrbitCamera(bounds, 35, 20, 0, 40, 640.0/360.0)
img, stats, err := sess.Render(cam)`;

/** The MCP configuration the README gives. */
const mcp = `{
  "mcpServers": {
    "kiln": { "command": "kiln", "args": ["mcp"] }
  }
}`;

/** Installing from a clone, as the README does. */
const install = {
	en: `git clone ${repo}
cd headless-kiln/apps/kiln
go install ./cmd/kiln

# kiln-preview, the window kiln preview opens
cd ../preview
go install ./cmd/kiln-preview`,
	zh: `git clone ${repo}
cd headless-kiln/apps/kiln
go install ./cmd/kiln

# kiln-preview：kiln preview 打开的窗口
cd ../preview
go install ./cmd/kiln-preview`,
};

// Each highlight's icon in a color of its own.
const featureColors = ['#f97316', '#ef4444', '#8b5cf6', '#0ea5e9', '#22a45d', '#ec4899'];
const commandColors = ['#ef4444', '#f97316', '#d97706', '#8b5cf6', '#0ea5e9', '#14b8a6', '#22a45d', '#ec4899', '#6366f1'];
const previewColors = ['#f97316', '#0ea5e9', '#8b5cf6'];
const libraryColors = ['#6366f1', '#22a45d', '#d97706'];
const modelviewColors = ['#8b5cf6', '#14b8a6', '#f97316'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'kiln',
	name: 'Kiln',
	group: 'libraries',
	tags: ['libraries', 'apps'],
	tagline: { en: 'Headless 3D modelling, rendering and animation for agents', zh: '面向智能体的无头 3D 建模、渲染与动画' },
	title: { en: 'Kiln: headless 3D for coding agents', zh: 'Kiln：给编程智能体的无头 3D 工具' },
	description: {
		en: 'Kiln is a headless 3D modelling, rendering and animation CLI and Go library for agents, built on NSGo Game. It renders stills, GIFs and MP4s with no window or GPU, and reports problems by file and line with a fix.',
		zh: 'Kiln 是面向智能体的无头 3D 建模、渲染与动画命令行和 Go 库，基于 NSGo Game。它无需窗口和 GPU 即可渲染静帧、GIF 或 MP4，并按文件和行号报告问题，附上修复建议。',
	},
	logo: './products/kiln/assets/logo.png',
	theme: {
		palette: {
			dark: '#ff8a4c',
			light: '#c2410c',
			gradientDark: 'linear-gradient(125deg, #ffd3ae 0%, #ff8a4c 50%, #f43f5e 100%)',
			gradientLight: 'linear-gradient(125deg, #ea580c 0%, #c2410c 55%, #be123c 100%)',
			ctaDark: '#ea580c',
			ctaLight: '#c2410c',
		},
		hero: 'center',
		backdrop: 'grid',
		surface: 'bento',
	},
	public: './products/kiln/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	// Only the English reference pages are in this group, so its Chinese name comes from here.
	docs: { groups: { Reference: { en: 'Reference', zh: '参考' } } },
	footer: {
		copyright: '© 2026 ONEO',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: { en: ['3D for agents.', 'No window, no guesswork.'], zh: ['给智能体的 3D', '不开窗口，不靠猜'] },
		lead: {
			en: 'An agent describes a scene in NSGo Game scene files and its motion in timeline cutscenes. Kiln renders stills, GIFs or MP4s on the CPU with no window or GPU, and answers with diagnostics carrying the file, the line and a fix, so the agent can keep iterating in a closed loop.',
			zh: '智能体用 NSGo Game 场景文件描述场景，用时间线过场动画描述运动。Kiln 在 CPU 上无需窗口和 GPU 即可渲染静帧、GIF 或 MP4，并输出带文件、行号与修复建议的诊断信息，让智能体能在闭环中持续迭代。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/' },
			{ label: { en: 'GitHub', zh: 'GitHub' }, href: repo, variant: 'secondary' },
		],
		chips: {
			en: ['CLI', 'MCP', 'Go library', 'NSGo component'],
			zh: ['命令行', 'MCP', 'Go 库', 'NSGo 组件'],
		},
		visual: './products/kiln/components/HeroLoop.tsx',
		sections: {
			en: [
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'Features',
					title: 'From a YAML file to a finished asset',
					items: paint(
						[
							{ icon: 'cpu', title: 'Headless CPU rendering', text: 'MSAA, FXAA, HDR and OpenEXR AOVs, panoramas and motion blur; a multi-core -fast preview of 200k–1M triangle meshes, and an offline path tracer with denoising. Renders use the GPU when there is one.' },
							{ icon: 'stethoscope', title: 'Line-accurate diagnostics', text: 'Unit mistakes, floating parts, IK overreach, loop seams and game-asset budget overruns are caught before rendering.' },
							{ icon: 'shapes', title: 'Declarative SDF sculpting', text: 'Watertight organic or hard-surface meshes from *.sculpt.yaml, with smooth blends, creases, detail layers, baked maps, auto-skinning and shape keys.' },
							{ icon: 'target', title: 'Reference comparison and fitting', text: 'Measure silhouettes against reference images and fit sculpt or CAD parameters by a deterministic, bounded search.' },
							{ icon: 'package', title: 'A complete asset pipeline', text: 'Scaffolds, lightmaps, high-to-low PBR baking, procedural textures, LODs, auto-rigging, walk and run clips, and export to .glb, .obj, .stl, .3mf and .step.' },
							{ icon: 'image', title: '2D scenes and game sprites', text: 'Render NSGo Game 2D scenes, and bake 3D assets into spritesheets with TexturePacker atlases NSGo Game loads directly.' },
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'commands',
					eyebrow: 'Commands',
					title: 'One command for each step',
					text: 'Every command but mcp, schema and spec takes -json and prints exactly one JSON document, even on failure. check and inspect finish well under a second.',
					columns: 3,
					items: paint(
						[
							{ icon: 'file-check', title: 'check · inspect', text: 'Validate scenes, animations, budgets and printability, or emit counts, bounds, contacts and features as JSON.' },
							{ icon: 'film', title: 'render · frames', text: 'Stills or sequences of scenes and model files, with AOVs, overlays, path tracing, GIF or MP4.' },
							{ icon: 'orbit', title: 'views · turntable · sprite', text: 'Turnaround sheets, 360° orbits or directional spritesheets with JSON atlases.' },
							{ icon: 'shapes', title: 'sculpt · cad · assemble', text: 'Organic sculpts, parametric hard-surface parts or hybrid assemblies.' },
							{ icon: 'target', title: 'reference · compare · fit', text: 'Turn a concept sheet into reference masks, compare silhouettes against it and fit parameters.' },
							{ icon: 'package', title: 'import · mesh · export', text: 'Import models, run mesh and LOD modifiers, export .glb, .obj, .stl, .3mf and .step.' },
							{ icon: 'library', title: 'assets', text: 'Search free model, material and HDRI libraries and download with licence and credit.' },
							{ icon: 'eye', title: 'preview', text: 'Show a model or scene in the kiln-preview window, reusing the open one.' },
							{ icon: 'plug', title: 'mcp', text: 'Serve check, inspect, build, render, views and compare as MCP tools over stdio.' },
						],
						commandColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'preview',
					eyebrow: 'For people',
					title: 'Look at what the agent just wrote',
					text: 'kiln preview opens a model or scene in kiln-preview, a desktop viewer built with NSGo, or switches the window already open to it and brings it to the front.',
					items: paint(
						[
							{ icon: 'eye', title: 'One window', text: 'The open window switches to each new asset; -new-window opens another.' },
							{ icon: 'history', title: 'Reloads on change', text: 'The window reloads the asset whenever its files change.' },
							{ icon: 'clapperboard', title: 'Scenes and cutscenes', text: 'Pass -anim with a cutscene to play the scene’s motion.' },
						],
						previewColors,
					),
					component: './products/kiln/components/PreviewShot.tsx',
				},
				{
					type: 'split',
					id: 'mcp',
					eyebrow: 'MCP',
					title: 'For an agent without a shell',
					text: 'Add kiln mcp to the client’s MCP configuration. It serves the author, look and compare loop; every other command stays on the command line. Each tool takes a file path or inline YAML and returns the command’s JSON, and render, views and compare can return the PNG itself.',
					code: { lang: 'json', code: mcp },
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'library',
					eyebrow: 'Go library',
					title: 'The same loop, in your process',
					text: 'pkg/kiln embeds the headless renderer in a Go program. It never writes to stdout or stderr or exits, returns structured diagnostics, and keeps poses deterministic however a cutscene is sought.',
					items: paint(
						[
							{ icon: 'file-check', title: 'Check, spec and build', text: 'Run the CLI’s authoring loop in-process, from disk or an fs.FS, cancellable, cached and in draft quality.' },
							{ icon: 'cpu', title: 'GPU when linked', text: 'Sessions render on the GPU when the program links a backend and the machine has one; DeviceCPU gives bit-exact pixels.' },
							{ icon: 'terminal', title: 'Be the kiln command', text: 'pkg/kilncli lets a program that links Kiln run as kiln for its agents, without shipping the executable.' },
						],
						libraryColors,
					),
					code: { lang: 'go', code: library },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'modelview',
					eyebrow: 'NSGo component',
					title: '3D models in an NSGo interface',
					text: 'pkg/modelview embeds any Kiln source, from a scene or sculpt to a CAD part or a .glb, in an NSGo app, composited transparently over the views beneath it.',
					items: paint(
						[
							{ icon: 'image', title: 'Still at rest', text: 'A model rests as a still image, with no GPU surface until it spins or is dragged.' },
							{ icon: 'gauge', title: 'Draft, then full', text: 'Builds run in the background, a draft first and the full model after, with an off-thread CPU fallback.' },
							{ icon: 'grid', title: 'Many at once', text: 'Twenty resting models scroll in a grid holding no GPU surface; RenderStill draws one with no window.' },
						],
						modelviewColors,
					),
					component: './products/kiln/components/ModelviewShot.tsx',
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: 'Install',
					title: 'Build it from a clone',
					text: 'Kiln needs the Go version in apps/kiln/go.mod. kiln-preview needs a display; install it next to kiln for kiln preview.',
					code: { lang: 'sh', code: install.en },
				},
				{
					type: 'end',
					logo: './products/kiln/assets/logo.png',
					title: 'Give your agent a kiln.',
					text: 'Write a scene, check it, render it, and let the diagnostics say what to fix next.',
					actions: [
						{ label: 'Get started', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: '特性',
					title: '从一份 YAML 到完整的资产',
					items: paint(
						[
							{ icon: 'cpu', title: '无头 CPU 渲染', text: 'MSAA、FXAA、HDR 与 OpenEXR 多通道 AOV、全景和运动模糊；用多核 -fast 快速预览 200k–1M 三角形高模，以及带降噪的离线路径追踪。有 GPU 时渲染用 GPU。' },
							{ icon: 'stethoscope', title: '精确定位诊断', text: '在渲染前捕获单位错误、零件悬空、IK 越界、循环断口和游戏资产预算超限。' },
							{ icon: 'shapes', title: '声明式 SDF 雕刻', text: '从 *.sculpt.yaml 提取水密的有机或硬表面网格，支持平滑融合、锐利折痕、细节层、贴图烘焙、自动蒙皮和形态键。' },
							{ icon: 'target', title: '参考图对比与拟合', text: '对照参考图衡量轮廓，并通过确定性的有界搜索拟合雕刻或 CAD 参数。' },
							{ icon: 'package', title: '完整资产管线', text: '项目脚手架、光照贴图、高模到低模 PBR 烘焙、程序化纹理、LOD、自动绑定骨骼、行走与奔跑片段，并导出 .glb、.obj、.stl、.3mf 和 .step。' },
							{ icon: 'image', title: '2D 场景与游戏精灵', text: '渲染 NSGo Game 2D 场景，把 3D 资产烘焙成精灵表，附 NSGo Game 可直接加载的 TexturePacker 图集。' },
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'commands',
					eyebrow: '命令',
					title: '每一步，一条命令',
					text: '除 mcp、schema 和 spec 外，每条命令都接受 -json，并且只输出一个 JSON 文档，失败时也是如此。check 和 inspect 远不到一秒就能完成。',
					columns: 3,
					items: paint(
						[
							{ icon: 'file-check', title: 'check · inspect', text: '校验场景、动画、预算和可打印性，或以 JSON 输出计数、包围盒、接触和识别出的特征。' },
							{ icon: 'film', title: 'render · frames', text: '渲染场景或模型文件的静帧或序列，支持 AOV、叠加、路径追踪、GIF 或 MP4。' },
							{ icon: 'orbit', title: 'views · turntable · sprite', text: '三视图、360° 环绕，或带 JSON 图集的多方向精灵表。' },
							{ icon: 'shapes', title: 'sculpt · cad · assemble', text: '有机雕刻、参数化硬表面零件，或两者混合的装配。' },
							{ icon: 'target', title: 'reference · compare · fit', text: '把概念图变成参考遮罩，对照它比较轮廓并拟合参数。' },
							{ icon: 'package', title: 'import · mesh · export', text: '导入模型、运行网格与 LOD 修改器，导出 .glb、.obj、.stl、.3mf 和 .step。' },
							{ icon: 'library', title: 'assets', text: '搜索免费的模型、材质和 HDRI 库，下载时带上许可证和署名。' },
							{ icon: 'eye', title: 'preview', text: '在 kiln-preview 窗口中显示模型或场景，复用已打开的窗口。' },
							{ icon: 'plug', title: 'mcp', text: '通过 stdio 把 check、inspect、build、render、views 和 compare 作为 MCP 工具提供。' },
						],
						commandColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'preview',
					eyebrow: '给人看',
					title: '看看智能体刚写了什么',
					text: 'kiln preview 在 kiln-preview（用 NSGo 构建的桌面查看器）中打开模型或场景；已有窗口打开时，会切换到它并把窗口带到最前。',
					items: paint(
						[
							{ icon: 'eye', title: '一个窗口', text: '已打开的窗口切换到每个新资产；-new-window 另开一个。' },
							{ icon: 'history', title: '改动即重载', text: '资产的文件一有改动，窗口就重新加载。' },
							{ icon: 'clapperboard', title: '场景和过场动画', text: '用 -anim 传入过场动画，播放场景的运动。' },
						],
						previewColors,
					),
					component: './products/kiln/components/PreviewShot.tsx',
				},
				{
					type: 'split',
					id: 'mcp',
					eyebrow: 'MCP',
					title: '给没有 shell 的智能体',
					text: '把 kiln mcp 加进客户端的 MCP 配置。它提供编写、查看和对比的闭环，其余命令只在命令行中使用。每个工具接受文件路径或内联 YAML，返回命令的 JSON；render、views 和 compare 还能直接返回 PNG。',
					code: { lang: 'json', code: mcp },
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'library',
					eyebrow: 'Go 库',
					title: '同样的闭环，放进你的进程',
					text: 'pkg/kiln 把无头渲染器嵌入 Go 程序。它从不写 stdout 或 stderr，也不退出进程，返回结构化的诊断信息，并且无论怎样跳转过场动画，姿态都是确定的。',
					items: paint(
						[
							{ icon: 'file-check', title: '检查、规范和构建', text: '在进程内运行和命令行相同的编写闭环，可从磁盘或 fs.FS 读取，可取消、带缓存，支持草稿精度。' },
							{ icon: 'cpu', title: '链接后用 GPU', text: '程序链接了 GPU 后端且机器有 GPU 时，会话用 GPU 渲染；DeviceCPU 给出逐位一致的像素。' },
							{ icon: 'terminal', title: '自己就是 kiln 命令', text: 'pkg/kilncli 让链接了 Kiln 的程序为它的智能体充当 kiln，不必另带可执行文件。' },
						],
						libraryColors,
					),
					code: { lang: 'go', code: library },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'modelview',
					eyebrow: 'NSGo 组件',
					title: '把 3D 模型放进 NSGo 界面',
					text: 'pkg/modelview 把任何 Kiln 源文件（从场景、雕刻到 CAD 零件或 .glb）嵌进 NSGo 应用，透明地合成在下面的视图之上。',
					items: paint(
						[
							{ icon: 'image', title: '静止时是图片', text: '模型静止时是一张静态图片，旋转或拖动之前不占用 GPU 表面。' },
							{ icon: 'gauge', title: '先草稿，后完整', text: '构建在后台进行，先出草稿再出完整模型，CPU 回退在后台线程运行。' },
							{ icon: 'grid', title: '一次放很多个', text: '二十个静止模型在网格中滚动，不占用任何 GPU 表面；RenderStill 无需窗口即可绘制。' },
						],
						modelviewColors,
					),
					component: './products/kiln/components/ModelviewShot.tsx',
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: '安装',
					title: '从克隆构建',
					text: 'Kiln 需要 apps/kiln/go.mod 中声明的 Go 版本。kiln-preview 需要显示器；要用 kiln preview，就把它装在 kiln 旁边。',
					code: { lang: 'sh', code: install.zh },
				},
				{
					type: 'end',
					logo: './products/kiln/assets/logo.png',
					title: '给你的智能体一座窑',
					text: '写好场景，检查，渲染，再让诊断信息告诉它下一步改哪里。',
					actions: [
						{ label: '开始使用', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
