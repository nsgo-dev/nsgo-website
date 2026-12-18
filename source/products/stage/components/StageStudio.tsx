// Interactive deterministic timeline and multi-track studio preview for NSGo Stage.
// Synchronizes a four-scene motion viewport with bar-aligned audio tracks at 120 BPM / 30 FPS.
import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createSignal, For, onSettled } from 'solid-js';

const FPS = 30;
const BPM = 120;
const BARS = 8;
const FRAMES_PER_BAR = 60; // 120 BPM in 4/4 = 2.0s per bar = 60 frames at 30 FPS
const TOTAL_FRAMES = BARS * FRAMES_PER_BAR;

const CHORDS = ['G · A', 'F#m7 · Bm7', 'G · A', 'F#m7 · Bm7', 'Em7 · F#m7', 'G · A', 'Em7 · A7', 'D'];

interface SceneDef {
	id: string;
	startBar: number;
	bars: number;
	tag: string;
	en: { name: string; caption: string };
	zh: { name: string; caption: string };
}

const SCENES: SceneDef[] = [
	{
		id: 'cover',
		startBar: 0,
		bars: 2,
		tag: 'motion.Frame',
		en: { name: 'Cover', caption: 'Spring typography & ribbons' },
		zh: { name: '封面', caption: '弹簧排版与丝带' },
	},
	{
		id: 'glass',
		startBar: 2,
		bars: 2,
		tag: 'f.Glass · f.Draw3D',
		en: { name: 'Liquid Glass', caption: 'Backdrop blur & 3D tilt' },
		zh: { name: '液态玻璃', caption: '背景模糊与 3D 透视' },
	},
	{
		id: 'score',
		startBar: 4,
		bars: 2,
		tag: 'audio.Sheet',
		en: { name: 'Score', caption: 'Bar-synced melody & chords' },
		zh: { name: '乐谱', caption: '小节同步旋律与和弦' },
	},
	{
		id: 'stage3d',
		startBar: 6,
		bars: 2,
		tag: 'stage3d · Kiln',
		en: { name: 'Headless 3D', caption: 'Transparent RGBA orbit' },
		zh: { name: '无头 3D', caption: '透明背景环绕渲染' },
	},
];

interface TrackDef {
	id: string;
	en: string;
	zh: string;
	tone: 'pink' | 'violet' | 'sky' | 'amber';
	/** Active bar spans as [startBar, barCount]. */
	clips: [number, number][];
}

const TRACKS: TrackDef[] = [
	{
		id: 'piano',
		en: 'Piano',
		zh: '钢琴',
		tone: 'pink',
		clips: [
			[0, 4],
			[4, 4],
		],
	},
	{
		id: 'cello',
		en: 'Cello',
		zh: '大提琴',
		tone: 'violet',
		clips: [
			[2, 2],
			[4, 4],
		],
	},
	{
		id: 'strings',
		en: 'Strings',
		zh: '弦乐',
		tone: 'sky',
		clips: [[4, 4]],
	},
	{
		id: 'synth',
		en: 'Synth',
		zh: '合成器',
		tone: 'amber',
		clips: [
			[0, 2],
			[6, 2],
		],
	},
];

const copy = {
	en: {
		aria: 'Interactive NSGo Stage timeline preview synchronizing video frames and multi-track music',
		play: 'Play timeline',
		pause: 'Pause timeline',
		scrub: 'Scrub timeline frame',
		barLabel: 'Bar',
		frameLabel: 'Frame',
		videoTrack: 'Video',
		chordLabel: 'Chord',
		mute: 'Toggle track',
		glassTitle: 'Liquid Glass',
		glassSub: 'Hardware GPU compositing',
		orbitLabel: 'Orbit',
	},
	zh: {
		aria: 'NSGo Stage 交互式时间线预览，同步展示视频帧与多轨音乐',
		play: '播放时间线',
		pause: '暂停时间线',
		scrub: '拖动时间线帧位置',
		barLabel: '小节',
		frameLabel: '帧',
		videoTrack: '视频',
		chordLabel: '和弦',
		mute: '切换音轨',
		glassTitle: '液态玻璃',
		glassSub: '硬件 GPU 离屏合成',
		orbitLabel: '环绕视角',
	},
};

