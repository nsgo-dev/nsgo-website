// NSGo Stage's product of the site, at /stage/: programmatic video, music and
// optional headless 3D written in Go, with the docs of nsgo-dev/nsgo-stage's
// docs/public/. Every fact comes from that repository's README, ARCHITECTURE,
// examples and skill; keep both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-stage';

/** The video composition snippet from README.md. */
const videoCode = `comp := motion.Composition{
	Width: 1920, Height: 1080, FPS: 30, Frames: 90, Scale: 2,
	Background: core.RGB(0x101418),
	Draw: func(d *core.Drawing, f motion.Frame) {
		d.SetAlpha(float32(f.Interpolate([]float64{0, 20}, []float64{0, 1})))
		y := 270 + 80*(1-float32(f.Spring(core.SpringConfig{Damping: 12})))
		d.SetTextAlign(core.TextAlignCenter).
			SetFillColor(core.RGB(0xffffff)).
			FillText("Hello", 480, y, core.Font{Size: 64})
	},
}
if err := motion.Images(ctx, comp, "frames/%04d.png", motion.Options{}); err != nil {
	log.Fatal(err)
}`;

/** The audio composition snippet from README.md. */
const audioCode = `key, _ := theory.NewScale("A", theory.ScaleNaturalMinor)
piano := &audio.Track{Instrument: audio.Piano, Reverb: 0.4}
song := audio.Composition{
	Tempo: 80, Bars: 8, Loop: true,
	Tracks: []*audio.Track{piano},
	Compose: func(s *audio.Sheet, b audio.Bar) {
		chord := key.DiatonicChord([]int{0, 5, 2, 6}[b.Index%4], 3, false)
		s.Accompany(piano, 0, b.Beats, chord, audio.Pattern{Style: audio.Broken, Pedal: true})
		r := b.Rand(1)
		s.Melody(piano, 0,
			audio.Tone(1.5, key.Degree(2+r.IntN(5), 5)),
			audio.Tone(2.5, key.Degree(r.IntN(5), 5)),
		)
	},
}
if err := audio.Audio(ctx, song, "dist/song.wav", audio.Options{}); err != nil {
	log.Fatal(err)
}`;

/** Headless 3D compositing via stage3d and Kiln, from examples/model3d/main.go. */
const stage3dCode = `sc, err := stage3d.OpenFS(sceneFS, "showcase.scene.yaml", stage3d.Options{
	Width:          720,
	Height:         720,
	MSAA:           4,
	StudioLighting: true,
})
defer sc.Close()

// Inside motion.Composition.Draw:
az := float32(25 + f.Progress()*360)
el := float32(18 + 6*math.Sin(f.Progress()*2*math.Pi))
sc.Draw(d, f, w*0.44, (h-size)/2, size, size, stage3d.DrawOptions{
	Orbit: &stage3d.Orbit{
		AzimuthDeg:   az,
		ElevationDeg: el,
	},
})`;

/** Agent skill install and prompt from README.md / README.zh-CN.md. */
const agentPrompt = {
	en: `$ bunx skills add nsgo-dev/nsgo-stage

Use NSGo Stage (github.com/nsgo-dev/nsgo-stage) as the tool to make a promotional video for the project in this workspace, not for NSGo Stage: 5:7 portrait, about 30 seconds, in English and Chinese.
- Read this project first. Open on a cover that highlights what it is, show its main features in the middle, and end on its site.
- Write a light, upbeat soundtrack whose scene changes fall on its bar lines.
- Check a few key frames before rendering the whole video.`,
	zh: `$ bunx skills add nsgo-dev/nsgo-stage

用 NSGo Stage（github.com/nsgo-dev/nsgo-stage）作为工具，为当前工作区的项目（不是 NSGo Stage）制作一个宣传视频：5:7 竖版，30 秒左右，需要中文、英文两个版本。
- 先读这个项目。首页突出它是什么，中间展示它的主要功能，末尾展示它的官方网站。
- 配一段轻快的音乐，换场景的时机落在小节线上。
- 渲染整个视频前，先检查几张关键帧。`,
};

