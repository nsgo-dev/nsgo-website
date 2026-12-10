// The playable NSGo Game examples built for /game/demo/ and showcased on the
// NSGo Game home page. Every example lives under examples/<id>/ in
// nsgo-dev/nsgo-game and builds cleanly with `go tool nsgo build -target web`.

export interface GameExample {
	id: 'caverun' | 'slidegem' | 'cryptquest' | 'starburst' | 'fountain' | 'lantern3d';
	title: string;
	orientation: 'landscape' | 'portrait';
	pixelated?: boolean;
	genre: { en: string; zh: string };
	summary: { en: string; zh: string };
	controls: {
		desktop: { en: string; zh: string };
		touch: { en: string; zh: string };
	};
	packages: string[];
	sourceUrl: string;
}

const REPO = 'https://github.com/nsgo-dev/nsgo-game';

export const GAME_EXAMPLES: readonly GameExample[] = [
	{
		id: 'caverun',
		title: 'Cave Run',
		orientation: 'landscape',
		pixelated: true,
		genre: { en: '2D Platformer', zh: '2D 平台跳跃' },
		summary: {
			en: 'Side-scrolling platformer with fixed-step physics, tilemap collision, animated sprites and sound effects.',
			zh: '横版平台跳跃示例，演示固定步长物理、瓦片地图碰撞、精灵动画与音效。',
		},
		controls: {
			desktop: { en: 'Arrow keys / A D to move · Space to jump · R to restart', zh: '方向键 / A D 移动 · 空格跳跃 · R 重开' },
			touch: { en: 'Use the on-screen buttons to run and jump', zh: '使用屏幕按键移动与跳跃' },
		},
		packages: ['gameloop', 'sprite', 'tilemap', 'physics', 'sound'],
		sourceUrl: `${REPO}/tree/main/examples/caverun`,
	},
	{
		id: 'slidegem',
		title: 'SlideGem',
		orientation: 'portrait',
		genre: { en: 'Match-3 Puzzle', zh: '三消益智' },
		summary: {
			en: 'Match-3 puzzle game with grid input, chained clear animations, score combos and a native NSGo HUD.',
			zh: '三消益智游戏，结合网格输入、连锁消除动画、连击计分与原生 NSGo HUD。',
		},
		controls: {
			desktop: { en: 'Click or drag adjacent gems to swap · Match 3 or more', zh: '点击或拖动相邻宝石交换 · 三连及以上消除' },
			touch: { en: 'Tap or swipe adjacent gems to swap', zh: '点按或滑动相邻宝石交换' },
		},
		packages: ['gameloop', 'sprite', 'tween', 'sound', 'scene'],
		sourceUrl: `${REPO}/tree/main/examples/slidegem`,
	},
	{
		id: 'cryptquest',
		title: 'CryptQuest',
		orientation: 'landscape',
		pixelated: true,
		genre: { en: 'Dungeon Crawler', zh: '地牢探险' },
		summary: {
			en: 'Top-down dungeon crawler exercising camera tracking, tiled rooms, scene transitions and action input.',
			zh: '俯视角地牢探险示例，演示相机跟随、瓦片房间、场景切换与动作输入。',
		},
		controls: {
			desktop: { en: 'WASD / Arrows to explore · E interact · F attack', zh: 'WASD / 方向键探索 · E 交互 · F 攻击' },
			touch: { en: 'Use the virtual D-pad and action buttons', zh: '使用虚拟方向键与动作按键' },
		},
		packages: ['gameloop', 'tilemap', 'scene', 'input', 'sound'],
		sourceUrl: `${REPO}/tree/main/examples/cryptquest`,
	},
	{
		id: 'starburst',
		title: 'Starburst',
		orientation: 'landscape',
		genre: { en: 'Arcade Shooter', zh: '街机射击' },
		summary: {
			en: 'Twin-stick arena shooter with particle bursts, enemy waves, screen shake and layered sound effects.',
			zh: '竞技场弹幕射击示例，包含粒子爆发、波次敌人、震屏效果与分层音效。',
		},
		controls: {
			desktop: { en: 'WASD / Arrows to fly · Mouse or Space to fire', zh: 'WASD / 方向键飞行 · 鼠标或空格射击' },
			touch: { en: 'Touch and drag to pilot and fire', zh: '触摸拖动控制飞行与射击' },
		},
		packages: ['gameloop', 'particles', 'bullets', 'postfx', 'sound'],
		sourceUrl: `${REPO}/tree/main/examples/starburst`,
	},
	{
		id: 'fountain',
		title: 'Fountain',
		orientation: 'landscape',
		genre: { en: 'Particles', zh: '粒子系统' },
		summary: {
			en: 'Real-time particle emitter playground showcasing batched emitters, gravity, color ramps and blending.',
			zh: '实时粒子发射器演示，展示批量发射、重力模拟、色彩渐变与混合模式。',
		},
		controls: {
			desktop: { en: 'Click or drag across the canvas to spawn bursts', zh: '点击或拖动画布交互触发粒子' },
			touch: { en: 'Tap or drag on the canvas to interact', zh: '点按或拖动画布交互' },
		},
		packages: ['gameloop', 'particles', 'sprite'],
		sourceUrl: `${REPO}/tree/main/examples/fountain`,
	},
	{
		id: 'lantern3d',
		title: 'Lantern 3D',
		orientation: 'landscape',
		genre: { en: '3D Scene', zh: '3D 场景' },
		summary: {
			en: 'Interactive 3D scene with orbit camera, dynamic lighting, native HUD and 2D ↔ 3D scene switching.',
			zh: '交互式 3D 场景示例，包含轨道相机、动态光照、原生 HUD 与 2D ↔ 3D 切换。',
		},
		controls: {
			desktop: { en: 'Drag to orbit camera · Scroll to zoom · Toggle 2D / 3D HUD', zh: '拖拽旋转轨道相机 · 滚轮缩放 · 切换 2D / 3D 视角' },
			touch: { en: 'Drag to orbit · Use HUD controls to switch views', zh: '拖动旋转视角 · 使用 HUD 控件切换视图' },
		},
		packages: ['scene3d', 'render3d', 'math3d', 'input', 'sound'],
		sourceUrl: `${REPO}/tree/main/examples/lantern3d`,
	},
];
