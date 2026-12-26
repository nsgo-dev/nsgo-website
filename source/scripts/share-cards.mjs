// Draws the 1200x630 PNG share cards that X, Telegram, Discord and other link
// previews show for every product on nsgo.dev: one card per language each
// product localizes, written into source/products/<id>/public/share/<lang>.png.
// Needs Bun and Google Chrome.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../site.config.ts';
import { locales } from '../src/kit/locales.ts';
import { languagesOf, localize, productPrefix } from '../src/kit/resolve.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WIDTH = 1200;
const HEIGHT = 630;

if (!existsSync(chrome)) {
	throw new Error(`Google Chrome not found at ${chrome}; set CHROME to override`);
}

const MIME = {
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.gif': 'image/gif',
};

const dataUriCache = new Map();
function dataUri(relPath) {
	const abs = path.resolve(root, relPath);
	if (dataUriCache.has(abs)) return dataUriCache.get(abs);
	const mime = MIME[path.extname(abs).toLowerCase()] ?? 'application/octet-stream';
	const uri = `data:${mime};base64,${readFileSync(abs).toString('base64')}`;
	dataUriCache.set(abs, uri);
	return uri;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Languages a product provides localized home headlines for, in site order. */
function productLanguages(product, siteLangs) {
	if (!product.home || typeof product.home !== 'object') return [siteLangs[0]];
	const headline = product.home.headline;
	if (!headline || Array.isArray(headline) || typeof headline !== 'object') return [siteLangs[0]];
	const defined = siteLangs.filter((lang) => lang in headline);
	return defined.length ? defined : [siteLangs[0]];
}

/** Initial headline font size before auto-fitting each line to the copy column width. */
function headlineFontSize(cjk) {
	return cjk ? 54 : 56;
}

/** Per-product theme palette, icon, domain label, chips and visual showcase. */
const themes = {
	nsgo: {
		icon: './products/nsgo/public/icon.png',
		urlLabel: 'nsgo.dev',
		accent: '#007aff',
		accentSoft: 'rgba(0, 122, 255, 0.09)',
		accentBorder: 'rgba(0, 122, 255, 0.22)',
		gradient: 'linear-gradient(100deg, #007aff 10%, #7c3aed 92%)',
		glow1: 'rgba(0, 122, 255, 0.16)',
		glow2: 'rgba(124, 58, 237, 0.11)',
		chips: () => ['Go', 'iOS · Android', 'macOS · Windows · Linux', 'Web'],
		visual: (lang) => {
			const assetLang = lang === 'zh' ? 'zh' : 'en';
			const desktop = dataUri(`./products/nsgo/assets/screens/desktop-${assetLang}-light.jpg`);
			const phone = dataUri(`./products/nsgo/assets/screens/phone-${assetLang}-light.jpg`);
			return `
				<div class="v-nsgo">
					<div class="win v-nsgo__desktop">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">NSGo Gallery</div>
						</div>
						<div class="v-nsgo__screen">
							<img src="${desktop}" alt="">
						</div>
					</div>
					<div class="v-nsgo__phone">
						<div class="v-nsgo__notch"></div>
						<img src="${phone}" alt="">
					</div>
					<div class="v-nsgo__code">
						<div class="v-nsgo__code-bar">
							<span class="v-nsgo__go-dot"></span>
							<b>main.go</b>
						</div>
						<pre><span class="tk-k">return</span> base.<span class="tk-t">Button</span>{
  Label: <span class="tk-s">"Press me"</span>,
  OnPress: <span class="tk-k">func</span>(core.<span class="tk-t">PressEvent</span>) {
    count.<span class="tk-f">Update</span>(<span class="tk-k">func</span>(n <span class="tk-k">int</span>) <span class="tk-k">int</span> { <span class="tk-k">return</span> n + <span class="tk-c">1</span> })
  },
}</pre>
					</div>
				</div>
			`;
		},
	},
	game: {
		icon: './products/game/assets/logo.png',
		urlLabel: 'nsgo.dev/game',
		accent: '#007aff',
		accentSoft: 'rgba(0, 122, 255, 0.09)',
		accentBorder: 'rgba(0, 122, 255, 0.22)',
		gradient: 'linear-gradient(100deg, #007aff 6%, #4f46e5 56%, #06b6d4 100%)',
		glow1: 'rgba(0, 122, 255, 0.16)',
		glow2: 'rgba(79, 70, 229, 0.12)',
		chips: (lang) =>
			lang === 'zh'
				? ['纯 Go', '2D & 3D', '60 Hz 循环', '六端构建']
				: ['Pure Go', '2D & 3D', '60 Hz Loop', '6 Targets'],
		visual: (lang) => {
			const zh = lang === 'zh';
			const mainImg = dataUri('./products/game/assets/media/caverun.webp');
			const threeDImg = dataUri('./products/game/assets/media/lantern3d.webp');
			const gemImg = dataUri('./products/game/assets/media/slidegem.webp');
			return `
				<div class="v-game">
					<div class="win v-game__main">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">Cave Run · 60 Hz · Canvas</div>
						</div>
						<div class="v-game__viewport">
							<img class="is-pixel" src="${mainImg}" alt="">
							<div class="v-game__hud">
								<span class="v-game__badge"><i></i>${zh ? '原生 NSGo HUD' : 'Native NSGo HUD'}</span>
								<span class="v-game__badge is-mono">60 FPS</span>
							</div>
						</div>
					</div>
					<div class="win v-game__sub v-game__sub--3d">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">Lantern 3D</div>
						</div>
						<img src="${threeDImg}" alt="">
					</div>
					<div class="v-game__phone">
						<div class="v-game__notch"></div>
						<img src="${gemImg}" alt="">
					</div>
				</div>
			`;
		},
	},
	tsx: {
		icon: './products/tsx/assets/logo.png',
		urlLabel: 'nsgo.dev/tsx',
		accent: '#2563eb',
		accentSoft: 'rgba(37, 99, 235, 0.09)',
		accentBorder: 'rgba(37, 99, 235, 0.22)',
		gradient: 'linear-gradient(100deg, #2563eb 6%, #7c3aed 58%, #0891b2 100%)',
		glow1: 'rgba(99, 102, 241, 0.16)',
		glow2: 'rgba(6, 182, 212, 0.14)',
		chips: (lang) =>
			lang === 'zh'
				? ['TSX · Tailwind', '原生视图', '无需 Node', '签名 OTA']
				: ['TSX · Tailwind', 'Native views', 'No Node', 'Signed OTA'],
		visual: (lang) => {
			const zh = lang === 'zh';
			return `
				<div class="v-tsx">
					<div class="win v-tsx__code">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">App.tsx</div>
						</div>
						<pre><span class="ln"> 1</span><span class="tk-k">import</span> { mount, signal, Text, View } <span class="tk-k">from</span> <span class="tk-s">"nsgo"</span>;
<span class="ln"> 2</span>
<span class="ln"> 3</span><span class="tk-k">function</span> <span class="tk-f">App</span>() {
<span class="ln"> 4</span>  <span class="tk-k">const</span> count = <span class="tk-f">signal</span>(<span class="tk-c">0</span>);
<span class="ln"> 5</span>  <span class="tk-k">return</span> (
<span class="ln"> 6</span>    &lt;<span class="tk-t">View</span> <span class="tk-a">class</span>=<span class="tk-s">"gap-3 p-6"</span>
<span class="ln"> 7</span>      <span class="tk-a">onPress</span>={() =&gt; count.<span class="tk-f">update</span>((n) =&gt; n + <span class="tk-c">1</span>)}&gt;
<span class="ln"> 8</span>      &lt;<span class="tk-t">Text</span> <span class="tk-a">class</span>=<span class="tk-s">"text-lg font-bold"</span>&gt;
<span class="ln"> 9</span>        Pressed {count()} times
<span class="ln">10</span>      &lt;/<span class="tk-t">Text</span>&gt;
<span class="ln">11</span>    &lt;/<span class="tk-t">View</span>&gt;
<span class="ln">12</span>  );
<span class="ln">13</span>}
<span class="ln">14</span>
<span class="ln">15</span><span class="tk-f">mount</span>(App);</pre>
					</div>
					<div class="v-tsx__device">
						<div class="v-tsx__badge">${zh ? '原生视图' : 'Native view'}</div>
						<div class="v-tsx__device-top"><span></span></div>
						<div class="v-tsx__surface">
							<div class="v-tsx__counter">3</div>
							<div class="v-tsx__label">Pressed 3 times</div>
							<div class="v-tsx__btn">${zh ? '按一下' : 'Press me'}</div>
						</div>
					</div>
				</div>
			`;
		},
	},
	media: {
		icon: './products/media/assets/logo.png',
		urlLabel: 'nsgo.dev/media',
		accent: '#ea580c',
		accentSoft: 'rgba(234, 88, 12, 0.09)',
		accentBorder: 'rgba(234, 88, 12, 0.22)',
		gradient: 'linear-gradient(100deg, #ea580c 6%, #db2777 52%, #7c3aed 96%)',
		glow1: 'rgba(249, 115, 22, 0.14)',
		glow2: 'rgba(124, 58, 237, 0.13)',
		chips: (lang) =>
			lang === 'zh'
				? ['NSGo Player', '插件扩展', 'FFmpeg · 无 cgo', 'HLS · DASH']
				: ['NSGo Player', 'Plugins', 'FFmpeg · No cgo', 'HLS · DASH'],
		visual: (lang) => {
			const zh = lang === 'zh';
			const w = zh
				? {
						local: '本地文件',
						home: '首页',
						search: '搜索',
						plugin: 'Demo',
						popular: '热门',
						folder: '影片',
						folders: ['旅行', '演唱会'],
						videos: [
							{ title: '傍晚的山丘', time: '12:48' },
							{ title: '港口的早晨', time: '8:05' },
							{ title: '城市灯火', time: '1:42:10' },
							{ title: '春天的田野', time: '24:31' },
						],
						core: '内核绘制',
						app: '应用绘制',
						cue: '字幕以 cue 的形式交给应用。',
					}
				: {
						local: 'Local Files',
						home: 'Home',
						search: 'Search',
						plugin: 'Demo',
						popular: 'Popular',
						folder: 'Movies',
						folders: ['Travel', 'Concerts'],
						videos: [
							{ title: 'Evening Hills', time: '12:48' },
							{ title: 'Harbor Morning', time: '8:05' },
							{ title: 'City Lights', time: '1:42:10' },
							{ title: 'Spring Fields', time: '24:31' },
						],
						core: 'The core draws',
						app: 'Your app draws',
						cue: 'Subtitles reach the app as cues.',
					};
			const skies = [
				'linear-gradient(160deg, #1e3a8a, #6d28d9 55%, #f97316)',
				'linear-gradient(160deg, #0f766e, #0ea5e9 60%, #bae6fd)',
				'linear-gradient(160deg, #111827, #312e81 50%, #db2777)',
				'linear-gradient(160deg, #064e3b, #65a30d 60%, #fde68a)',
			];
			const folderSvg =
				'<svg viewBox="0 0 24 24"><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/></svg>';
			return `
				<div class="v-media">
					<div class="win v-media__app">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">NSGo Player</div>
						</div>
						<div class="v-media__body">
							<div class="v-media__side">
								<span class="v-media__group">${esc(w.local)}</span>
								<span class="v-media__item is-active">${esc(w.home)}</span>
								<span class="v-media__item">${esc(w.search)}</span>
								<span class="v-media__group">${esc(w.plugin)}</span>
								<span class="v-media__item">${esc(w.home)}</span>
								<span class="v-media__item">${esc(w.popular)}</span>
							</div>
							<div class="v-media__page">
								<div class="v-media__title">${esc(w.folder)}</div>
								<div class="v-media__grid">
									${w.folders
										.map(
											(name) => `
										<div class="v-media__card">
											<div class="v-media__thumb is-folder">${folderSvg}</div>
											<div class="v-media__name">${esc(name)}</div>
										</div>`,
										)
										.join('')}
									${w.videos
										.map(
											(v, i) => `
										<div class="v-media__card">
											<div class="v-media__thumb" style="background:${skies[i]}">
												<span class="v-media__hill"></span>
												<span class="v-media__time">${esc(v.time)}</span>
											</div>
											<div class="v-media__name">${esc(v.title)}</div>
										</div>`,
										)
										.join('')}
								</div>
							</div>
						</div>
					</div>
					<div class="win v-media__player">
						<div class="v-media__picture">
							<div class="v-media__scene">
								<span class="v-media__sun"></span>
								<span class="v-media__mtn is-far"></span>
								<span class="v-media__mtn is-near"></span>
							</div>
							<span class="v-media__tag is-core">${esc(w.core)}</span>
							<div class="v-media__layer">
								<span class="v-media__tag is-app">${esc(w.app)}</span>
								<p class="v-media__cue">${esc(w.cue)}</p>
								<div class="v-media__controls">
									<span class="v-media__play">
										<svg viewBox="0 0 24 24" width="12" height="12"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>
									</span>
									<span class="v-media__track">
										<span class="is-buf"></span>
										<span class="is-played"></span>
									</span>
									<span class="v-media__vol">
										<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
											<path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>
										</svg>
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			`;
		},
	},
	rich: {
		icon: './products/rich/assets/logo.png',
		urlLabel: 'nsgo.dev/rich',
		accent: '#ea580c',
		accentSoft: 'rgba(234, 88, 12, 0.09)',
		accentBorder: 'rgba(234, 88, 12, 0.24)',
		gradient: 'linear-gradient(100deg, #ea580c 8%, #f59e0b 54%, #e11d48 100%)',
		glow1: 'rgba(249, 115, 22, 0.16)',
		glow2: 'rgba(245, 158, 11, 0.13)',
		chips: (lang) =>
			lang === 'zh'
				? ['TeX · Typst', 'Mermaid', '流式输出', 'Go · TSX']
				: ['TeX · Typst', 'Mermaid', 'Streaming', 'Go · TSX'],
		visual: (lang) => {
			const zh = lang === 'zh';
			const w = zh
				? {
						ask: '一元二次方程怎么解？什么时候有实根？',
						before: '方程',
						after: '的根是',
						then: '判别式不为负时，根是实数：',
						start: 'Δ = b² − 4ac',
						test: 'Δ ≥ 0？',
						yes: '两个实根',
						no: '复数根',
					}
				: {
						ask: 'How do I solve a quadratic, and when are its roots real?',
						before: 'The roots of',
						after: 'are',
						then: 'They are real when the discriminant is not negative:',
						start: 'Δ = b² − 4ac',
						test: 'Δ ≥ 0?',
						yes: 'Two real roots',
						no: 'Complex roots',
					};
			return `
				<div class="v-rich">
					<div class="win v-rich__win">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">TextView · rich.Plugins()</div>
						</div>
						<div class="v-rich__chat">
							<div class="v-rich__ask">${esc(w.ask)}</div>
							<div class="v-rich__reply">
								<p class="v-rich__line">
									${esc(w.before)}
									<math><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi><mo>=</mo><mn>0</mn></math>
									${esc(w.after)}
								</p>
								<div class="v-rich__formula-box">
									<math display="block" class="v-rich__display">
										<mi>x</mi><mo>=</mo>
										<mfrac>
											<mrow>
												<mo>−</mo><mi>b</mi><mo>±</mo>
												<msqrt><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi></msqrt>
											</mrow>
											<mrow><mn>2</mn><mi>a</mi></mrow>
										</mfrac>
									</math>
								</div>
								<p class="v-rich__line">${esc(w.then)}</p>
								<div class="v-rich__chart-box">
									<svg class="v-rich__chart" viewBox="0 0 340 124">
										<defs>
											<marker id="rich-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
												<path d="M0 0 8 4 0 8z" fill="#64748b" />
											</marker>
										</defs>
										<g fill="none" stroke="#94a3b8" stroke-width="1.5">
											<path d="M170 32v14" marker-end="url(#rich-arr)" />
											<path d="M128 69H78v17" marker-end="url(#rich-arr)" />
											<path d="M212 69h50v17" marker-end="url(#rich-arr)" />
										</g>
										<rect x="110" y="4" width="120" height="28" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.25" />
										<text x="170" y="22" class="rc-txt">${esc(w.start)}</text>
										<path d="M170 48 212 69 170 90 128 69z" fill="rgba(234, 88, 12, 0.10)" stroke="#ea580c" stroke-width="1.4" />
										<text x="170" y="73" class="rc-txt is-accent">${esc(w.test)}</text>
										<rect x="14" y="89" width="128" height="28" rx="14" fill="rgba(22, 163, 74, 0.11)" stroke="#16a34a" stroke-width="1.3" />
										<text x="78" y="107" class="rc-txt is-yes">${esc(w.yes)}</text>
										<rect x="198" y="89" width="128" height="28" rx="14" fill="rgba(225, 29, 72, 0.10)" stroke="#e11d48" stroke-width="1.3" />
										<text x="262" y="107" class="rc-txt is-no">${esc(w.no)}</text>
									</svg>
								</div>
							</div>
						</div>
					</div>
				</div>
			`;
		},
	},
	agio: {
		icon: './products/agio/assets/logo.png',
		urlLabel: 'nsgo.dev/agio',
		accent: '#0a7cff',
		accentSoft: 'rgba(10, 124, 255, 0.09)',
		accentBorder: 'rgba(10, 124, 255, 0.22)',
		gradient: 'linear-gradient(100deg, #0a7cff 6%, #0060d1 50%, #5b5ee0 96%)',
		glow1: 'rgba(10, 124, 255, 0.16)',
		glow2: 'rgba(91, 94, 224, 0.12)',
		chips: (lang) =>
			lang === 'zh'
				? ['Go 模块', '桌面应用', 'macOS · Windows · Linux']
				: ['Go module', 'Desktop app', 'macOS · Windows · Linux'],
		visual: (lang) => appShots('agio', lang === 'zh' ? 'zh' : 'en', 'app', 'detail'),
	},
	scenra: {
		icon: './products/scenra/assets/logo.png',
		urlLabel: 'nsgo.dev/scenra',
		accent: '#5b5ee0',
		accentSoft: 'rgba(91, 94, 224, 0.09)',
		accentBorder: 'rgba(91, 94, 224, 0.22)',
		gradient: 'linear-gradient(100deg, #5b5ee0 6%, #4340c4 50%, #c2417d 96%)',
		glow1: 'rgba(91, 94, 224, 0.16)',
		glow2: 'rgba(194, 65, 125, 0.11)',
		chips: (lang) =>
			lang === 'zh'
				? ['AI 助手', '.scenra', 'macOS · Windows · Linux']
				: ['AI assistant', '.scenra', 'macOS · Windows · Linux'],
		visual: (lang) => appShots('scenra', lang === 'zh' ? 'zh' : 'en', 'app', 'flow'),
	},
	kiln: {
		icon: './products/kiln/assets/logo.png',
		urlLabel: 'nsgo.dev/kiln',
		accent: '#c2410c',
		accentSoft: 'rgba(234, 88, 12, 0.09)',
		accentBorder: 'rgba(234, 88, 12, 0.24)',
		gradient: 'linear-gradient(100deg, #ea580c 6%, #c2410c 50%, #be123c 96%)',
		glow1: 'rgba(234, 88, 12, 0.16)',
		glow2: 'rgba(190, 18, 60, 0.1)',
		chips: (lang) => (lang === 'zh' ? ['命令行', 'MCP', 'Go 库'] : ['CLI', 'MCP', 'Go library']),
		// kiln-preview's window, and over its corner the pelican GIF's first frame.
		visual: () => `
			<div class="v-app">
				<img class="v-app__main" src="${dataUri('./products/kiln/assets/preview-pelican.webp')}" alt="">
				<img class="v-app__sub" src="${dataUri('./products/kiln/assets/pelican.gif')}" alt="">
			</div>
		`,
	},
	hando: {
		icon: './products/hando/assets/logo.png',
		urlLabel: 'nsgo.dev/hando',
		accent: '#0f7a55',
		accentSoft: 'rgba(22, 163, 106, 0.09)',
		accentBorder: 'rgba(22, 163, 106, 0.24)',
		gradient: 'linear-gradient(100deg, #16a36a 6%, #0f7a55 50%, #0e7490 96%)',
		glow1: 'rgba(22, 163, 106, 0.16)',
		glow2: 'rgba(14, 116, 144, 0.11)',
		chips: (lang) => (lang === 'zh' ? ['兼容 LocalSend', '五个平台', '免费开源'] : ['LocalSend compatible', 'Five platforms', 'Free and open source']),
		// The macOS window, and the iPhone app in a bezel over its corner.
		visual: (lang) => {
			const l = lang === 'zh' ? 'zh' : 'en';
			return `
				<div class="v-hando">
					<img class="v-hando__mac" src="${dataUri(`./products/hando/assets/screens/macos-${l}.webp`)}" alt="">
					<div class="v-hando__phone"><img src="${dataUri(`./products/hando/assets/screens/ios-${l}.webp`)}" alt=""></div>
				</div>
			`;
		},
	},
	pet: {
		icon: './products/pet/assets/logo.png',
		urlLabel: 'nsgo.dev/pet',
		accent: '#2563eb',
		accentSoft: 'rgba(37, 99, 235, 0.09)',
		accentBorder: 'rgba(37, 99, 235, 0.22)',
		gradient: 'linear-gradient(100deg, #2563eb 6%, #4f6ef7 50%, #db2777 96%)',
		glow1: 'rgba(37, 99, 235, 0.15)',
		glow2: 'rgba(219, 39, 119, 0.12)',
		chips: (lang) => (lang === 'zh' ? ['macOS · Linux', '11 只宠物', '宠物引擎'] : ['macOS · Linux', '11 pets', 'Pet engine']),
		// NSGo-chan's six poses from the README, a tile each.
		visual: () => `
			<div class="v-pet">
				${[0, 1, 2, 3, 4, 5].map((i) => `<div class="v-pet__tile" style="background-image: url(${dataUri('./products/pet/assets/poses.webp')}); background-position: ${-(i * 180 + 6)}px 70%"></div>`).join('')}
			</div>
		`,
	},
	onegit: {
		icon: './products/onegit/assets/logo.png',
		urlLabel: 'nsgo.dev/onegit',
		accent: '#1f7a6a',
		accentSoft: 'rgba(42, 151, 132, 0.09)',
		accentBorder: 'rgba(42, 151, 132, 0.24)',
		gradient: 'linear-gradient(100deg, #1f8a78 6%, #2a9784 50%, #d65f3c 96%)',
		glow1: 'rgba(42, 151, 132, 0.16)',
		glow2: 'rgba(214, 95, 60, 0.11)',
		chips: (lang) => (lang === 'zh' ? ['Worktree', '多仓库', '免费开源'] : ['Worktrees', 'Many repositories', 'Free and open source']),
		// The README's screenshot: a project's commit graph with a menu open.
		visual: () => `
			<div class="v-onegit">
				<img src="${dataUri('./products/onegit/assets/screenshot.webp')}" alt="">
			</div>
		`,
	},
	ui: {
		icon: './products/ui/assets/logo.png',
		urlLabel: 'nsgo.dev/ui',
		accent: '#0f766e',
		accentSoft: 'rgba(13, 148, 136, 0.09)',
		accentBorder: 'rgba(13, 148, 136, 0.24)',
		gradient: 'linear-gradient(100deg, #0d9488 6%, #0f766e 55%, #047857 100%)',
		glow1: 'rgba(13, 148, 136, 0.16)',
		glow2: 'rgba(16, 185, 129, 0.12)',
		chips: (lang) =>
			lang === 'zh'
				? ['无头组件', 'Agent 桥接', 'WAI-ARIA 契约', '零额外依赖']
				: ['Headless UI', 'Agent Bridge', 'WAI-ARIA', 'Zero extra deps'],
		visual: (lang) => {
			const zh = lang === 'zh';
			return `
				<div class="v-ui">
					<div class="win v-ui__win">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">pkg/nsgoui · pkg/agent</div>
						</div>
						<div class="v-ui__body">
							<div class="v-ui__controls">
								<div class="v-ui__sec-head">
									<span>${zh ? '区块 · Profile' : 'Section · Profile'}</span>
									<span class="v-ui__badge">WAI-ARIA</span>
								</div>
								<div class="v-ui__field">
									<div class="v-ui__label">${zh ? '邮箱' : 'Email'}</div>
									<div class="v-ui__input is-focus">grace@example.com<i></i></div>
								</div>
								<div class="v-ui__field">
									<div class="v-ui__label">
										<span>${zh ? 'API 令牌' : 'API token'}</span>
										<span class="v-ui__tag-secret">Secret</span>
									</div>
									<div class="v-ui__input">••••••••••••••••</div>
								</div>
								<div class="v-ui__switch-row">
									<span>${zh ? '自动展开折叠面板' : 'Auto-reveal containers'}</span>
									<span class="v-ui__switch"><i></i></span>
								</div>
							</div>
							<div class="v-ui__agent">
								<div class="v-ui__agent-head">
									<span class="v-ui__dot"></span>
									<span>agent.Bridge · MCP</span>
								</div>
								<div class="v-ui__tree">
									<div class="v-ui__node is-active">
										<span class="v-ui__ref">Profile &gt; Email</span>
										<span class="v-ui__val">"grace@example.com"</span>
									</div>
									<div class="v-ui__node">
										<span class="v-ui__ref">API token</span>
										<span class="v-ui__redacted">[redacted]</span>
									</div>
									<div class="v-ui__step">
										<span class="v-ui__cmd">ui_act</span>
										<span>setValue · ok</span>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div class="v-ui__pill-card">
						<span class="v-ui__check">✓</span>
						<span>${zh ? 'CheckPattern · CheckRTL · CheckAgentReady 全部通过' : 'CheckPattern · CheckRTL · CheckAgentReady passed'}</span>
					</div>
				</div>
			`;
		},
	},
	stage: {
		icon: './products/stage/assets/logo.png',
		urlLabel: 'nsgo.dev/stage',
		accent: '#be185d',
		accentSoft: 'rgba(219, 39, 119, 0.09)',
		accentBorder: 'rgba(219, 39, 119, 0.24)',
		gradient: 'linear-gradient(100deg, #db2777 6%, #7c3aed 54%, #0284c7 100%)',
		glow1: 'rgba(219, 39, 119, 0.16)',
		glow2: 'rgba(124, 58, 237, 0.14)',
		chips: (lang) =>
			lang === 'zh'
				? ['motion 视频', 'audio 音乐', 'stage3d 3D', 'Agent 技能']
				: ['motion', 'audio', 'stage3d', 'Agent skill'],
		visual: (lang) => {
			const zh = lang === 'zh';
			return `
				<div class="v-stage">
					<div class="win v-stage__studio">
						<div class="win__bar v-stage__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill v-stage__pill">1920×1080 · 30 fps · Bar 4</div>
							<div class="v-stage__tc">00:03:00</div>
						</div>
						<div class="v-stage__viewport">
							<div class="v-stage__orb"></div>
							<div class="v-stage__ring"></div>
							<div class="v-stage__frame-copy">
								<span class="v-stage__kicker">motion.Composition</span>
								<div class="v-stage__title">${zh ? '画面与乐谱同频' : 'Frame &amp; Score'}</div>
								<div class="v-stage__sub">f.Spring · stage3d.Orbit · audio.Sheet</div>
							</div>
							<div class="v-stage__bars">
								<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
							</div>
						</div>
						<div class="v-stage__timeline">
							<div class="v-stage__playhead"></div>
							<div class="v-stage__track">
								<span class="v-stage__tlabel">motion</span>
								<div class="v-stage__lane">
									<span class="v-stage__clip is-pink" style="left:2%;width:38%">Intro</span>
									<span class="v-stage__clip is-pink" style="left:42%;width:54%">Showcase</span>
								</div>
							</div>
							<div class="v-stage__track">
								<span class="v-stage__tlabel">audio</span>
								<div class="v-stage__lane">
									<span class="v-stage__clip is-violet" style="left:2%;width:94%">A Minor · Piano &amp; Strings · 80 BPM</span>
								</div>
							</div>
							<div class="v-stage__track">
								<span class="v-stage__tlabel">stage3d</span>
								<div class="v-stage__lane">
									<span class="v-stage__clip is-sky" style="left:26%;width:66%">Kiln · Orbit 360°</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			`;
		},
	},
	'setup-nsgo': {
		icon: './products/setup-nsgo/assets/logo.svg',
		urlLabel: 'nsgo.dev/setup-nsgo',
		accent: '#2563eb',
		accentSoft: 'rgba(37, 99, 235, 0.09)',
		accentBorder: 'rgba(37, 99, 235, 0.22)',
		gradient: 'linear-gradient(100deg, #2563eb 6%, #0057d9 50%, #0891b2 96%)',
		glow1: 'rgba(37, 99, 235, 0.16)',
		glow2: 'rgba(8, 145, 178, 0.12)',
		chips: (lang) => (lang === 'zh' ? ['GitHub Action', 'Linux · macOS · Windows', '零依赖'] : ['GitHub Action', 'Linux · macOS · Windows', 'Zero dependencies']),
		// The README's typical workflow, setup-nsgo's step marked.
		visual: () => `
			<div class="v-setup">
				<div class="win v-setup__code">
					<div class="win__bar">
						<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
						<div class="win__pill">.github/workflows/ci.yml</div>
					</div>
					<pre><span class="tk-k">steps</span>:
  - <span class="tk-k">uses</span>: <span class="tk-s">actions/checkout@v7</span>
  - <span class="tk-k">uses</span>: <span class="tk-s">actions/setup-go@v7</span>
    <span class="tk-k">with</span>:
      <span class="tk-k">go-version-file</span>: <span class="tk-s">go.mod</span>
<span class="v-setup__ours">  - <span class="tk-k">uses</span>: <span class="tk-s">nsgo-dev/setup-nsgo@v1</span>
    <span class="tk-k">with</span>:
      <span class="tk-k">version</span>: <span class="tk-s">go.mod</span>
      <span class="tk-k">fetch</span>: <span class="tk-s">linux, macos, windows</span>
</span>  - <span class="tk-k">run</span>: <span class="tk-f">nsgo check</span>
  - <span class="tk-k">run</span>: <span class="tk-f">nsgo test</span>
  - <span class="tk-k">run</span>: <span class="tk-f">nsgo build</span></pre>
				</div>
			</div>
		`,
	},
	remote: {
		icon: './products/remote/assets/logo.png',
		urlLabel: 'nsgo.dev/remote',
		accent: '#ea580c',
		accentSoft: 'rgba(234, 88, 12, 0.09)',
		accentBorder: 'rgba(234, 88, 12, 0.24)',
		gradient: 'linear-gradient(100deg, #ea580c 6%, #c84b0a 56%, #be123c 100%)',
		glow1: 'rgba(255, 122, 47, 0.16)',
		glow2: 'rgba(225, 29, 72, 0.11)',
		chips: (lang) =>
			lang === 'zh'
				? ['macOS · Win · Linux · iOS', 'H.264 · HEVC · AV1', '11.8 ms 延迟', '无中继']
				: ['macOS · Win · Linux · iOS', 'H.264 · HEVC · AV1', '11.8 ms latency', 'No relays'],
		visual: (lang) => {
			const zh = lang === 'zh';
			return `
				<div class="v-remote">
					<div class="win v-remote__win">
						<div class="win__bar">
							<span class="dot-r"></span><span class="dot-y"></span><span class="dot-g"></span>
							<div class="win__pill">Mac Studio · 10.0.0.2:47100</div>
						</div>
						<div class="v-remote__canvas">
							<div class="v-remote__bar">
								<span>1920×1080 · 2×</span>
								<span class="v-remote__fit">${zh ? '虚拟显示器 · 无黑边' : 'Virtual display · exact fit'}</span>
							</div>
							<div class="v-remote__grid">
								<div class="v-remote__code">
									<pre><span class="tk-k">h</span> := &amp;<span class="tk-t">host.Host</span>{}
<span class="tk-k">_</span> = h.<span class="tk-f">Start</span>(<span class="tk-s">"10.0.0.2:47100"</span>)

<span class="tk-k">view</span> := client.<span class="tk-t">SessionView</span>{
  Dial: dialVPN,
}</pre>
								</div>
								<div class="v-remote__hud">
									<div><span>${zh ? '延迟' : 'Latency'}</span><b class="is-orange">11.8 ms</b></div>
									<div><span>${zh ? '帧率' : 'FPS'}</span><b>60 fps</b></div>
									<div><span>${zh ? '编码' : 'Codec'}</span><b>HEVC</b></div>
									<div><span>${zh ? '码率' : 'Bit rate'}</span><b>2.7 Mbps</b></div>
									<div><span>${zh ? '丢帧' : 'Dropped'}</span><b>0</b></div>
								</div>
							</div>
						</div>
						<div class="v-remote__lanes">
							<div class="v-remote__lane"><span class="v-remote__rank is-p1">P1</span><b>${zh ? '输入与光标' : 'Input & cursor'}</b><i>${zh ? '最高优先' : 'First'}</i></div>
							<div class="v-remote__lane"><span class="v-remote__rank is-p2">P2</span><b>${zh ? '同步声音' : 'Synced audio'}</b><i>${zh ? '实时' : 'Real-time'}</i></div>
							<div class="v-remote__lane"><span class="v-remote__rank is-p3">P3</span><b>${zh ? '视频画面' : 'Picture'}</b><i>${zh ? '只留最新帧' : 'Drop-to-newest'}</i></div>
							<div class="v-remote__lane"><span class="v-remote__rank is-p4">P4</span><b>${zh ? '剪贴板与文件' : 'Clipboard & files'}</b><i>${zh ? '分块' : 'Chunked'}</i></div>
						</div>
					</div>
				</div>
			`;
		},
	},
	deployer: {
		icon: './products/deployer/assets/logo.png',
		urlLabel: 'nsgo.dev/deployer',
		accent: '#c02453',
		accentSoft: 'rgba(208, 47, 96, 0.08)',
		accentBorder: 'rgba(208, 47, 96, 0.24)',
		gradient: 'linear-gradient(100deg, #ef6489 0%, #d02f60 48%, #9f1740 100%)',
		glow1: 'rgba(240, 67, 111, 0.15)',
		glow2: 'rgba(159, 23, 64, 0.1)',
		chips: () => ['Kubernetes', 'Fly.io', 'Railway', 'Docker'],
		visual: (lang) => {
			const zh = lang === 'zh';
			const field = (name, old, now, drift = '') =>
				`<div class="v-deployer__field"><span>${name}</span><s>${old}</s><i>→</i><b>${now}</b>${drift && `<em>${drift}</em>`}</div>`;
			return `
				<div class="v-deployer">
					<div class="v-deployer__ghost is-far">2.8.0</div>
					<div class="v-deployer__ghost is-near">2.8.1</div>
					<div class="v-deployer__sheet">
						<h2>${zh ? '部署 web' : 'Deploy web'}</h2>
						<div class="v-deployer__change"><b>${zh ? '更新' : 'Update'}</b>Deployment/web</div>
						${field('spec.replicas', '5', '3', zh ? '外部改动' : 'Changed outside')}
						${field('env[LOG_LEVEL]', 'debug', 'info')}
						${field('image', 'web:2.8.1', 'web:2.9.0')}
						<div class="v-deployer__foot">
							<span>Kubernetes<br>staging</span>
							<b>${zh ? '应用 1 项变更' : 'Apply 1 change'}</b>
						</div>
					</div>
				</div>
			`;
		},
	},
	cloudflare: {
		icon: './products/cloudflare/assets/logo.png',
		urlLabel: 'nsgo.dev/cloudflare',
		accent: '#5a39d6',
		accentSoft: 'rgba(90, 57, 214, 0.08)',
		accentBorder: 'rgba(90, 57, 214, 0.24)',
		gradient: 'linear-gradient(100deg, #6a45f0 0%, #5433cc 62%, #b7791a 100%)',
		glow1: 'rgba(106, 69, 240, 0.16)',
		glow2: 'rgba(244, 207, 102, 0.2)',
		chips: () => ['macOS · Windows · Linux · iOS', 'Go', 'Apache-2.0'],
		visual: (lang) => {
			const zh = lang === 'zh';
			const rows = [
				['acme-api', 'fetch, scheduled'],
				['auth', 'fetch'],
				['docs-search', 'fetch'],
				['image-resizer', 'fetch'],
				['order-queue', 'queue'],
				['webhooks', 'fetch, email'],
			];
			return `
				<div class="v-cloudflare">
					<div class="v-cloudflare__app">
						<div class="v-cloudflare__side">
							<i>${zh ? '计算' : 'Compute'}</i>
							<b>Workers</b><span>Durable Objects</span><span>Workflows</span><span>Pages</span><span>Queues</span>
							<i>${zh ? '存储' : 'Storage'}</i>
							<span>${zh ? 'R2 对象存储' : 'R2 object storage'}</span><span>D1</span><span>KV</span>
						</div>
						<div class="v-cloudflare__page">
							<h2>Workers</h2>
							${rows.map(([name, on]) => `<div><b>${name}</b><span>${on}</span></div>`).join('')}
						</div>
					</div>
					<code>console.View{Session: s}</code>
				</div>
			`;
		},
	},
	weft: {
		icon: './products/weft/assets/logo.png',
		urlLabel: 'nsgo.dev/weft',
		accent: '#0b7a6e',
		accentSoft: 'rgba(92, 242, 180, 0.2)',
		accentBorder: 'rgba(18, 184, 166, 0.36)',
		gradient: 'linear-gradient(100deg, #0a8f74 0%, #0b7a6e 46%, #171f26 100%)',
		glow1: 'rgba(92, 242, 180, 0.3)',
		glow2: 'rgba(18, 184, 166, 0.14)',
		chips: () => ['macOS · Windows · Linux', 'Lua', 'Go', 'MIT'],
		visual: (lang) => {
			const names = lang === 'zh' ? ['桌面', '手机', '网页'] : ['Desktop', 'Phone', 'Web'];
			const lines = [
				['GET /orders', 200],
				['POST /orders', 201],
				['GET /stock', 200],
				['PUT /stock/7', 200],
				['GET /health', 200],
			];
			// One wave through the gaps between the windows: down before the first and the last, up behind the second.
			const [middle, swing, span] = [212, 23, 194];
			const thread = [-1, 0, 1, 2, 3]
				.map((i) => {
					const [from, way] = [-8 + i * span, i % 2 === 0 ? 1 : -1];
					const [reach, rise, peak] = [span * 0.18, 0.18 * Math.PI * swing * way, middle + swing * way];
					return `${i < 0 ? `M${from},${middle} ` : ''}C${from + reach},${middle + rise} ${from + span / 2 - reach},${peak} ${from + span / 2},${peak} S${from + span - reach},${middle + rise} ${from + span},${middle}`;
				})
				.join(' ');
			const line = `<path d="${thread}" stroke="url(#weft-line)" stroke-width="17"/>`;
			const strands = [-8, 6, 20, 36, 52].map((y, i) => `<path d="M-146,${middle + y - 36} C-122,${middle + y - 36} -108,${middle - 25 + (i - 2) * 3} -78,${middle - 19 + (i - 2) * 3} S-40,${middle - 9 + (i - 2) * 3} -4,${middle + (i - 2) * 3}" stroke="url(#weft-strand)" stroke-width="1.5"/>`).join('');
			return `
				<div class="v-weft">
					<svg viewBox="0 0 566 300">
						<linearGradient id="weft-line" gradientUnits="userSpaceOnUse" x1="-84" x2="640" y1="0" y2="0"><stop stop-color="#4fe6a9" stop-opacity="0"/><stop offset="0.12" stop-color="#4fe6a9"/><stop offset="1" stop-color="#10ab9b"/></linearGradient>
						<linearGradient id="weft-strand" gradientUnits="userSpaceOnUse" x1="-146" x2="-4" y1="0" y2="0"><stop stop-color="#2fcf9f" stop-opacity="0"/><stop offset="0.5" stop-color="#2fcf9f" stop-opacity="0.8"/><stop offset="1" stop-color="#4fe6a9" stop-opacity="0"/></linearGradient>
						${strands}<clipPath id="weft-under"><rect x="186" y="0" width="194" height="300"/></clipPath><g clip-path="url(#weft-under)">${line}</g>
					</svg>
					${names
						.map(
							(name) => `
						<div class="v-weft__pane">
							<b>${name}</b>
							${lines.map(([what, status]) => `<span>${what}<i>${status}</i></span>`).join('')}
						</div>`,
						)
						.join('')}
					<svg class="v-weft__front is-first" viewBox="0 0 566 300">${line}</svg>
					<svg class="v-weft__front is-last" viewBox="0 0 566 300">${line}</svg>
				</div>
			`;
		},
	},
	packsmith: {
		icon: './products/packsmith/assets/logo.png',
		urlLabel: 'nsgo.dev/packsmith',
		accent: '#a84a00',
		accentSoft: 'rgba(255, 158, 61, 0.15)',
		accentBorder: 'rgba(216, 106, 0, 0.3)',
		gradient: 'linear-gradient(100deg, #e07000 0%, #b84a00 100%)',
		glow1: 'rgba(255, 158, 61, 0.24)',
		glow2: 'rgba(255, 122, 26, 0.12)',
		chips: (lang) => (lang === 'zh' ? ['17 套整合包', '223 个插件', '玩家自制项目'] : ['17 packs', '223 addons', 'Fan project']),
		visual: (lang) => {
			const zh = lang === 'zh';
			// Spines as wide as the packs have addons, around a cover without an addon's logo.
			const spine = ([en, name, color, width, height]) =>
				`<span class="v-packs__spine" style="width:${width}px;height:${height}px;background-color:${color}"><b>${zh ? name : en}</b></span>`;
			const before = [
				['Healer', '治疗', '#b93852', 50, 338],
				['Tank', '坦克', '#34597d', 50, 356],
			];
			const after = [
				['Damage', '输出', '#b8500c', 62, 350],
				['Gold', '金币', '#87691a', 56, 330],
				['Everyday', '日常便利', '#1f7468', 62, 360],
			];
			return `
				<div class="v-packs">
					${before.map(spine).join('')}
					<span class="v-packs__cover">
						<img src="${dataUri('./products/packsmith/assets/covers/raid-cover-light.svg')}" alt="">
						<b>${zh ? '团队副本' : 'Raids'}</b>
					</span>
					${after.map(spine).join('')}
				</div>
			`;
		},
	},
};

/** An app's window screenshot with a second one over its corner, both light. */
function appShots(id, lang, main, sub) {
	const shot = (name) => dataUri(`./products/${id}/assets/screens/${name}-light-${lang}.webp`);
	return `
		<div class="v-app">
			<img class="v-app__main" src="${shot(main)}" alt="">
			<img class="v-app__sub" src="${shot(sub)}" alt="">
		</div>
	`;
}

function renderHtml(product, lang, firstLang) {
	const theme = themes[product.id];
	if (!theme) throw new Error(`share-cards: no theme defined for product "${product.id}"`);
	const locale = locales[lang];
	const cjk = 'cjk' in locale;
	const home = localize(product.home, lang, firstLang);
	const headline = home && home.headline ? home.headline : [localize(product.title, lang, firstLang), ''];
	const tagline = product.tagline ? localize(product.tagline, lang, firstLang) : '';
	const iconUri = dataUri(theme.icon);
	const chips = theme.chips(lang);
	const hSize = headlineFontSize(cjk);

	const fontStack =
		lang === 'zh-tw'
			? "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'PingFang TC', 'Hiragino Sans', sans-serif"
			: lang === 'ja'
				? "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'PingFang SC', sans-serif"
				: lang === 'ko'
					? "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', sans-serif"
					: "'SF Pro Display', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', sans-serif";

	return `<!doctype html>
<html lang="${esc(locale.tag)}">
<head>
<meta charset="utf-8">
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body {
	width: ${WIDTH}px;
	height: ${HEIGHT}px;
	overflow: hidden;
	background: #f8fafc;
	color: #0b0d12;
	font-family: ${fontStack};
	-webkit-font-smoothing: antialiased;
	text-rendering: optimizeLegibility;
}
.card {
	position: relative;
	width: ${WIDTH}px;
	height: ${HEIGHT}px;
	overflow: hidden;
	background:
		radial-gradient(620px 440px at 78% 24%, ${theme.glow1}, transparent 70%),
		radial-gradient(520px 380px at 94% 90%, ${theme.glow2}, transparent 72%),
		linear-gradient(135deg, #f8fafc 0%, #ffffff 48%, #f3f6fb 100%);
	box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.06);
}
.card::before {
	content: '';
	position: absolute;
	inset: 0;
	background-image: radial-gradient(circle, rgba(15, 23, 42, 0.085) 1.1px, transparent 1.1px);
	background-size: 24px 24px;
	-webkit-mask-image: radial-gradient(95% 95% at 62% 50%, #000 35%, rgba(0,0,0,0.22) 100%);
	mask-image: radial-gradient(95% 95% at 62% 50%, #000 35%, rgba(0,0,0,0.22) 100%);
	pointer-events: none;
}

/* Left editorial column */
.copy {
	position: absolute;
	left: 64px;
	top: 52px;
	bottom: 52px;
	width: 536px;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	z-index: 2;
}
.brand {
	display: flex;
	align-items: center;
	gap: 14px;
}
.brand__icon {
	width: 54px;
	height: 54px;
	border-radius: 13px;
	flex: none;
	filter: drop-shadow(0 6px 14px rgba(15, 23, 42, 0.13));
}
.brand__name {
	font-size: 30px;
	font-weight: 760;
	letter-spacing: -0.025em;
	color: #0b0d12;
	line-height: 1;
}
.brand__url {
	display: inline-flex;
	align-items: center;
	gap: 7px;
	margin-left: 4px;
	padding: 6px 13px;
	border-radius: 999px;
	background: ${theme.accentSoft};
	border: 1px solid ${theme.accentBorder};
	color: ${theme.accent};
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 14px;
	font-weight: 650;
	letter-spacing: -0.01em;
}
.brand__url i {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	background: ${theme.accent};
}

.hero {
	margin-block: auto;
	padding-block: 14px;
}
h1 {
	font-size: ${hSize}px;
	font-weight: 780;
	line-height: ${cjk ? 1.18 : 1.08};
	letter-spacing: ${cjk ? '-0.015em' : '-0.032em'};
	color: #0b0d12;
}
h1 span {
	display: block;
	width: fit-content;
	white-space: nowrap;
}
h1 span.accent {
	background: ${theme.gradient};
	-webkit-background-clip: text;
	background-clip: text;
	color: transparent;
	padding-bottom: 4px;
}
.tagline {
	margin-top: 18px;
	font-size: ${cjk ? 20 : 20.5}px;
	line-height: 1.48;
	font-weight: 460;
	color: #475569;
	max-width: 500px;
	text-wrap: balance;
	${lang === 'ja' ? 'word-break: auto-phrase;' : ''}
}

.chips {
	display: flex;
	flex-wrap: wrap;
	gap: 9px;
}
.chip {
	display: inline-flex;
	align-items: center;
	gap: 7px;
	padding: 7px 14px;
	border-radius: 999px;
	background: rgba(255, 255, 255, 0.9);
	border: 1px solid rgba(15, 23, 42, 0.10);
	box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
	color: #1e293b;
	font-size: 14.5px;
	font-weight: 600;
	letter-spacing: -0.01em;
	white-space: nowrap;
}
.chip::before {
	content: '';
	width: 6px;
	height: 6px;
	border-radius: 50%;
	background: ${theme.accent};
	opacity: 0.78;
}

/* Right stage */
.stage {
	position: absolute;
	top: 0;
	right: 0;
	bottom: 0;
	width: 590px;
	z-index: 1;
}

/* Shared window chrome */
.win {
	overflow: hidden;
	border-radius: 16px;
	background: #ffffff;
	border: 1px solid rgba(15, 23, 42, 0.11);
	box-shadow:
		0 2px 6px rgba(15, 23, 42, 0.05),
		0 28px 60px -22px rgba(15, 23, 42, 0.24);
}
.win__bar {
	display: flex;
	align-items: center;
	gap: 6px;
	height: 34px;
	padding: 0 13px;
	background: linear-gradient(180deg, #fafbfc, #f3f5f8);
	border-bottom: 1px solid rgba(15, 23, 42, 0.08);
}
.win__bar span {
	width: 9px;
	height: 9px;
	border-radius: 50%;
}
.dot-r { background: #ff5f57; }
.dot-y { background: #febc2e; }
.dot-g { background: #28c840; }
.win__pill {
	margin-left: 8px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11.5px;
	font-weight: 600;
	color: #64748b;
}

/* Syntax colors (One Light) */
.tk-k { color: #a626a4; font-weight: 500; }
.tk-s { color: #50a14f; }
.tk-f { color: #2563eb; }
.tk-t { color: #d9463e; }
.tk-a { color: #986801; }
.tk-c { color: #986801; }

/* ---------- Product 1: NSGo ---------- */
.v-nsgo {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-nsgo__desktop {
	position: absolute;
	top: 52px;
	left: 26px;
	width: 590px;
}
.v-nsgo__screen {
	width: 100%;
	aspect-ratio: 16 / 10;
	background: #fff;
	overflow: hidden;
}
.v-nsgo__screen img {
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: left top;
}
.v-nsgo__phone {
	position: absolute;
	right: 26px;
	bottom: 24px;
	width: 172px;
	padding: 7px;
	border-radius: 30px;
	background: linear-gradient(160deg, #1e222a, #0b0d12);
	box-shadow:
		0 0 0 1px rgba(255, 255, 255, 0.14) inset,
		0 24px 48px -12px rgba(15, 23, 42, 0.42);
	z-index: 3;
}
.v-nsgo__notch {
	position: absolute;
	top: 13px;
	left: 50%;
	transform: translateX(-50%);
	width: 44px;
	height: 11px;
	border-radius: 999px;
	background: #0b0d12;
	z-index: 2;
}
.v-nsgo__phone img {
	display: block;
	width: 100%;
	height: auto;
	border-radius: 23px;
}
.v-nsgo__code {
	position: absolute;
	left: 4px;
	bottom: 40px;
	width: 368px;
	border-radius: 14px;
	background: rgba(255, 255, 255, 0.96);
	border: 1px solid rgba(15, 23, 42, 0.11);
	box-shadow:
		0 2px 6px rgba(15, 23, 42, 0.06),
		0 22px 44px -16px rgba(15, 23, 42, 0.28);
	overflow: hidden;
	z-index: 4;
}
.v-nsgo__code-bar {
	display: flex;
	align-items: center;
	gap: 7px;
	padding: 8px 12px;
	background: #f8fafc;
	border-bottom: 1px solid rgba(15, 23, 42, 0.07);
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11.5px;
	color: #475569;
}
.v-nsgo__go-dot {
	width: 8px;
	height: 8px;
	border-radius: 50%;
	background: #00add8;
}
.v-nsgo__code pre {
	padding: 11px 14px 13px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11px;
	line-height: 1.56;
	color: #1e293b;
}

/* ---------- Product 2: NSGo TSX ---------- */
.v-tsx {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-tsx__code {
	position: absolute;
	top: 50px;
	left: 16px;
	width: 486px;
}
.v-tsx__code pre {
	padding: 16px 18px 20px 14px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 13.5px;
	line-height: 1.66;
	color: #1e293b;
}
.v-tsx__code .ln {
	display: inline-block;
	width: 26px;
	margin-right: 10px;
	text-align: right;
	color: #94a3b8;
	user-select: none;
}
.v-tsx__device {
	position: absolute;
	right: 30px;
	bottom: 36px;
	width: 196px;
	height: 292px;
	padding: 10px;
	border-radius: 30px;
	background: #ffffff;
	border: 1.5px solid rgba(37, 99, 235, 0.28);
	box-shadow:
		0 2px 8px rgba(15, 23, 42, 0.06),
		0 26px 52px -16px rgba(37, 99, 235, 0.28);
	display: flex;
	flex-direction: column;
	z-index: 3;
}
.v-tsx__badge {
	position: absolute;
	top: 0;
	left: 50%;
	transform: translate(-50%, -50%);
	padding: 4px 12px;
	border-radius: 999px;
	background: linear-gradient(100deg, #2563eb, #7c3aed);
	color: #ffffff;
	font-size: 12px;
	font-weight: 650;
	white-space: nowrap;
	box-shadow: 0 6px 16px -4px rgba(37, 99, 235, 0.45);
}
.v-tsx__device-top {
	display: flex;
	justify-content: center;
	padding: 8px 0 10px;
}
.v-tsx__device-top span {
	width: 40px;
	height: 4px;
	border-radius: 999px;
	background: #e2e8f0;
}
.v-tsx__surface {
	flex: 1;
	border-radius: 20px;
	background: linear-gradient(180deg, #f8fafc, #f1f5f9);
	border: 1px solid rgba(15, 23, 42, 0.06);
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 10px;
	padding: 16px;
}
.v-tsx__counter {
	width: 52px;
	height: 52px;
	border-radius: 16px;
	background: rgba(37, 99, 235, 0.11);
	color: #2563eb;
	display: grid;
	place-items: center;
	font-size: 26px;
	font-weight: 760;
	font-variant-numeric: tabular-nums;
}
.v-tsx__label {
	font-size: 15px;
	font-weight: 700;
	color: #0b0d12;
	font-variant-numeric: tabular-nums;
}
.v-tsx__btn {
	margin-top: 6px;
	padding: 8px 20px;
	border-radius: 10px;
	background: linear-gradient(180deg, #3b82f6, #2563eb);
	color: #ffffff;
	font-size: 13px;
	font-weight: 650;
	box-shadow: 0 6px 14px -4px rgba(37, 99, 235, 0.45);
}

/* ---------- Product 3: NSGo Media ---------- */
.v-media {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-media__app {
	position: absolute;
	top: 44px;
	left: 14px;
	width: 492px;
}
.v-media__body {
	display: grid;
	grid-template-columns: 112px 1fr;
	min-height: 274px;
}
.v-media__side {
	display: flex;
	flex-direction: column;
	gap: 2px;
	padding: 10px 8px;
	background: #f8fafc;
	border-right: 1px solid rgba(15, 23, 42, 0.08);
	font-size: 11.5px;
}
.v-media__group {
	margin: 8px 6px 2px;
	font-size: 10px;
	font-weight: 700;
	color: #94a3b8;
	letter-spacing: 0.02em;
}
.v-media__group:first-child { margin-top: 2px; }
.v-media__item {
	padding: 5px 8px;
	border-radius: 7px;
	color: #334155;
	font-weight: 500;
}
.v-media__item.is-active {
	background: rgba(234, 88, 12, 0.11);
	color: #ea580c;
	font-weight: 650;
}
.v-media__page {
	padding: 12px 14px 14px;
}
.v-media__title {
	font-size: 13px;
	font-weight: 700;
	color: #0b0d12;
	margin-bottom: 10px;
}
.v-media__grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 10px 8px;
}
.v-media__card {
	display: flex;
	flex-direction: column;
	gap: 4px;
	min-width: 0;
}
.v-media__thumb {
	position: relative;
	aspect-ratio: 16 / 9;
	border-radius: 7px;
	overflow: hidden;
}
.v-media__thumb.is-folder {
	display: grid;
	place-items: center;
	background: #f1f5f9;
	border: 1px solid #e2e8f0;
	color: #ea580c;
}
.v-media__thumb.is-folder svg {
	width: 20px;
	height: 20px;
	fill: none;
	stroke: currentColor;
	stroke-width: 2;
	stroke-linecap: round;
	stroke-linejoin: round;
}
.v-media__hill {
	position: absolute;
	inset: auto -20% -45%;
	height: 78%;
	border-radius: 50% 50% 0 0;
	background: rgba(10, 11, 13, 0.5);
}
.v-media__time {
	position: absolute;
	right: 4px;
	bottom: 4px;
	padding: 1px 4px;
	border-radius: 4px;
	background: rgba(0, 0, 0, 0.62);
	color: #fff;
	font-size: 8.5px;
	font-weight: 600;
	font-variant-numeric: tabular-nums;
}
.v-media__name {
	font-size: 10.5px;
	color: #334155;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.v-media__player {
	position: absolute;
	right: 26px;
	bottom: 46px;
	width: 416px;
	border-radius: 16px;
	border: 1px solid rgba(255, 255, 255, 0.25);
	box-shadow:
		0 2px 8px rgba(15, 23, 42, 0.12),
		0 28px 56px -14px rgba(15, 23, 42, 0.42);
	z-index: 3;
}
.v-media__picture {
	position: relative;
	aspect-ratio: 16 / 9;
	overflow: hidden;
	background: #0b1220;
}
.v-media__scene {
	position: absolute;
	inset: 0;
	background: linear-gradient(180deg, #1e3a8a 0%, #6d28d9 46%, #f97316 88%, #fdba74 100%);
}
.v-media__sun {
	position: absolute;
	left: 59%;
	top: 38%;
	width: 22%;
	aspect-ratio: 1;
	border-radius: 50%;
	background: radial-gradient(circle, #fff7ed 0 36%, #fdba74 62%, rgba(253, 186, 116, 0) 74%);
}
.v-media__mtn {
	position: absolute;
	left: -20%;
	right: -20%;
	border-radius: 50% 50% 0 0;
}
.v-media__mtn.is-far {
	bottom: -38%;
	height: 72%;
	background: linear-gradient(180deg, #4c1d95, #1e1b4b);
	transform: translateX(-12%);
}
.v-media__mtn.is-near {
	bottom: -52%;
	height: 80%;
	background: linear-gradient(180deg, #1e1b4b, #0b1220);
	transform: translateX(16%);
}
.v-media__tag {
	position: absolute;
	z-index: 2;
	padding: 3px 9px;
	border-radius: 999px;
	font-size: 11px;
	font-weight: 650;
	white-space: nowrap;
}
.v-media__tag.is-core {
	top: 12px;
	left: 12px;
	background: rgba(255, 255, 255, 0.2);
	color: #ffffff;
	backdrop-filter: blur(8px);
}
.v-media__layer {
	position: absolute;
	inset: auto 12px 12px;
	display: grid;
	justify-items: center;
	gap: 8px;
	padding: 22px 10px 10px;
	border: 1.5px dashed rgba(140, 196, 255, 0.88);
	border-radius: 12px;
}
.v-media__tag.is-app {
	top: 0;
	right: 12px;
	transform: translateY(-50%);
	background: #4da3ff;
	color: #0b0d12;
}
.v-media__cue {
	padding: 3px 10px;
	border-radius: 6px;
	background: rgba(0, 0, 0, 0.52);
	color: #ffffff;
	font-size: 12px;
	font-weight: 500;
}
.v-media__controls {
	display: flex;
	align-items: center;
	gap: 9px;
	width: 100%;
	padding: 5px 10px 5px 6px;
	border-radius: 999px;
	background: rgba(10, 11, 13, 0.58);
	color: #ffffff;
	backdrop-filter: blur(10px);
}
.v-media__play {
	display: grid;
	place-items: center;
	width: 24px;
	height: 24px;
	border-radius: 50%;
	background: #ffffff;
	color: #0b0d12;
	flex: none;
}
.v-media__play svg { margin-left: 1.5px; }
.v-media__track {
	position: relative;
	flex: 1;
	height: 4px;
	border-radius: 999px;
	background: rgba(255, 255, 255, 0.24);
	overflow: hidden;
}
.v-media__track span {
	position: absolute;
	inset: 0 auto 0 0;
	border-radius: inherit;
}
.v-media__track .is-buf { width: 72%; background: rgba(255, 255, 255, 0.36); }
.v-media__track .is-played { width: 42%; background: #4da3ff; }
.v-media__vol { display: grid; place-items: center; opacity: 0.88; }

/* ---------- Product 4: NSGo Rich ---------- */
.v-rich {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-rich__win {
	position: absolute;
	top: 50%;
	left: 22px;
	right: 36px;
	transform: translateY(-50%);
}
.v-rich__chat {
	display: flex;
	flex-direction: column;
	gap: 14px;
	padding: 20px 22px 22px;
	font-size: 14.5px;
	line-height: 1.55;
	color: #0f172a;
}
.v-rich__ask {
	align-self: flex-end;
	max-width: 88%;
	padding: 9px 14px;
	border-radius: 16px 16px 4px 16px;
	background: rgba(234, 88, 12, 0.10);
	border: 1px solid rgba(234, 88, 12, 0.16);
	color: #0f172a;
	font-weight: 500;
}
.v-rich__reply {
	display: flex;
	flex-direction: column;
	gap: 11px;
}
.v-rich__line {
	color: #334155;
}
.v-rich__chat math {
	font-family: 'STIX Two Math', 'Cambria Math', serif;
	font-size: 1.08em;
	color: #0b0d12;
}
.v-rich__formula-box {
	padding: 13px 16px;
	border-radius: 12px;
	background: #f8fafc;
	border: 1px solid rgba(15, 23, 42, 0.08);
	display: grid;
	place-items: center;
}
.v-rich__display {
	font-size: 24px !important;
}
.v-rich__chart-box {
	padding: 12px 10px 8px;
	border-radius: 12px;
	background: #f8fafc;
	border: 1px solid rgba(15, 23, 42, 0.08);
	display: grid;
	place-items: center;
}
.v-rich__chart {
	width: 100%;
	max-width: 380px;
	height: auto;
	display: block;
}
.rc-txt {
	font-family: ${fontStack};
	font-size: 12px;
	font-weight: 600;
	fill: #0f172a;
	text-anchor: middle;
}
.rc-txt.is-accent { fill: #c2410c; }
.rc-txt.is-yes { fill: #15803d; }
.rc-txt.is-no { fill: #be123c; }

/* ---- NSGo Game visual ---- */
.v-game {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-game__main {
	position: absolute;
	top: 56px;
	left: 16px;
	width: 468px;
	background: #0b0d13;
}
.v-game__viewport {
	position: relative;
	height: 264px;
	background: #090b10;
	overflow: hidden;
}
.v-game__viewport img {
	width: 100%;
	height: 100%;
	object-fit: cover;
	display: block;
}
.v-game__viewport img.is-pixel {
	image-rendering: pixelated;
}
.v-game__hud {
	position: absolute;
	inset: auto 12px 12px;
	display: flex;
	align-items: center;
	justify-content: space-between;
}
.v-game__badge {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	padding: 4px 10px;
	border-radius: 999px;
	border: 1px solid rgba(255, 255, 255, 0.16);
	background: rgba(11, 13, 18, 0.78);
	color: #f8fafc;
	font-size: 11px;
	font-weight: 600;
}
.v-game__badge i {
	width: 6px;
	height: 6px;
	border-radius: 50%;
	background: #30d158;
	display: block;
}
.v-game__badge.is-mono {
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
}
.v-game__sub--3d {
	position: absolute;
	bottom: 46px;
	left: 28px;
	width: 248px;
	background: #0b0d13;
}
.v-game__sub--3d img {
	display: block;
	width: 100%;
	height: 138px;
	object-fit: cover;
}
.v-game__phone {
	position: absolute;
	right: 26px;
	bottom: 42px;
	width: 196px;
	height: 224px;
	padding: 20px 10px 10px;
	border-radius: 26px;
	background: #141722;
	border: 4px solid #262b3b;
	box-shadow: 0 24px 52px -16px rgba(15, 23, 42, 0.45);
	overflow: hidden;
}
.v-game__notch {
	position: absolute;
	top: 7px;
	left: 50%;
	width: 44px;
	height: 5px;
	transform: translateX(-50%);
	border-radius: 999px;
	background: #2f3548;
}
.v-game__phone img {
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
	border-radius: 14px;
}
/* ---------- Apps: screenshots of their windows ---------- */
.v-app {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-app img {
	position: absolute;
	display: block;
	height: auto;
	border-radius: 14px;
	border: 1px solid rgba(15, 23, 42, 0.1);
	box-shadow:
		0 2px 6px rgba(15, 23, 42, 0.05),
		0 28px 60px -22px rgba(15, 23, 42, 0.3);
}
.v-app__main {
	top: 58px;
	left: 30px;
	width: 640px;
}
.v-app__sub {
	left: 0;
	bottom: 40px;
	width: 330px;
	z-index: 2;
}
/* ---------- Onegit: the README's screenshot ---------- */
.v-onegit {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-onegit img {
	position: absolute;
	top: 156px;
	left: 0;
	width: 560px;
	height: auto;
	border-radius: 10px;
	box-shadow:
		0 0 0 1px rgba(15, 23, 42, 0.1),
		0 28px 60px -22px rgba(15, 23, 42, 0.3);
}
/* ---------- Hando: the macOS window and the iPhone in a bezel ---------- */
.v-hando {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-hando__mac {
	position: absolute;
	top: 104px;
	left: 30px;
	width: 540px;
	height: auto;
	border-radius: 14px;
	box-shadow:
		0 0 0 1px rgba(15, 23, 42, 0.1),
		0 28px 60px -22px rgba(15, 23, 42, 0.3);
}
.v-hando__phone {
	position: absolute;
	left: 0;
	bottom: 34px;
	width: 150px;
	padding: 5px;
	border-radius: 26px;
	background: #16181a;
	box-shadow: 0 28px 60px -22px rgba(15, 23, 42, 0.45);
	z-index: 2;
}
.v-hando__phone img {
	display: block;
	width: 100%;
	border-radius: 21px;
}
/* ---------- nsgo-pet: NSGo-chan's poses ---------- */
.v-pet {
	position: absolute;
	top: 92px;
	left: 24px;
	display: grid;
	grid-template-columns: repeat(3, 168px);
	gap: 14px;
}
.v-pet__tile {
	width: 168px;
	height: 200px;
	border-radius: 20px;
	background-color: #ffffff;
	background-repeat: no-repeat;
	background-size: auto 180px;
	border: 1px solid rgba(15, 23, 42, 0.08);
	box-shadow:
		0 2px 6px rgba(15, 23, 42, 0.04),
		0 24px 48px -24px rgba(37, 99, 235, 0.3);
}
/* ---------- setup-nsgo: the typical workflow ---------- */
.v-setup {
	position: relative;
	width: 100%;
	height: 100%;
}
.v-setup__code {
	position: absolute;
	top: 70px;
	left: 16px;
	width: 520px;
}
.v-setup__code pre {
	margin: 0;
	padding: 16px 20px 20px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 14px;
	line-height: 1.62;
	color: #1e293b;
}
.v-setup__ours {
	display: block;
	margin: 2px -20px;
	padding: 2px 20px;
	box-shadow: inset 3px 0 0 #2563eb;
	background: rgba(37, 99, 235, 0.07);
}

/* NSGo UI: headless controls + semantic agent bridge workbench */
.v-ui {
	position: relative;
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	justify-content: center;
	gap: 14px;
	padding: 44px 42px 44px 12px;
}
.v-ui__win {
	width: 100%;
}
.v-ui__body {
	display: grid;
	grid-template-columns: 1.05fr 0.95fr;
	background: #ffffff;
}
.v-ui__controls {
	padding: 18px;
	border-right: 1px solid rgba(15, 23, 42, 0.08);
	display: flex;
	flex-direction: column;
	gap: 12px;
}
.v-ui__sec-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 12px;
	font-weight: 700;
	color: #0f172a;
}
.v-ui__badge {
	padding: 2px 8px;
	border-radius: 999px;
	background: rgba(13, 148, 136, 0.12);
	color: #0f766e;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 10.5px;
	font-weight: 700;
}
.v-ui__field {
	display: flex;
	flex-direction: column;
	gap: 5px;
}
.v-ui__label {
	display: flex;
	align-items: center;
	justify-content: space-between;
	font-size: 11.5px;
	font-weight: 600;
	color: #475569;
}
.v-ui__tag-secret {
	padding: 1px 6px;
	border-radius: 4px;
	background: rgba(245, 158, 11, 0.14);
	color: #b45309;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 10px;
	font-weight: 700;
}
.v-ui__input {
	display: flex;
	align-items: center;
	height: 34px;
	padding: 0 11px;
	border-radius: 8px;
	border: 1px solid rgba(15, 23, 42, 0.14);
	background: #f8fafc;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 12px;
	color: #0f172a;
}
.v-ui__input.is-focus {
	background: #ffffff;
	border-color: #0d9488;
	box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.14);
}
.v-ui__input i {
	display: inline-block;
	width: 1.5px;
	height: 14px;
	margin-left: 2px;
	background: #0d9488;
}
.v-ui__switch-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 4px;
	font-size: 11.5px;
	font-weight: 550;
	color: #334155;
}
.v-ui__switch {
	width: 34px;
	height: 20px;
	padding: 2px;
	border-radius: 999px;
	background: #0d9488;
	display: inline-flex;
	justify-content: flex-end;
	flex: none;
}
.v-ui__switch i {
	width: 16px;
	height: 16px;
	border-radius: 50%;
	background: #ffffff;
	box-shadow: 0 1px 3px rgba(15, 23, 42, 0.2);
}
.v-ui__agent {
	padding: 18px 16px;
	background: #0f172a;
	color: #e2e8f0;
	display: flex;
	flex-direction: column;
	gap: 12px;
}
.v-ui__agent-head {
	display: flex;
	align-items: center;
	gap: 7px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11.5px;
	font-weight: 650;
	color: #5eead4;
}
.v-ui__dot {
	width: 7px;
	height: 7px;
	border-radius: 50%;
	background: #2dd4bf;
	box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.22);
}
.v-ui__tree {
	display: flex;
	flex-direction: column;
	gap: 9px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11px;
}
.v-ui__node {
	padding: 8px 10px;
	border-radius: 8px;
	background: rgba(255, 255, 255, 0.05);
	border: 1px solid rgba(255, 255, 255, 0.08);
	display: flex;
	flex-direction: column;
	gap: 3px;
}
.v-ui__node.is-active {
	background: rgba(45, 212, 191, 0.11);
	border-color: rgba(45, 212, 191, 0.34);
}
.v-ui__ref {
	color: #f8fafc;
	font-weight: 650;
}
.v-ui__val {
	color: #99f6e4;
}
.v-ui__redacted {
	color: #fbbf24;
}
.v-ui__step {
	margin-top: 2px;
	padding: 7px 10px;
	border-radius: 8px;
	background: rgba(16, 185, 129, 0.14);
	border: 1px solid rgba(52, 211, 153, 0.28);
	display: flex;
	align-items: center;
	gap: 8px;
	color: #a7f3d0;
}
.v-ui__cmd {
	padding: 1px 6px;
	border-radius: 4px;
	background: #0d9488;
	color: #ffffff;
	font-weight: 700;
}
.v-ui__pill-card {
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 11px 16px;
	border-radius: 12px;
	background: rgba(255, 255, 255, 0.94);
	border: 1px solid rgba(13, 148, 136, 0.22);
	box-shadow: 0 10px 26px -14px rgba(15, 23, 42, 0.2);
	font-size: 13px;
	font-weight: 650;
	color: #0f172a;
}
.v-ui__check {
	width: 22px;
	height: 22px;
	border-radius: 50%;
	background: #0d9488;
	color: #ffffff;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	font-size: 12px;
	font-weight: 800;
	flex: none;
}

/* NSGo Stage: dark studio viewport + bar-aligned 3-track timeline */
.v-stage {
	position: relative;
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	padding: 40px 42px 40px 12px;
}
.v-stage__studio {
	width: 100%;
	background: #0d0d14;
	border-color: rgba(255, 255, 255, 0.12);
	box-shadow:
		0 4px 12px rgba(15, 23, 42, 0.16),
		0 30px 64px -20px rgba(15, 23, 42, 0.36);
}
.v-stage__bar {
	background: #151520;
	border-bottom-color: rgba(255, 255, 255, 0.08);
}
.v-stage__pill {
	color: #94a3b8;
}
.v-stage__tc {
	margin-left: auto;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11.5px;
	font-weight: 650;
	color: #f472b6;
}
.v-stage__viewport {
	position: relative;
	height: 214px;
	padding: 24px 26px;
	overflow: hidden;
	display: flex;
	flex-direction: column;
	justify-content: center;
	background:
		radial-gradient(280px 180px at 80% 48%, rgba(219, 39, 119, 0.36), transparent 72%),
		radial-gradient(260px 180px at 26% 18%, rgba(124, 58, 237, 0.34), transparent 72%),
		radial-gradient(240px 160px at 78% 88%, rgba(14, 165, 233, 0.28), transparent 72%),
		linear-gradient(145deg, #0b0d17 0%, #131322 100%);
}
.v-stage__orb {
	position: absolute;
	right: 36px;
	top: 50%;
	width: 122px;
	height: 122px;
	transform: translateY(-50%);
	border-radius: 50%;
	background: radial-gradient(circle at 34% 32%, #f9a8d4 0%, #c084fc 44%, #0284c7 100%);
	box-shadow: 0 0 44px rgba(219, 39, 119, 0.42);
}
.v-stage__ring {
	position: absolute;
	right: 16px;
	top: 50%;
	width: 162px;
	height: 56px;
	transform: translateY(-50%) rotate(-18deg);
	border-radius: 50%;
	border: 2px solid rgba(255, 255, 255, 0.55);
	box-shadow: 0 0 18px rgba(56, 189, 248, 0.45);
}
.v-stage__frame-copy {
	position: relative;
	z-index: 2;
	max-width: 310px;
}
.v-stage__kicker {
	display: inline-block;
	padding: 3px 9px;
	border-radius: 999px;
	background: rgba(255, 255, 255, 0.1);
	border: 1px solid rgba(255, 255, 255, 0.16);
	color: #f9a8d4;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11px;
	font-weight: 650;
}
.v-stage__title {
	margin-top: 12px;
	font-size: 32px;
	font-weight: 780;
	letter-spacing: -0.025em;
	color: #ffffff;
	line-height: 1.12;
}
.v-stage__sub {
	margin-top: 8px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11.5px;
	color: #cbd5e1;
}
.v-stage__bars {
	position: absolute;
	left: 26px;
	bottom: 16px;
	display: flex;
	align-items: flex-end;
	gap: 5px;
	height: 22px;
}
.v-stage__bars i {
	width: 4px;
	border-radius: 2px;
	background: linear-gradient(180deg, #38bdf8, #f472b6);
}
.v-stage__bars i:nth-child(1) { height: 9px; }
.v-stage__bars i:nth-child(2) { height: 18px; }
.v-stage__bars i:nth-child(3) { height: 13px; }
.v-stage__bars i:nth-child(4) { height: 22px; }
.v-stage__bars i:nth-child(5) { height: 15px; }
.v-stage__bars i:nth-child(6) { height: 20px; }
.v-stage__bars i:nth-child(7) { height: 11px; }
.v-stage__bars i:nth-child(8) { height: 16px; }
.v-stage__timeline {
	position: relative;
	padding: 14px 16px 16px;
	background: #11111a;
	border-top: 1px solid rgba(255, 255, 255, 0.08);
	display: flex;
	flex-direction: column;
	gap: 8px;
}
.v-stage__playhead {
	position: absolute;
	top: 0;
	bottom: 0;
	left: 68%;
	width: 2px;
	background: #f472b6;
	box-shadow: 0 0 10px rgba(244, 114, 182, 0.7);
	z-index: 3;
}
.v-stage__track {
	display: grid;
	grid-template-columns: 64px 1fr;
	align-items: center;
	gap: 10px;
}
.v-stage__tlabel {
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11px;
	font-weight: 650;
	color: #94a3b8;
}
.v-stage__lane {
	position: relative;
	height: 26px;
	border-radius: 6px;
	background: rgba(255, 255, 255, 0.04);
	border: 1px solid rgba(255, 255, 255, 0.06);
}
.v-stage__clip {
	position: absolute;
	top: 2px;
	bottom: 2px;
	border-radius: 4px;
	padding: 0 8px;
	display: flex;
	align-items: center;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 10.5px;
	font-weight: 650;
	white-space: nowrap;
	overflow: hidden;
}
.v-stage__clip.is-pink {
	background: rgba(219, 39, 119, 0.28);
	border: 1px solid rgba(244, 114, 182, 0.5);
	color: #fbcfe8;
}
.v-stage__clip.is-violet {
	background: rgba(124, 58, 237, 0.28);
	border: 1px solid rgba(192, 132, 252, 0.5);
	color: #e9d5ff;
}
.v-stage__clip.is-sky {
	background: rgba(2, 132, 199, 0.28);
	border: 1px solid rgba(56, 189, 248, 0.5);
	color: #bae6fd;
}

/* NSGo Remote share card visual */
.v-remote {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
}
.v-remote__win {
	width: 100%;
	background: #11100f;
	border: 1px solid rgba(255, 255, 255, 0.12);
}
.v-remote__win .win__bar {
	background: #1a1715;
	border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.v-remote__win .win__pill {
	background: rgba(255, 255, 255, 0.07);
	color: #d6d3d1;
}
.v-remote__code .tk-k { color: #fb923c; }
.v-remote__code .tk-t { color: #38bdf8; }
.v-remote__code .tk-f { color: #c084fc; }
.v-remote__code .tk-s { color: #4ade80; }
.v-remote__canvas {
	padding: 16px 18px 18px;
	background:
		radial-gradient(280px 160px at 18% 12%, rgba(255, 122, 47, 0.24), transparent 72%),
		radial-gradient(220px 140px at 88% 88%, rgba(225, 29, 72, 0.18), transparent 72%),
		linear-gradient(145deg, #151210 0%, #101014 100%);
}
.v-remote__bar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-bottom: 12px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11px;
	color: #a8a29e;
}
.v-remote__fit {
	padding: 3px 9px;
	border-radius: 999px;
	background: rgba(255, 122, 47, 0.16);
	border: 1px solid rgba(255, 122, 47, 0.34);
	color: #fdba74;
	font-weight: 650;
}
.v-remote__grid {
	display: grid;
	grid-template-columns: 1.35fr 0.95fr;
	gap: 12px;
	align-items: stretch;
}
.v-remote__code {
	padding: 12px 14px;
	border-radius: 10px;
	background: rgba(12, 10, 9, 0.78);
	border: 1px solid rgba(255, 255, 255, 0.08);
	display: flex;
	align-items: center;
}
.v-remote__code pre {
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11.5px;
	line-height: 1.65;
	color: #e7e5e4;
}
.v-remote__hud {
	padding: 12px 14px;
	border-radius: 10px;
	background: rgba(12, 10, 9, 0.88);
	border: 1px solid rgba(255, 255, 255, 0.12);
	display: flex;
	flex-direction: column;
	justify-content: center;
	gap: 7px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 11px;
}
.v-remote__hud > div {
	display: flex;
	justify-content: space-between;
	gap: 8px;
}
.v-remote__hud span {
	color: #a8a29e;
}
.v-remote__hud b {
	color: #f5f5f4;
	font-weight: 650;
}
.v-remote__hud b.is-orange {
	color: #ff7a2f;
}
.v-remote__lanes {
	padding: 12px 16px 14px;
	background: #141210;
	border-top: 1px solid rgba(255, 255, 255, 0.08);
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 8px 12px;
}
.v-remote__lane {
	display: flex;
	align-items: center;
	gap: 7px;
	padding: 7px 10px;
	border-radius: 8px;
	background: rgba(255, 255, 255, 0.04);
	border: 1px solid rgba(255, 255, 255, 0.06);
	font-size: 11px;
}
.v-remote__lane b {
	color: #e7e5e4;
	font-weight: 600;
	white-space: nowrap;
}
.v-remote__lane i {
	margin-left: auto;
	font-style: normal;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 10px;
	color: #a8a29e;
	white-space: nowrap;
}
.v-remote__rank {
	padding: 2px 6px;
	border-radius: 4px;
	font-family: ui-monospace, 'SF Mono', Menlo, monospace;
	font-size: 10px;
	font-weight: 700;
}
.v-remote__rank.is-p1 { background: rgba(255, 122, 47, 0.24); color: #ff7a2f; }
.v-remote__rank.is-p2 { background: rgba(245, 158, 11, 0.24); color: #fbbf24; }
.v-remote__rank.is-p3 { background: rgba(56, 189, 248, 0.24); color: #38bdf8; }
.v-remote__rank.is-p4 { background: rgba(148, 163, 184, 0.24); color: #cbd5e1; }

/* NSGo Deployer share card visual: the plan on the logo's trailing shapes */
.v-deployer {
	position: absolute;
	inset: 105px 44px 105px 20px;
}
.v-deployer__ghost,
.v-deployer__sheet {
	position: absolute;
	top: 0;
	bottom: 0;
	right: 0;
	border-radius: 26px 130px 130px 26px;
}
.v-deployer__ghost {
	padding: 26px 0 0 11px;
	color: #7d1535;
	font: 600 12px ui-monospace, 'SF Mono', Menlo, monospace;
	writing-mode: vertical-lr;
}
.v-deployer__ghost.is-far { left: 0; background: #f8d5df; }
.v-deployer__ghost.is-near { left: 38px; background: #ef9db4; }
.v-deployer__sheet {
	left: 76px;
	padding: 34px 40px 32px 32px;
	background: #ffffff;
	box-shadow: 0 30px 60px -24px rgba(159, 23, 64, 0.34);
}
.v-deployer h2 {
	margin-bottom: 20px;
	font-size: 28px;
	font-weight: 700;
	letter-spacing: -0.03em;
}
.v-deployer__change {
	padding: 18px 0 12px;
	border-top: 1px solid rgba(15, 23, 42, 0.12);
	font: 650 17px ui-monospace, 'SF Mono', Menlo, monospace;
}
.v-deployer__change b {
	margin-right: 10px;
	color: #0369a1;
	font-family: -apple-system, 'PingFang SC', sans-serif;
}
.v-deployer__field {
	display: flex;
	align-items: center;
	gap: 8px;
	height: 36px;
	font: 500 14px ui-monospace, 'SF Mono', Menlo, monospace;
	white-space: nowrap;
}
.v-deployer__field span { width: 142px; color: #64748b; }
.v-deployer__field s { color: #64748b; }
.v-deployer__field i { color: #64748b; font-style: normal; }
.v-deployer__field em {
	margin-left: 4px;
	padding: 4px 10px;
	border-radius: 999px;
	background: #fdf0cf;
	color: #92400e;
	font: 600 12px -apple-system, 'PingFang SC', sans-serif;
}
.v-deployer__foot {
	position: absolute;
	right: 66px;
	bottom: 32px;
	left: 32px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding-top: 20px;
	border-top: 1px solid rgba(15, 23, 42, 0.12);
	color: #334155;
	font-size: 14px;
	line-height: 1.4;
}
.v-deployer__foot b {
	padding: 12px 24px;
	border-radius: 999px;
	background: #c02453;
	color: #ffffff;
	font-size: 16px;
}

/* NSGo Cloudflare share card visual: the console around one of its pages */
.v-cloudflare {
	position: absolute;
	inset: 96px 44px 84px 20px;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 24px;
}
.v-cloudflare__app {
	display: grid;
	flex: 1;
	grid-template-columns: 176px 1fr;
	width: 100%;
	padding: 10px;
	border-radius: 30px;
	background: linear-gradient(170deg, #6f4af2, #4c2dc4);
	box-shadow: 0 34px 64px -26px rgba(76, 45, 196, 0.6);
}
.v-cloudflare__side {
	display: flex;
	flex-direction: column;
	padding: 12px 10px 0 2px;
	color: #ffffff;
	font-size: 15px;
	font-weight: 550;
}
.v-cloudflare__side > * { padding: 7px 12px; }
.v-cloudflare__side i {
	color: rgba(255, 255, 255, 0.78);
	font-size: 12px;
	font-style: normal;
}
.v-cloudflare__side span + i { margin-top: 10px; }
.v-cloudflare__side b {
	border-radius: 11px;
	background: #f4cf66;
	color: #2b1d00;
	font-weight: 650;
}
.v-cloudflare__page {
	padding: 24px 26px;
	border-radius: 21px;
	background: #ffffff;
	font-size: 15px;
}
.v-cloudflare__page h2 {
	margin-bottom: 14px;
	font-size: 24px;
	letter-spacing: -0.03em;
}
.v-cloudflare__page div {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 50px;
	border-top: 1px solid rgba(15, 23, 42, 0.1);
}
.v-cloudflare__page span { color: #64748b; font-size: 14px; }
.v-cloudflare code {
	color: #4c2dc4;
	font: 600 16px ui-monospace, 'SF Mono', Menlo, monospace;
}

/* Weft share card visual: one session as a thread through the windows on it */
.v-weft {
	position: absolute;
	inset: 96px 34px 96px 0;
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 16px;
}
.v-weft__pane {
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	gap: 11px;
	padding: 20px 17px;
	border: 1px solid rgba(23, 31, 38, 0.13);
	border-radius: 22px;
	background: rgba(255, 255, 255, 0.66);
	box-shadow: 0 26px 50px -26px rgba(12, 74, 66, 0.42);
	backdrop-filter: blur(6px);
	color: #171f26;
	font: 500 13px ui-monospace, 'SF Mono', Menlo, monospace;
	white-space: nowrap;
}
.v-weft__pane b {
	margin-bottom: 6px;
	font: 650 17px -apple-system, 'PingFang SC', sans-serif;
}
.v-weft__pane span {
	display: flex;
	justify-content: space-between;
}
.v-weft__pane i { color: #0b7a6e; font-style: normal; }
.v-weft svg {
	position: absolute;
	bottom: 0;
	left: 0;
	width: 100%;
	overflow: visible;
	fill: none;
}
.v-weft__front {
	z-index: 2;
	filter: drop-shadow(0 7px 8px rgba(12, 74, 66, 0.22));
}
.v-weft__front.is-first { clip-path: inset(-40px 65.7% -40px -110px); }
.v-weft__front.is-last { clip-path: inset(-40px -160px -40px 65.7%); }

/* Packsmith share card visual: its packs as books on a shelf */
.v-packs {
	position: absolute;
	right: -14px;
	bottom: 124px;
	left: 0;
	display: flex;
	align-items: flex-end;
	gap: 4px;
}
.v-packs::after {
	content: '';
	position: absolute;
	inset: 100% -20px auto -16px;
	height: 14px;
	border-radius: 3px 0 0 6px;
	background: linear-gradient(#cfcfd7, #aeaeb9);
	box-shadow: 0 22px 30px -12px rgba(66, 34, 0, 0.34);
}
.v-packs__spine {
	flex: none;
	display: flex;
	align-items: center;
	padding: 46px 0 24px;
	border-radius: 5px 5px 1px 1px;
	background-image:
		linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.4)),
		linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.4)),
		linear-gradient(90deg, rgba(255, 255, 255, 0.2), transparent 22% 70%, rgba(0, 0, 0, 0.24));
	background-position: 0 24px, 0 calc(100% - 20px), 0 0;
	background-size: 100% 2px, 100% 2px, 100% 100%;
	background-repeat: no-repeat;
	color: #ffffff;
	font-size: 20px;
	white-space: nowrap;
	writing-mode: vertical-rl;
}
:lang(zh) .v-packs__spine { letter-spacing: 0.12em; }
.v-packs__cover {
	position: relative;
	flex: none;
	overflow: hidden;
	width: 282px;
	height: 376px;
	margin: 0 9px;
	border-radius: 3px 9px 9px 3px;
	box-shadow: 0 22px 40px -16px rgba(66, 34, 0, 0.5);
}
.v-packs__cover img { width: 100%; height: 100%; }
.v-packs__cover::after {
	content: '';
	position: absolute;
	inset: 0;
	background: linear-gradient(90deg, #6a4a9e 0 5.5%, rgba(0, 0, 0, 0.3) 5.5%, rgba(0, 0, 0, 0.02) 10%, transparent 12%);
}
.v-packs__cover b {
	position: absolute;
	top: 24px;
	left: 36px;
	font-size: 34px;
	letter-spacing: -0.02em;
}
</style>
</head>
<body>
<div class="card">
	<div class="copy">
		<div class="brand">
			<img class="brand__icon" src="${iconUri}" alt="">
			<span class="brand__name">${esc(product.name)}</span>
			<span class="brand__url"><i></i>${esc(theme.urlLabel)}</span>
		</div>
		<div class="hero">
			<h1>
				<span>${esc(headline[0])}</span>
				${headline[1] ? `<span class="accent">${esc(headline[1])}</span>` : ''}
			</h1>
			${tagline ? `<p class="tagline">${esc(tagline)}</p>` : ''}
		</div>
		<div class="chips">
			${chips.map((c) => `<span class="chip">${esc(c)}</span>`).join('')}
		</div>
	</div>
	<div class="stage">
		${theme.visual(lang)}
	</div>
</div>
</body>
</html>`;
}

/** Drive a single headless Chrome instance over CDP to capture every card quickly and deterministically. */
async function renderAll(jobs) {
	const work = mkdtempSync(path.join(tmpdir(), 'nsgo-share-'));
	const profile = path.join(work, 'profile');
	const port = 9340 + Math.floor(Math.random() * 400);
	const browser = spawn(
		chrome,
		[
			'--headless=new',
			'--disable-gpu',
			'--hide-scrollbars',
			'--no-first-run',
			'--no-default-browser-check',
			`--remote-debugging-port=${port}`,
			`--user-data-dir=${profile}`,
			'about:blank',
		],
		{ stdio: 'ignore' },
	);

	try {
		let page;
		for (let i = 0; i < 60 && !page; i++) {
			try {
				const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
				page = targets.find((t) => t.type === 'page');
			} catch {
				await Bun.sleep(150);
			}
		}
		if (!page) throw new Error('Chrome DevTools target did not start');

		const socket = new WebSocket(page.webSocketDebuggerUrl);
		await new Promise((res, rej) => {
			socket.onopen = res;
			socket.onerror = rej;
		});

		let id = 0;
		const pending = new Map();
		const listeners = new Map();
		socket.onmessage = (event) => {
			const msg = JSON.parse(String(event.data));
			if (msg.id) {
				const entry = pending.get(msg.id);
				if (entry) {
					pending.delete(msg.id);
					if (msg.error) entry.rej(new Error(msg.error.message));
					else entry.res(msg.result);
				}
			} else if (msg.method && listeners.has(msg.method)) {
				const list = listeners.get(msg.method);
				listeners.delete(msg.method);
				for (const fn of list) fn(msg.params);
			}
		};
		const send = (method, params = {}) =>
			new Promise((res, rej) => {
				pending.set(++id, { res, rej });
				socket.send(JSON.stringify({ id, method, params }));
			});
		const once = (method) =>
			new Promise((res) => {
				const list = listeners.get(method) ?? [];
				list.push(res);
				listeners.set(method, list);
			});

		await send('Page.enable');
		await send('Emulation.setDeviceMetricsOverride', {
			width: WIDTH,
			height: HEIGHT,
			deviceScaleFactor: 1,
			mobile: false,
		});

		for (const job of jobs) {
			const htmlPath = path.join(work, `${job.product.id}-${job.lang}.html`);
			writeFileSync(htmlPath, job.html, 'utf8');
			const loaded = once('Page.loadEventFired');
			await send('Page.navigate', { url: `file://${htmlPath}` });
			await loaded;
			await send('Runtime.evaluate', {
				expression: `(async () => {
					await document.fonts.ready;
					const h1 = document.querySelector('h1');
					const spans = Array.from(document.querySelectorAll('h1 span'));
					const maxWidth = 524;
					let size = parseFloat(getComputedStyle(h1).fontSize);
					while (size > 28 && spans.some((el) => el.getBoundingClientRect().width > maxWidth)) {
						size -= 1;
						h1.style.fontSize = size + 'px';
					}
				})()`,
				awaitPromise: true,
			});
			const { data } = await send('Page.captureScreenshot', { format: 'png' });
			mkdirSync(path.dirname(job.out), { recursive: true });
			writeFileSync(job.out, Buffer.from(data, 'base64'));
			console.log(path.relative(root, job.out));
		}

		socket.close();
	} finally {
		const exited = new Promise((res) => browser.once('exit', res));
		browser.kill();
		await exited;
		rmSync(work, { recursive: true, force: true });
	}
}

const siteLangs = languagesOf(site);
const firstLang = siteLangs[0];
const filter = process.argv.slice(2);
const products = filter.length ? site.products.filter((p) => filter.includes(p.id)) : site.products;
if (!products.length) throw new Error(`share-cards: no matching product for ${filter.join(', ')}`);

const jobs = [];
for (const product of products) {
	if (!product.public) throw new Error(`share-cards: product "${product.id}" has no public folder`);
	const outDir = path.resolve(root, product.public, 'share');
	const langs = productLanguages(product, siteLangs);
	// Clean stale PNGs when generating all languages of a product.
	if (existsSync(outDir)) {
		for (const file of readdirSync(outDir)) {
			if (file.endsWith('.png') && !langs.includes(file.slice(0, -4))) {
				rmSync(path.join(outDir, file));
			}
		}
	}
	for (const lang of langs) {
		jobs.push({
			product,
			lang,
			html: renderHtml(product, lang, firstLang),
			out: path.join(outDir, `${lang}.png`),
		});
	}
}

await renderAll(jobs);
console.log(`Generated ${jobs.length} share cards (${WIDTH}x${HEIGHT} PNG).`);