/** Install commands from README.md / README.zh-CN.md. */
const installCode = {
	en: `go get github.com/nsgo-dev/nsgo-stage/motion
go get github.com/nsgo-dev/nsgo-stage/audio
go get github.com/nsgo-dev/nsgo-stage/stage3d # optional: headless 3D models & scenes via Kiln

# Teach your coding agent NSGo Stage
bunx skills add nsgo-dev/nsgo-stage`,
	zh: `go get github.com/nsgo-dev/nsgo-stage/motion
go get github.com/nsgo-dev/nsgo-stage/audio
go get github.com/nsgo-dev/nsgo-stage/stage3d # 可选：通过 Kiln 无窗口渲染 3D 模型与场景

# 让编码 Agent 学习 NSGo Stage 技能
bunx skills add nsgo-dev/nsgo-stage`,
};

// Each highlight's icon in a color of its own.
const featureColors = ['#ec4899', '#8b5cf6', '#0ea5e9', '#f59e0b', '#14b8a6', '#f43f5e'];
const videoColors = ['#ec4899', '#8b5cf6', '#0ea5e9'];
const audioColors = ['#8b5cf6', '#ec4899', '#14b8a6'];
const stage3dColors = ['#0ea5e9', '#8b5cf6', '#f59e0b'];
const agentColors = ['#ec4899', '#0ea5e9', '#8b5cf6'];
const exampleColors = ['#ec4899', '#0ea5e9', '#8b5cf6', '#f43f5e', '#f59e0b', '#14b8a6', '#6366f1', '#db2777'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'stage',
	name: 'NSGo Stage',
	group: 'libraries',
	tags: ['libraries'],
	tagline: {
		en: 'Windowless video rendering, pure-Go music and headless 3D',
		zh: '无窗口视频渲染、纯 Go 编曲与无头 3D 合成',
	},
	title: {
		en: 'NSGo Stage: programmatic videos and music in Go',
		zh: 'NSGo Stage：用 Go 编写程序化视频与音乐',
	},
	description: {
		en: 'Videos and their sound made in Go with NSGo: a video draws each frame from its time, and a piece of music writes each bar from its place, both rendered without a window, with optional headless 3D via Kiln.',
		zh: '用 Go 和 NSGo 制作视频与声音：视频按时间绘制每一帧，音乐按位置写下每一小节，都不开窗口渲染，并可选通过 Kiln 合成无头 3D 场景。',
	},
	logo: './products/stage/assets/logo.png',
	theme: {
		palette: {
			dark: '#f472b6',
			light: '#be185d',
			gradientDark: 'linear-gradient(125deg, #f9a8d4 0%, #c084fc 52%, #38bdf8 100%)',
			gradientLight: 'linear-gradient(125deg, #db2777 0%, #7c3aed 54%, #0284c7 100%)',
			ctaDark: '#db2777',
			ctaLight: '#be185d',
		},
		hero: 'center',
		backdrop: 'beam',
		surface: 'cinema',
	},
	public: './products/stage/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: {
		copyright: '© 2026 ONEO',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: {
			en: ['Videos and music,', 'written in Go.'],
			zh: ['用 Go 写视频，', '也写它的音乐。'],
		},
		lead: {
			en: 'A video draws each frame from its time, and a piece of music writes each bar from its place — both rendered without a window through NSGo, with optional headless 3D via Kiln.',
			zh: '视频按时间绘制每一帧，音乐按位置写下每一小节，都通过 NSGo 无窗口渲染，并可选搭配 Kiln 合成无头 3D 场景。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/' },
			{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
		],
		chips: {
			en: ['motion', 'audio', 'stage3d', 'macOS · Windows · Linux'],
			zh: ['motion', 'audio', 'stage3d', 'macOS · Windows · Linux'],
		},
		visual: './products/stage/components/StageStudio.tsx',
		sections: {
			en: [
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'Three modules',
					title: 'Picture, sound and 3D on one timeline',
					items: paint(
						[
							{
								icon: 'film',
								title: 'Deterministic video frames',
								text: 'motion draws every frame into a core.Drawing from its Frame time, with interpolation, springs, scene transitions, motion blur, backdrop blur, Liquid Glass and 3D transforms.',
							},
							{
								icon: 'music',
								title: 'Pure-Go music and sound',
								text: 'audio writes each bar into a Sheet played by the embedded GeneralUser GS SoundFont, a custom SF2 file or audio/synth voices — pure Go with no cgo.',
							},
							{
								icon: 'cube',
								title: 'Headless 3D via stage3d',
								text: 'The optional stage3d module wraps Kiln to render *.scene.yaml, sculpts, CAD parts, .glb models and cutscenes with transparent RGBA backgrounds straight into frames.',
							},
							{
								icon: 'sparkles',
								title: 'Clips, captions and reactivity',
								text: 'Embed video clips through mediafile, parse SRT or WebVTT captions paged by width, morph paths, cache static drawings with Frame.Picture and draw live waveforms from audio.Sound.',
							},
							{
								icon: 'layers',
								title: 'Every format you need',
								text: 'Export MP4, MOV and WebM via nsgo-media, single PNG/JPEG screens and sequences, dithered GIFs, pure-Go WAV, AAC/MP3, or preview live in an NSGo canvas Player.',
							},
							{
								icon: 'bot',
								title: 'Ready for coding agents',
								text: 'Install the Agent Skill with bunx skills add nsgo-dev/nsgo-stage so agents inspect key frames with motion.Image and align scene transitions to musical bar lines.',
							},
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'video',
					eyebrow: 'motion',
					title: 'Each frame drawn purely from its time',
					text: 'A motion.Composition describes pixel size, point Scale, FPS and Draw. Frames render in parallel without a window on macOS, Windows or Linux, and come out identical on every seek or motion-blur sample.',
					items: paint(
						[
							{
								icon: 'clapperboard',
								title: 'Interpolation, springs and series',
								text: 'Drive motion with f.Interpolate, f.Spring, loops and Series of scenes joined by 2D, 3D or WGSL transitions.',
							},
							{
								icon: 'sliders',
								title: 'GPU compositor and effects',
								text: 'Worker GPUs composite shapes, gradients, cached pictures, text runs, backdrop blur, Liquid Glass and 3D transforms, with software fallback.',
							},
							{
								icon: 'subtitles',
								title: 'Single stills or full films',
								text: 'Render a single poster or social card with motion.Image without FFmpeg, or mux full MP4/MOV/WebM videos with a rendered audio.Sound.',
							},
						],
						videoColors,
					),
					code: { lang: 'go', code: videoCode },
				},
				{
					type: 'split',
					id: 'audio',
					eyebrow: 'audio',
					title: 'Each bar written from its place',
					text: 'All sound belongs in audio: music, effects and recordings share one mixer, one hall reverb and one BS.1770 loudness master. Render to WAV, AAC or MP3, or pass the *audio.Sound straight to a video.',
					items: paint(
						[
							{
								icon: 'speaker',
								title: 'Real instruments and custom synths',
								text: 'Play built-in GeneralUser GS instruments modeled after FluidSynth, load any SF2 SoundFont, or build deterministic voices with audio/synth.',
							},
							{
								icon: 'activity',
								title: 'Theory, phrasing and humanize',
								text: 'audio/theory supplies scales, chords and voice leading; Phrasing and seeded Humanize shape rubato, swell and timing like a live player.',
							},
							{
								icon: 'rotate-cw',
								title: 'Seamless loops and true-peak master',
								text: 'Loops wrap release and reverb tails across the seam with zero clicks, and a look-ahead limiter holds true peaks under -1 dBTP.',
							},
						],
						audioColors,
					),
					code: { lang: 'go', code: audioCode },
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'stage3d',
					eyebrow: 'stage3d',
					title: 'Headless 3D composited over 2D',
					text: 'Import the optional stage3d module to load Kiln scenes, procedural sculpts, CAD assemblies or standalone 3D models before rendering and draw transparent RGBA 3D frames driven by Frame time.',
					items: paint(
						[
							{
								icon: 'orbit',
								title: 'Deterministic camera and orbit',
								text: 'Drive perspective or orthographic Orbit, FocalLengthMM, view presets, region cropping or direct kiln.Camera rigs from f.Progress().',
							},
							{
								icon: 'shapes',
								title: 'Every Kiln asset and cutscene',
								text: 'Load *.scene.yaml, *.sculpt.yaml, *.cad.yaml, *.assembly.yaml, .glb, .gltf, .obj, .stl and *.cutscene.yaml animations from disk or embed.FS.',
							},
							{
								icon: 'cpu',
								title: 'Hardware GPU with CPU fallback',
								text: 'Uses the hardware GPU by default via Kiln’s pkg/kiln/gpu, falling back cleanly to Kiln’s CPU renderer whenever no GPU is present.',
							},
						],
						stage3dColors,
					),
					code: { lang: 'go', code: stage3dCode },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'agent',
					eyebrow: 'Agent skill',
					title: 'Let your coding agent direct the film',
					text: 'Add the NSGo Stage skill to your workspace and ask an agent to inspect your project, write a bar-aligned soundtrack, verify key frames and render localized promotional videos.',
					items: paint(
						[
							{
								icon: 'terminal',
								title: 'One-command skill install',
								text: 'Install skills/stage with bunx skills add nsgo-dev/nsgo-stage for complete motion, audio and recipe references.',
							},
							{
								icon: 'eye',
								title: 'Check key frames first',
								text: 'The skill guides agents to render representative frames with motion.Image or motion.Still and inspect margins and contrast before full video encoding.',
							},
							{
								icon: 'languages',
								title: 'One soundtrack, every language',
								text: 'Render the *audio.Sound once and reuse it across localized motion compositions, just like the launch film.',
							},
						],
						agentColors,
					),
					code: { lang: 'text', code: agentPrompt.en },
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'examples',
					eyebrow: 'Examples',
					title: 'Eight runnable compositions in the repo',
					text: 'From examples/, each command renders directly into dist/ — from a minimal title card to a multi-language launch film.',
					columns: 4,
					items: paint(
						[
							{ icon: 'play', title: 'hello', text: 'A title card with a chord swelling under it.' },
							{ icon: 'music', title: 'rain', text: 'A piano piece written in sections for a video.' },
							{ icon: 'sparkles', title: 'lanterns', text: 'A chamber piece for piano, harp, cello and strings slowing into its coda.' },
							{ icon: 'activity', title: 'heartbreak', text: 'A four-part piece in D minor rising from sparse solitude to a full-ensemble climax.' },
							{ icon: 'star', title: 'kites', text: 'A bright, bouncing piece for piano and a small band that grows each round.' },
							{ icon: 'sliders', title: 'neon', text: 'An electronic dance piece on custom audio/synth voices and dance drums.' },
							{ icon: 'cube', title: 'model3d', text: 'A headless 3D scene via stage3d and Kiln composited over a gradient and Liquid Glass card.' },
							{ icon: 'film', title: 'launch', text: 'NSGo Stage’s launch film: seven scenes over an eight-instrument soundtrack in every locale.' },
						],
						exampleColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: 'Install',
					title: 'Import only the modules you need',
					text: 'motion uses NSGo’s windowless canvas on macOS, Windows and Linux, and nsgo-media’s FFmpeg libraries for video encoding. audio is pure Go and needs FFmpeg only for reading audio files or writing AAC and MP3.',
					code: { lang: 'sh', code: installCode.en },
				},
				{
					type: 'end',
					logo: './products/stage/assets/logo.png',
					title: 'Compose your next video in Go.',
					text: 'Draw deterministic frames with motion, score every bar with audio, and composite headless 3D with stage3d.',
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
					eyebrow: '三个模块',
					title: '画面、音乐与 3D，对齐同一条时间线',
					items: paint(
						[
							{
								icon: 'film',
								title: '确定性的视频帧绘制',
								text: 'motion 按 Frame 时间把每一帧画进 core.Drawing，支持插值、弹簧、场景转场、运动模糊、背景模糊、液态玻璃与 3D 变换。',
							},
							{
								icon: 'music',
								title: '纯 Go 音乐与声音合成',
								text: 'audio 按小节把乐谱写进 Sheet，由内置 GeneralUser GS 音色库、自定义 SF2 或 audio/synth 合成器演奏——纯 Go 零 cgo。',
							},
							{
								icon: 'cube',
								title: 'stage3d 无头 3D 合成',
								text: '可选模块 stage3d 封装 Kiln，把 *.scene.yaml、雕刻、CAD 零件、.glb 模型与过场动画以透明 RGBA 背景直接合成进视频帧。',
							},
							{
								icon: 'sparkles',
								title: '片段、字幕与音画联动',
								text: '通过 mediafile 嵌入视频片段，按宽度分页排版 SRT/WebVTT 字幕，支持路径形变、Frame.Picture 缓存以及基于 audio.Sound 的波形与频谱。',
							},
							{
								icon: 'layers',
								title: '覆盖常见输出格式',
								text: '通过 nsgo-media 导出 MP4、MOV、WebM，也支持单张 PNG/JPEG 画面与图片序列、抖动 GIF、纯 Go WAV、AAC/MP3，或在 NSGo 画布中用 Player 实时预览。',
							},
							{
								icon: 'bot',
								title: '为编码 Agent 准备就绪',
								text: '用 bunx skills add nsgo-dev/nsgo-stage 安装技能，让 Agent 先用 motion.Image 检查关键帧，并把场景切换精准对齐小节线。',
							},
						],
						featureColors,
					),
				},
				{
					type: 'split',
					id: 'video',
					eyebrow: 'motion',
					title: '每一帧，只由它的时间决定',
					text: 'motion.Composition 描述像素尺寸、点缩放 Scale、帧率与 Draw 函数。渲染在 macOS、Windows 和 Linux 上无窗口并行执行，无论任意跳转还是运动模糊多次采样，结果始终完全一致。',
					items: paint(
						[
							{
								icon: 'clapperboard',
								title: '插值、弹簧与场景序列',
								text: '用 f.Interpolate、f.Spring、循环和 Series 组织多个场景，并通过 2D、3D 或 WGSL 转场平滑衔接。',
							},
							{
								icon: 'sliders',
								title: 'GPU 合成器与特效',
								text: '工作线程在 GPU 上合成图形、渐变、缓存图片、文本、背景模糊、液态玻璃与 3D 变换，无硬件 GPU 时自动回退软件渲染。',
							},
							{
								icon: 'subtitles',
								title: '既能出单帧，也能出成片',
								text: '用 motion.Image 无需 FFmpeg 即可直接导出海报或分享卡片，也能把渲染好的 audio.Sound 混流输出 MP4/MOV/WebM。',
							},
						],
						videoColors,
					),
					code: { lang: 'go', code: videoCode },
				},
				{
					type: 'split',
					id: 'audio',
					eyebrow: 'audio',
					title: '每一小节，按位置写下乐谱',
					text: '所有声音都归 audio 管理：音乐、音效与录音共享同一套混音器、大厅混响和 BS.1770 响度母带。可输出 WAV、AAC 或 MP3，也可直接把 *audio.Sound 交给视频作为音轨。',
					items: paint(
						[
							{
								icon: 'speaker',
								title: '真实采样与自定义合成器',
								text: '内置按 FluidSynth 调校的 GeneralUser GS 乐器，支持加载任意 SF2 音色库，也可用 audio/synth 零件搭建确定性合成器。',
							},
							{
								icon: 'activity',
								title: '乐理、乐句起伏与人性化',
								text: 'audio/theory 提供音阶、和弦与声部连接；Phrasing 与带种子的 Humanize 像真人演奏般塑造弹性速度、强弱起伏与微小时差。',
							},
							{
								icon: 'rotate-cw',
								title: '无缝循环与真峰值限幅',
								text: '循环曲目将尾音与混响自然折回开头，接缝零爆音；前瞻限幅器将真峰值稳稳控制在 -1 dBTP 以下。',
							},
						],
						audioColors,
					),
					code: { lang: 'go', code: audioCode },
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'stage3d',
					eyebrow: 'stage3d',
					title: '把无头 3D 合成到 2D 画面之上',
					text: '按需导入 stage3d 模块，在渲染前加载 Kiln 场景、程序化雕刻、CAD 装配或独立 3D 模型，按 Frame 时间确定性地绘制透明背景 3D 画面。',
					items: paint(
						[
							{
								icon: 'orbit',
								title: '确定性的相机与环绕视角',
								text: '通过 f.Progress() 驱动透视或正交 Orbit、焦距 FocalLengthMM、标准视角预设、区域裁切或直接控制 kiln.Camera。',
							},
							{
								icon: 'shapes',
								title: '支持全部 Kiln 资产与动画',
								text: '从磁盘或 embed.FS 加载 *.scene.yaml、*.sculpt.yaml、*.cad.yaml、*.assembly.yaml、.glb、.gltf、.obj、.stl 与 *.cutscene.yaml。',
							},
							{
								icon: 'cpu',
								title: '硬件 GPU 优先，支持 CPU 回退',
								text: '默认经由 Kiln 的 pkg/kiln/gpu 使用硬件 GPU 渲染，在没有 GPU 或指定 DeviceCPU 时自动回退到 CPU 渲染器。',
							},
						],
						stage3dColors,
					),
					code: { lang: 'go', code: stage3dCode },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'agent',
					eyebrow: 'Agent 技能',
					title: '让编码 Agent 替你导演宣传片',
					text: '在项目工作区安装 NSGo Stage 技能后，直接把需求交给 Agent：它会先阅读你的项目、谱写对齐小节线的配乐、核对关键帧，再渲染多语言宣传视频。',
					items: paint(
						[
							{
								icon: 'terminal',
								title: '一行命令安装技能',
								text: '运行 bunx skills add nsgo-dev/nsgo-stage 安装 skills/stage，获得完整的 motion、audio 与实战配方参考。',
							},
							{
								icon: 'eye',
								title: '先验关键帧，再渲成片',
								text: '技能会引导 Agent 先用 motion.Image 或 motion.Still 渲染代表帧，检查留白、排版与对比度后再编码完整视频。',
							},
							{
								icon: 'languages',
								title: '一套配乐，多语言出片',
								text: '只需渲染一次 *audio.Sound，即可复用到各个语言版本的视频合成中，正如首发宣传片所做的那样。',
							},
						],
						agentColors,
					),
					code: { lang: 'text', code: agentPrompt.zh },
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'examples',
					eyebrow: '示例',
					title: '存储库内置八个可运行示例',
					text: '在 examples/ 目录下运行即可直接渲染到 dist/——从极简标题卡到多语言首发宣传片。',
					columns: 4,
					items: paint(
						[
							{ icon: 'play', title: 'hello', text: '一张标题卡，下方伴随渐强的和弦。' },
							{ icon: 'music', title: 'rain', text: '一首分段落写成的视频钢琴配乐。' },
							{ icon: 'sparkles', title: 'lanterns', text: '钢琴、竖琴、大提琴与弦乐的室内乐小品，在尾声渐慢。' },
							{ icon: 'activity', title: 'heartbreak', text: 'D 小调四段式乐曲，从稀疏独白推向全编制爆发后再消散。' },
							{ icon: 'star', title: 'kites', text: '轻快跳跃的钢琴与小乐队乐曲，主题每次重现都增添更多乐器。' },
							{ icon: 'sliders', title: 'neon', text: '用 audio/synth 零件搭的合成器与舞曲鼓组演奏的电子舞曲。' },
							{ icon: 'cube', title: 'model3d', text: '用 stage3d 和 Kiln 无头渲染的 3D 场景，叠加在渐变与液态玻璃卡片之上。' },
							{ icon: 'film', title: 'launch', text: 'NSGo Stage 首发宣传片：七个场景配八件乐器，按语言目录各出一版。' },
						],
						exampleColors,
					),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: '安装',
					title: '按需导入你需要的模块',
					text: 'motion 在 macOS、Windows 和 Linux 上通过 NSGo 无窗口画布渲染，并用 nsgo-media 的 FFmpeg 库编码视频。audio 是纯 Go 实现，仅在读取音频文件或写出 AAC、MP3 时需要 FFmpeg。',
					code: { lang: 'sh', code: installCode.zh },
				},
				{
					type: 'end',
					logo: './products/stage/assets/logo.png',
					title: '用 Go 谱写你的下一部视频',
					text: '用 motion 绘制确定性画面，用 audio 谱写每一小节配乐，并用 stage3d 合成无头 3D 场景。',
					actions: [
						{ label: '开始使用', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