function formatTimecode(frame: number): string {
	const totalSec = frame / FPS;
	const secs = Math.floor(totalSec);
	const remFrames = frame % FPS;
	return `00:${String(secs).padStart(2, '0')}.${String(remFrames).padStart(2, '0')}`;
}

export default function StageStudio(props: { lang: string }): JSX.Element {
	const isZh = () => props.lang === 'zh';
	const t = () => (isZh() ? copy.zh : copy.en);

	const [frame, setFrame] = createSignal(42);
	const [playing, setPlaying] = createSignal(false);
	const [muted, setMuted] = createSignal<Record<string, boolean>>({});

	let rootRef: HTMLElement | undefined;
	let inView = true;

	const barIndex = createMemo(() => Math.min(BARS - 1, Math.floor(frame() / FRAMES_PER_BAR)));
	const barProgress = createMemo(() => (frame() % FRAMES_PER_BAR) / FRAMES_PER_BAR);
	const sceneIndex = createMemo(() => Math.min(SCENES.length - 1, Math.floor(barIndex() / 2)));
	const currentScene = createMemo(() => SCENES[sceneIndex()]!);
	const sceneProgress = createMemo(() => {
		const startFrame = currentScene().startBar * FRAMES_PER_BAR;
		const lenFrames = currentScene().bars * FRAMES_PER_BAR;
		return Math.max(0, Math.min(1, (frame() - startFrame) / lenFrames));
	});
	const playheadPct = createMemo(() => (frame() / TOTAL_FRAMES) * 100);
	const activeChord = createMemo(() => CHORDS[barIndex()] ?? 'D');

	// Deterministic visual parameters derived purely from frame().
	const springRise = createMemo(() => {
		const p = Math.min(1, sceneProgress() * 2.4);
		return 1 - Math.exp(-5.5 * p) * Math.cos(p * Math.PI * 2.2);
	});
	const orbitAz = createMemo(() => Math.round(25 + sceneProgress() * 360) % 360);
	const orbitEl = createMemo(() => Math.round(18 + 6 * Math.sin(sceneProgress() * Math.PI * 2)));

	const toggleTrack = (id: string) => {
		setMuted((prev) => ({ ...prev, [id]: !prev[id] }));
	};

	const jumpToBar = (bar: number) => {
		setFrame(bar * FRAMES_PER_BAR + 12);
	};

	onSettled(() => {
		if (typeof window === 'undefined') return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (!mq.matches) {
			setPlaying(true);
		}
		const onMotion = () => {
			if (mq.matches) setPlaying(false);
		};
		mq.addEventListener('change', onMotion);

		let observer: IntersectionObserver | undefined;
		if (rootRef && 'IntersectionObserver' in window) {
			observer = new IntersectionObserver(
				(entries) => {
					inView = entries.some((e) => e.isIntersecting);
				},
				{ threshold: 0.1 },
			);
			observer.observe(rootRef);
		}

		return () => {
			mq.removeEventListener('change', onMotion);
			observer?.disconnect();
		};
	});

	createEffect(
		() => playing(),
		(isPlaying) => {
			if (!isPlaying || typeof window === 'undefined') return;
			let raf = 0;
			let last = performance.now();
			let accum = 0;
			const frameMs = 1000 / FPS;

			const tick = (now: number) => {
				const dt = Math.min(now - last, 100);
				last = now;
				if (inView) {
					accum += dt;
					if (accum >= frameMs) {
						const steps = Math.floor(accum / frameMs);
						accum -= steps * frameMs;
						setFrame((f) => (f + steps) % TOTAL_FRAMES);
					}
				}
				raf = requestAnimationFrame(tick);
			};

			raf = requestAnimationFrame(tick);
			return () => cancelAnimationFrame(raf);
		},
	);

	return (
		<figure ref={rootRef} class="stage-studio" aria-label={t().aria}>
			<div class="stage-studio__bar">
				<span class="stage-studio__dots" aria-hidden="true">
					<span />
					<span />
					<span />
				</span>
				<span class="stage-studio__meta">
					1920×1080 · {FPS} fps · {BPM} BPM · 4/4
				</span>
				<div class="stage-studio__transport">
					<span class="stage-studio__tc">
						{formatTimecode(frame())} · {t().barLabel} {barIndex() + 1}
					</span>
					<button
						type="button"
						class="stage-studio__play"
						aria-label={playing() ? t().pause : t().play}
						aria-pressed={playing() ? 'true' : 'false'}
						onClick={() => setPlaying((p) => !p)}
					>
						{playing() ? (
							<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
								<rect x="3" y="2.5" width="3.5" height="11" rx="1" fill="currentColor" />
								<rect x="9.5" y="2.5" width="3.5" height="11" rx="1" fill="currentColor" />
							</svg>
						) : (
							<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
								<path d="M4 2.5v11l9.5-5.5z" fill="currentColor" />
							</svg>
						)}
					</button>
				</div>
			</div>

			<div class="stage-studio__viewport" data-scene={currentScene().id}>
				<div class="stage-studio__hud">
					<span class="stage-studio__badge">{currentScene().tag}</span>
					<span class="stage-studio__readout">
						{t().frameLabel} {String(frame()).padStart(3, '0')}/{TOTAL_FRAMES} · {t().chordLabel}{' '}
						<strong>{activeChord()}</strong>
					</span>
				</div>

				<div class="stage-studio__canvas" aria-hidden="true">
					{currentScene().id === 'cover' && (
						<div class="stage-scene stage-scene--cover">
							<svg class="stage-scene__ribbons" viewBox="0 0 520 180" preserveAspectRatio="none">
								<path
									class="stage-ribbon is-sky"
									d={`M -20 118 Q 130 ${42 + Math.sin(sceneProgress() * 6.28) * 18} 260 92 T 540 72`}
								/>
								<path
									class="stage-ribbon is-violet"
									d={`M -20 74 Q 150 ${148 + Math.cos(sceneProgress() * 6.28) * 16} 290 88 T 540 108`}
								/>
								<path
									class="stage-ribbon is-pink"
									d={`M -20 96 Q 120 ${28 + Math.sin(sceneProgress() * 6.28 + 1) * 18} 255 96 T 540 84`}
								/>
							</svg>
							<div
								class="stage-scene__title-wrap"
								style={{
									transform: `translateY(${((1 - springRise()) * 22).toFixed(1)}px)`,
									opacity: `${Math.min(1, 0.35 + springRise() * 0.65).toFixed(2)}`,
								}}
							>
								<span class="stage-scene__kicker">NSGO STAGE</span>
								<strong class="stage-scene__headline">Stage</strong>
							</div>
						</div>
					)}

					{currentScene().id === 'glass' && (
						<div class="stage-scene stage-scene--glass">
							<span class="stage-orb is-a" />
							<span class="stage-orb is-b" />
							<div
								class="stage-glass-card"
								style={{
									transform: `perspective(720px) rotateY(${(-10 + Math.sin(sceneProgress() * Math.PI * 2) * 8).toFixed(1)}deg) rotateX(${(4 + Math.cos(sceneProgress() * Math.PI * 2) * 4).toFixed(1)}deg)`,
								}}
							>
								<span class="stage-glass-card__tag">f.Glass · f.BackdropBlur</span>
								<strong>{t().glassTitle}</strong>
								<span>{t().glassSub}</span>
								<div class="stage-glass-card__meter">
									<span style={{ width: `${Math.round(20 + sceneProgress() * 80)}%` }} />
								</div>
							</div>
						</div>
					)}

					{currentScene().id === 'score' && (
						<div class="stage-scene stage-scene--score">
							<div class="stage-roll">
								{[0, 1, 2, 3, 4, 5, 6, 7].map((step) => {
									const active = Math.floor(barProgress() * 8) === step;
									const pitchRow = [1, 3, 2, 4, 0, 2, 3, 1][step]!;
									return (
										<div class="stage-roll__col">
											<span
												class={{ 'stage-roll__note': true, 'is-lit': active }}
												style={{ '--row': String(pitchRow) }}
											/>
											<span
												class={{ 'stage-roll__bar': true, 'is-lit': active }}
												style={{ height: `${28 + ((step * 17 + barIndex() * 13) % 52)}%` }}
											/>
										</div>
									);
								})}
							</div>
						</div>
					)}

					{currentScene().id === 'stage3d' && (
						<div class="stage-scene stage-scene--3d">
							<svg class="stage-3d__mesh" viewBox="0 0 220 150">
								<g
									transform={`translate(110 76) rotate(${(orbitAz() * 0.25 - 24).toFixed(1)})`}
									fill="none"
									stroke-width="1.5"
								>
									<polygon class="stage-3d__face is-back" points="0,-48 54,-18 54,32 0,60 -54,32 -54,-18" />
									<polygon class="stage-3d__face is-top" points="0,-48 54,-18 0,10 -54,-18" />
									<polygon class="stage-3d__face is-left" points="-54,-18 0,10 0,60 -54,32" />
									<polygon class="stage-3d__face is-right" points="54,-18 0,10 0,60 54,32" />
								</g>
							</svg>
							<div class="stage-3d__meta">
								<span>{t().orbitLabel}</span>
								<code>
									Az {orbitAz()}° · El {orbitEl()}°
								</code>
							</div>
						</div>
					)}
				</div>

				<div class="stage-studio__scenes" role="tablist">
					<For each={SCENES}>
						{(scene, idx) => (
							<button
								type="button"
								role="tab"
								aria-selected={sceneIndex() === idx() ? 'true' : 'false'}
								class={{ 'stage-studio__scene-btn': true, 'is-active': sceneIndex() === idx() }}
								onClick={() => jumpToBar(scene.startBar)}
							>
								<span>{isZh() ? scene.zh.name : scene.en.name}</span>
							</button>
						)}
					</For>
				</div>
			</div>

			<div class="stage-studio__timeline">
				<div class="stage-tl__ruler">
					<span class="stage-tl__label">{t().barLabel}</span>
					<div class="stage-tl__bars">
						<For each={[0, 1, 2, 3, 4, 5, 6, 7]}>
							{(bar) => (
								<button
									type="button"
									class={{ 'stage-tl__bar-btn': true, 'is-current': barIndex() === bar }}
									onClick={() => jumpToBar(bar)}
								>
									{bar + 1}
								</button>
							)}
						</For>
						<input
							class="stage-tl__scrubber"
							type="range"
							min={0}
							max={TOTAL_FRAMES - 1}
							value={frame()}
							aria-label={t().scrub}
							onInput={(e) => {
								setPlaying(false);
								setFrame(Number(e.currentTarget.value));
							}}
						/>
					</div>
				</div>

				<div class="stage-tl__body">
					<div class="stage-tl__row is-video">
						<span class="stage-tl__track-name">{t().videoTrack}</span>
						<div class="stage-tl__lane">
							<For each={SCENES}>
								{(scene, idx) => (
									<button
										type="button"
										class={{ 'stage-tl__clip is-video': true, 'is-active': sceneIndex() === idx() }}
										style={{
											left: `${(scene.startBar / BARS) * 100}%`,
											width: `${(scene.bars / BARS) * 100}%`,
										}}
										onClick={() => jumpToBar(scene.startBar)}
									>
										<span>{isZh() ? scene.zh.name : scene.en.name}</span>
									</button>
								)}
							</For>
						</div>
					</div>

					<For each={TRACKS}>
						{(track) => {
							const isMuted = () => Boolean(muted()[track.id]);
							return (
								<div class={{ 'stage-tl__row': true, 'is-muted': isMuted() }}>
									<button
										type="button"
										class="stage-tl__track-btn"
										aria-label={`${t().mute}: ${isZh() ? track.zh : track.en}`}
										aria-pressed={isMuted() ? 'false' : 'true'}
										onClick={() => toggleTrack(track.id)}
									>
										<i class={`stage-tl__dot is-${track.tone}`} aria-hidden="true" />
										<span>{isZh() ? track.zh : track.en}</span>
									</button>
									<div class="stage-tl__lane">
										<For each={track.clips}>
											{([start, len]) => {
												const active = () => !isMuted() && barIndex() >= start && barIndex() < start + len;
												return (
													<div
														class={{
															[`stage-tl__clip is-${track.tone}`]: true,
															'is-playing': active(),
														}}
														style={{
															left: `${(start / BARS) * 100}%`,
															width: `${(len / BARS) * 100}%`,
														}}
													/>
												);
											}}
										</For>
									</div>
								</div>
							);
						}}
					</For>

					<div class="stage-tl__playhead-wrap" aria-hidden="true">
						<div class="stage-tl__playhead" style={{ left: `${playheadPct().toFixed(2)}%` }} />
					</div>
				</div>
			</div>
		</figure>
	);
}
