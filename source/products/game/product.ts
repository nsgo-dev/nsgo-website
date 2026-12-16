// NSGo Game's product of the site, at /game/: its game-focused home page,
// live demo link (/game/demo/) and the docs of nsgo-dev/nsgo-game's docs/public/.
// Every fact comes from the project's README and docs; keep both languages
// saying the same thing.
import { defineProduct } from '../../src/kit/config';
import { gameDemo } from '../../src/gallery';
import type { SiteLang } from '../../src/locales';

const repo = 'https://github.com/nsgo-dev/nsgo-game';

/** The official game.go snippet from nsgo-game: fixed-step loop, sprites and input. */
const gameLoopCode = `func Game(cx *core.Scope) core.Node {
	atlas, _ := sprite.LoadAtlas(core.Src("asset:sprites.png"), spritesJSON)
	hero := sprite.NewSprite(atlas.Frames["hero_idle_0"])
	batch := &sprite.Batch{Atlas: atlas, Sprites: []*sprite.Sprite{&hero}}

	actions := input.NewActions()
	actions.Bind("left", input.Key("a"), input.GamepadButton(gamepad.ButtonDPadLeft))
	actions.Bind("right", input.Key("d"), input.GamepadButton(gamepad.ButtonDPadRight))
	actions.BindAxis("move", "left", "right")
	actions.WatchKeys(cx)

	frame := core.NewSignal(cx, 0)
	loop := &gameloop.Loop{
		Rate: 60,
		Update: func(dt time.Duration) {
			actions.Step()
			hero.X += float32(actions.Axis("move")) * 98 * float32(dt.Seconds())
		},
		Draw: func(alpha float64) { frame.Update(func(n int) int { return n + 1 }) },
	}
	loop.Run(cx)

	return core.Canvas{
		Draw: func(d *core.Drawing, _ core.Size) { frame.Get(); batch.Draw(d) },
	}
}`;

// The docs' sidebar groups in the languages whose docs leave them in English.
const docGroupNames: Record<string, Partial<Record<SiteLang, string>>> = {
	'Getting Started': {
		'zh-tw': '快速開始',
		ja: 'はじめに',
		ko: '시작하기',
		es: 'Primeros pasos',
		fr: 'Démarrer',
		de: 'Erste Schritte',
		pt: 'Primeiros passos',
		ru: 'Начало работы',
		it: 'Per iniziare',
		vi: 'Bắt đầu',
		id: 'Mulai',
		tr: 'Başlarken',
	},
	'Core Concepts': {
		'zh-tw': '核心概念',
		ja: 'コアコンセプト',
		ko: '핵심 개념',
		es: 'Conceptos básicos',
		fr: 'Concepts clés',
		de: 'Kernkonzepte',
		pt: 'Conceitos principais',
		ru: 'Основные концепции',
		it: 'Concetti chiave',
		vi: 'Khái niệm cốt lõi',
		id: 'Konsep inti',
		tr: 'Temel kavramlar',
	},
	'2D Games': {
		'zh-tw': '2D 遊戲',
		ja: '2D ゲーム',
		ko: '2D 게임',
		es: 'Juegos 2D',
		fr: 'Jeux 2D',
		de: '2D-Spiele',
		pt: 'Jogos 2D',
		ru: '2D-игры',
		it: 'Giochi 2D',
		vi: 'Game 2D',
		id: 'Game 2D',
		tr: '2D Oyunlar',
	},
	'UI & Gameplay': {
		'zh-tw': '介面與玩法',
		ja: 'UI とゲームプレイ',
		ko: 'UI 및 게임플레이',
		es: 'Interfaz y jugabilidad',
		fr: 'Interface et gameplay',
		de: 'UI & Gameplay',
		pt: 'UI e jogabilidade',
		ru: 'Интерфейс и геймплей',
		it: 'UI e gameplay',
		vi: 'Giao diện & Lối chơi',
		id: 'UI & Gameplay',
		tr: 'Arayüz ve Oynanış',
	},
	'3D & Real-Time': {
		'zh-tw': '3D 與即時渲染',
		ja: '3D とリアルタイム',
		ko: '3D 및 실시간',
		es: '3D y tiempo real',
		fr: '3D et temps réel',
		de: '3D & Echtzeit',
		pt: '3D e tempo real',
		ru: '3D и рендеринг в реальном времени',
		it: '3D e tempo reale',
		vi: '3D & Thời gian thực',
		id: '3D & Waktu Nyata',
		tr: '3D ve Gerçek Zamanlı',
	},
	'Tools & Workflow': {
		'zh-tw': '工具與工作流程',
		ja: 'ツールとワークフロー',
		ko: '도구 및 워크플로우',
		es: 'Herramientas y flujo de trabajo',
		fr: 'Outils et flux de travail',
		de: 'Werkzeuge & Workflow',
		pt: 'Ferramentas e fluxo de trabalho',
		ru: 'Инструменты и рабочий процесс',
		it: 'Strumenti e flusso di lavoro',
		vi: 'Công cụ & Quy trình',
		id: 'Alat & Alur Kerja',
		tr: 'Araçlar ve İş Akışı',
	},
	'Multiplayer & Online': {
		'zh-tw': '連線與線上服務',
		ja: 'マルチプレイとオンライン',
		ko: '멀티플레이어 및 온라인',
		es: 'Multijugador y en línea',
		fr: 'Multijoueur et en ligne',
		de: 'Mehrspieler & Online',
		pt: 'Multijogador e online',
		ru: 'Мультиплеер и онлайн',
		it: 'Multigiocatore e online',
		vi: 'Nhiều người chơi & Trực tuyến',
		id: 'Multipemain & Daring',
		tr: 'Çok Oyunculu ve Çevrimiçi',
	},
	Modding: {
		'zh-tw': '模組',
		ja: 'Mod',
		ko: '모드',
		es: 'Mods',
		fr: 'Mods',
		de: 'Modding',
		pt: 'Mods',
		ru: 'Моды',
		it: 'Mod',
		vi: 'Mod',
		id: 'Mod',
		tr: 'Modlar',
	},
	'Build & Release': {
		'zh-tw': '建置與發佈',
		ja: 'ビルドとリリース',
		ko: '빌드 및 배포',
		es: 'Compilación y publicación',
		fr: 'Compilation et publication',
		de: 'Erstellen & Veröffentlichen',
		pt: 'Compilação e publicação',
		ru: 'Сборка и выпуск',
		it: 'Compilazione e rilascio',
		vi: 'Xây dựng & Phát hành',
		id: 'Build & Rilis',
		tr: 'Derleme ve Yayınlama',
	},
	'Starter Templates': {
		'zh-tw': '專案範本',
		ja: 'スターターテンプレート',
		ko: '스타터 템플릿',
		es: 'Plantillas iniciales',
		fr: 'Modèles de démarrage',
		de: 'Startvorlagen',
		pt: 'Modelos iniciais',
		ru: 'Стартовые шаблоны',
		it: 'Modelli iniziali',
		vi: 'Mẫu khởi đầu',
		id: 'Templat Awal',
		tr: 'Başlangıç Şablonları',
	},
	'Coming from Another Engine': {
		'zh-tw': '從其他引擎遷移',
		ja: '他エンジンからの移行',
		ko: '다른 엔진에서 전환',
		es: 'Desde otro motor',
		fr: 'Depuis un autre moteur',
		de: 'Von einer anderen Engine',
		pt: 'De outra engine',
		ru: 'Переход с другого движка',
		it: 'Da un altro motore',
		vi: 'Từ engine khác',
		id: 'Dari engine lain',
		tr: 'Başka bir motordan geçiş',
	},
	Reference: {
		'zh-tw': '參考',
		ja: 'リファレンス',
		ko: '레퍼런스',
		es: 'Referencia',
		fr: 'Référence',
		de: 'Referenz',
		pt: 'Referência',
		ru: 'Справочник',
		it: 'Riferimento',
		vi: 'Tham khảo',
		id: 'Referensi',
		tr: 'Başvuru',
	},
	Contributing: {
		'zh-tw': '參與貢獻',
		ja: 'コントリビュート',
		ko: '기여하기',
		es: 'Contribuir',
		fr: 'Contribuer',
		de: 'Mitwirken',
		pt: 'Contribuir',
		ru: 'Участие в разработке',
		it: 'Contribuire',
		vi: 'Đóng góp',
		id: 'Berkontribusi',
		tr: 'Katkıda bulunma',
	},
};

// Each highlight's icon in a color of its own.
const engineColors = ['#3b82f6', '#8b5cf6', '#22a45d', '#f59e0b', '#0ea5e9', '#ec4899'];
const loopColors = ['#22a45d', '#3b82f6', '#8b5cf6'];
const workflowColors = ['#f59e0b', '#0ea5e9', '#ec4899'];
const platformColors = ['#3b82f6', '#ec4899', '#0ea5e9', '#14b8a6', '#22a45d', '#8b5cf6'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'game',
	name: 'NSGo Game',
	group: 'libraries',
	tags: ['libraries', 'games'],
	tagline: {
		en: 'A pure-Go 2D and 3D game engine for NSGo',
		zh: '纯 Go 编写的 NSGo 2D 与 3D 游戏引擎',
		'zh-tw': '純 Go 編寫的 NSGo 2D 與 3D 遊戲引擎',
		ja: 'NSGo 向けの純 Go 2D・3D ゲームエンジン',
		ko: 'NSGo를 위한 순수 Go 2D·3D 게임 엔진',
		es: 'Motor de juegos 2D y 3D en Go puro para NSGo',
		fr: 'Moteur de jeu 2D et 3D en Go pur pour NSGo',
		de: 'Eine reine Go-Engine für 2D- und 3D-Spiele auf NSGo',
		pt: 'Engine de jogos 2D e 3D em Go puro para NSGo',
		ru: '2D- и 3D-игровой движок на чистом Go для NSGo',
		it: 'Motore di gioco 2D e 3D in puro Go per NSGo',
		vi: 'Engine game 2D và 3D viết thuần Go cho NSGo',
		id: 'Mesin game 2D dan 3D murni Go untuk NSGo',
		tr: 'NSGo için saf Go 2D ve 3D oyun motoru',
	},
	title: {
		en: 'NSGo Game: a pure-Go 2D and 3D game engine for NSGo',
		zh: 'NSGo Game：纯 Go 编写的 NSGo 2D 与 3D 游戏引擎',
	},
	description: {
		en: 'A pure-Go 2D and 3D game engine and real-time 3D toolkit for NSGo: fixed-step loop, sprites, tilemaps, physics, glTF PBR rendering, visual scene editor and plain-text YAML across six platforms.',
		zh: '面向 NSGo 的纯 Go 2D 与 3D 游戏引擎及实时 3D 工具集：固定步长循环、精灵、瓦片地图、物理、glTF PBR 渲染、可视化场景编辑器与纯文本 YAML，覆盖六个平台。',
	},
	logo: './products/game/assets/logo.png',
	theme: { palette: 'arcade', hero: 'center', backdrop: 'grid', surface: 'hud' },
	public: './products/game/public',
	favicon: 'favicon.svg',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	nav: [
		{
			label: {
				en: 'Demo',
				zh: '演示',
				'zh-tw': '示範',
				ja: 'デモ',
				ko: '데모',
				es: 'Demo',
				fr: 'Démo',
				de: 'Demo',
				pt: 'Demo',
				ru: 'Демо',
				it: 'Demo',
				vi: 'Demo',
				id: 'Demo',
				tr: 'Demo',
			},
			href: gameDemo,
		},
	],
	docs: {
		groups: docGroupNames,
	},
	footer: {
		copyright: '© 2026 NSGO',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: { en: ['Build 2D & 3D games', 'in pure Go.'], zh: ['用纯 Go，', '打造 2D 与 3D 游戏。'] },
		lead: {
			en: 'Draw your world at 60 fps in a Canvas or GPU view while HUDs, menus and dialogs stay native NSGo views. One pure-Go codebase across macOS, iOS, Windows, Linux, Android and the web.',
			zh: '游戏世界以 60 fps 绘制在 Canvas 或 GPU 视图中，HUD、菜单与对话框保持原生 NSGo 视图。一套纯 Go 代码覆盖 macOS、iOS、Windows、Linux、Android 与 Web。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/getting-started/' },
			{ label: { en: 'Play live demos', zh: '在线试玩' }, href: gameDemo, variant: 'secondary' },
		],
		chips: {
			en: ['macOS', 'iOS', 'Windows', 'Linux', 'Android', 'Web'],
			zh: ['macOS', 'iOS', 'Windows', 'Linux', 'Android', 'Web'],
		},
		visual: './products/game/components/HeroReel.tsx',
		sections: {
			en: [
				{
					type: 'component',
					component: './products/game/components/DemoShowcase.tsx',
				},
				{
					type: 'features',
					variant: 'mosaic',
					id: 'engine',
					eyebrow: 'Engine',
					title: 'Everything to build and ship a game',
					items: paint(
						[
							{ icon: 'layers', title: 'Drawn world, native UI', text: 'Render 2D and 3D into a Canvas, pixel buffer, shader or GPU view while scores, pause menus and dialogs stay native NSGo views with native text and accessibility.' },
							{ icon: 'gamepad', title: 'Shared 2D & 3D foundation', text: 'Fixed-step gameloop.Loop, action-based input across keyboard, mouse, touch and gamepads, sound mixer, assets, saves and scene transitions work across both 2D and 3D.' },
							{ icon: 'sparkles', title: 'Complete 2D stack', text: 'Sprite atlases, Tiled .tmj maps, 2D rigid-body physics, dynamic 2D lighting, particles, skeletal animation, pathfinding and genre kits.' },
							{ icon: 'shapes', title: '3D, glTF & headless tools', text: 'Meshes, PBR lighting, glTF models, CSG solids, 3D physics, terrain, voxels and seekable cutscene timelines — rendered on GPU or headless without a window.' },
							{ icon: 'sliders', title: 'Visual scene editor', text: 'Run go tool game editor for a live viewport, scene hierarchy, property inspector, transform gizmos, asset browser and Go plugins.' },
							{ icon: 'package', title: 'Modular pure Go', text: 'Zero hand-written C or cgo. Every package imports independently using only NSGo’s public API, so your game links only what it uses.' },
						],
						engineColors,
					),
				},
				{
					type: 'split',
					id: 'loop',
					eyebrow: 'Pure Go',
					title: 'One loop, sprites and input',
					text: 'Describe your fixed-step update, bind keyboard and gamepad actions, and draw sprite batches into a standard NSGo Canvas.',
					items: paint(
						[
							{ icon: 'play', title: 'Deterministic fixed step', text: 'gameloop.Loop decouples physics and gameplay ticks from display refresh rate with interpolation alpha.' },
							{ icon: 'joystick', title: 'Unified action input', text: 'Bind keys, touch controls, mouse buttons and gamepads to named actions and axes once.' },
							{ icon: 'music', title: 'Built-in sound mixer', text: 'Crossfading music tracks and pooled sound effects over NSGo’s audio engine.' },
						],
						loopColors,
					),
					code: { lang: 'go', code: gameLoopCode },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'workflow',
					eyebrow: 'Workflow',
					title: 'Plain-text YAML for humans and agents',
					text: 'Scenes, prefabs, materials, animations, data tables, quests, input maps and tuning values are versioned, schema-validated YAML — clean in Git and editable in the visual editor or by coding agents.',
					items: paint(
						[
							{ icon: 'file-code', title: 'Schema-validated YAML', text: 'Every author-facing asset is readable plain text with strict validation and clear file:line diagnostics.' },
							{ icon: 'bot', title: 'Built for AI coding agents', text: 'Includes runtime scene inspection via game/mcp, deterministic statedump diffs and an installable Agent Skill.' },
							{ icon: 'rocket', title: 'Starter templates', text: 'Scaffold platformers, RPGs, roguelikes, shooters, match-3, visual novels and 3D games with one command.' },
						],
						workflowColors,
					),
					component: './products/game/components/EditorMock.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: 'Platforms',
					title: 'One codebase, six build targets',
					text: 'Develop natively with hot reload on save using go tool nsgo dev, then package for desktop, mobile and the browser.',
					columns: 3,
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS', text: 'Apple silicon and Intel desktop builds with Metal GPU rendering and native menus.' },
							{ icon: 'smartphone', title: 'iOS', text: 'iPhone and iPad apps with touch overlays, game controller support and Metal.' },
							{ icon: 'app-window', title: 'Windows', text: 'Native desktop executables with GPU rendering, audio mixing and gamepad input.' },
							{ icon: 'terminal', title: 'Linux', text: 'Desktop builds and headless software rendering for servers, CI playtests and tools.' },
							{ icon: 'tablet-smartphone', title: 'Android', text: 'Mobile builds with adaptive touch controls and shared Go gameplay code.' },
							{ icon: 'globe', title: 'Web', text: 'WebAssembly builds that run directly in modern browsers — just like the live demos above.' },
						],
						platformColors,
					),
				},
				{
					type: 'component',
					component: './products/game/components/CavernRunner.tsx',
				},
			],
			zh: [
				{
					type: 'component',
					component: './products/game/components/DemoShowcase.tsx',
				},
				{
					type: 'features',
					variant: 'mosaic',
					id: 'engine',
					eyebrow: '引擎能力',
					title: '从制作到发布，一应俱全',
					items: paint(
						[
							{ icon: 'layers', title: '绘制世界，原生界面', text: '在 Canvas、像素缓冲、着色器或 GPU 视图中渲染 2D 与 3D 世界，计分板、暂停菜单和对话框仍是原生 NSGo 视图，保留原生排版与无障碍支持。' },
							{ icon: 'gamepad', title: '2D 与 3D 共享基座', text: '固定步长 gameloop.Loop、覆盖键盘/鼠标/触屏/手柄的动作输入、混音器、资源、存档与场景切换在 2D 和 3D 中完全通用。' },
							{ icon: 'sparkles', title: '完整的 2D 工具链', text: '精灵图集、Tiled .tmj 瓦片地图、2D 刚体物理、动态 2D 光照、粒子系统、骨骼动画、寻路与多种游戏类型套件。' },
							{ icon: 'shapes', title: '3D、glTF 与无头渲染', text: '网格、PBR 光照、glTF 模型、CSG 实体、3D 物理、地形、体素与可定位过场时间线——支持 GPU 或无窗口离屏渲染。' },
							{ icon: 'sliders', title: '可视化场景编辑器', text: '运行 go tool game editor 即可打开实时视口、场景层级、属性检查器、变换手柄、资源浏览器与 Go 插件系统。' },
							{ icon: 'package', title: '模块化纯 Go', text: '零手写 C 代码与 cgo。每个包只依赖 NSGo 公开 API 且可独立导入，未导入的包不会被链接进游戏。' },
						],
						engineColors,
					),
				},
				{
					type: 'split',
					id: 'loop',
					eyebrow: '纯 Go',
					title: '循环、精灵与输入，一目了然',
					text: '定义固定步长更新逻辑，把键盘与手柄绑定为统一动作，再将精灵批次直接绘制进标准的 NSGo Canvas。',
					items: paint(
						[
							{ icon: 'play', title: '确定性固定步长', text: 'gameloop.Loop 将物理和逻辑步进与屏幕刷新率解耦，并提供渲染插值系数。' },
							{ icon: 'joystick', title: '统一动作输入', text: '把按键、触控区域、鼠标和游戏手柄绑定为具名动作与摇杆轴，一处编写多端生效。' },
							{ icon: 'music', title: '内置混音器', text: '基于 NSGo 音频引擎提供背景音乐淡入淡出与音效池管理。' },
						],
						loopColors,
					),
					code: { lang: 'go', code: gameLoopCode },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'workflow',
					eyebrow: '工作流',
					title: '纯文本 YAML，人机皆易编辑',
					text: '场景、预制体、材质、动画、数据表、任务、输入映射与数值配置全部采用带版本与 Schema 校验的 YAML，Git 审查清晰，可视化编辑器和 AI 助手都能直接编辑。',
					items: paint(
						[
							{ icon: 'file-code', title: 'Schema 校验 YAML', text: '所有创作资产都是可读纯文本，解析严格并给出精确到文件与行号的错误提示。' },
							{ icon: 'bot', title: '为 AI 编程助手设计', text: '内置 game/mcp 运行时场景检查、确定性 statedump 差异对比以及可安装的 Agent Skill。' },
							{ icon: 'rocket', title: '丰富的入门模板', text: '一条命令即可生成平台跳跃、RPG、肉鸽、射击、三消、视觉小说与 3D 动作等项目骨架。' },
						],
						workflowColors,
					),
					component: './products/game/components/EditorMock.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: '平台',
					title: '一套代码，六个构建目标',
					text: '开发时用 go tool nsgo dev 享受保存即热重载，发布时直接打包至桌面、移动端与浏览器。',
					columns: 3,
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS', text: '支持 Apple 芯片与 Intel 桌面端，提供 Metal GPU 渲染与原生菜单。' },
							{ icon: 'smartphone', title: 'iOS', text: '支持 iPhone 与 iPad，内置触屏控件、手柄支持与 Metal 渲染。' },
							{ icon: 'app-window', title: 'Windows', text: '原生桌面可执行文件，支持 GPU 渲染、音频混音与手柄输入。' },
							{ icon: 'terminal', title: 'Linux', text: '支持桌面构建，也支持无窗口软件渲染，适用于服务端、CI 自动试玩与工具。' },
							{ icon: 'tablet-smartphone', title: 'Android', text: '支持移动端构建、自适应触屏操控，与桌面共享同一套 Go 游戏逻辑。' },
							{ icon: 'globe', title: 'Web', text: '编译为 WebAssembly 直接在现代浏览器中运行——就如同上方的在线试玩示例。' },
						],
						platformColors,
					),
				},
				{
					type: 'component',
					component: './products/game/components/CavernRunner.tsx',
				},
			],
		},
	},
});
