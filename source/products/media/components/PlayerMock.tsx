// The picture of the split NSGo Media makes: the core draws the frame, the
// app draws everything above it. The scene is drawn in CSS, not taken from
// any video.
import type { JSX } from '@solidjs/web';
import { createSignal } from 'solid-js';

const words = {
	en: {
		label: 'A player view with the app’s controls drawn above the picture',
		core: 'The core draws',
		app: 'Your app draws',
		cue: 'Subtitles reach the app as cues.',
		togglePlay: 'Toggle playback preview',
	},
	zh: {
		label: '一个播放器视图，应用的控件画在画面之上',
		core: '内核绘制',
		app: '应用绘制',
		cue: '字幕以 cue 的形式交给应用。',
		togglePlay: '切换播放预览',
	},
};

export default function PlayerMock(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	const [playing, setPlaying] = createSignal(true);

	return (
		<figure class="media-player" aria-label={t().label}>
			<div class="media-player__window">
				<div class="media-player__bar" aria-hidden="true">
					<span class="media-player__dots">
						<span />
						<span />
						<span />
					</span>
					<span class="media-player__codec">HEVC · 4K · VideoToolbox</span>
				</div>
				<div class={{ 'media-player__picture': true, 'is-paused': !playing() }}>
					<div class="media-player__scene" aria-hidden="true">
						<span class="media-player__glow" />
						<span class="media-player__sun" />
						<span class="media-player__hill is-far" />
						<span class="media-player__hill is-near" />
					</div>
					<span class="media-player__tag is-core">{t().core}</span>
					<div class="media-player__layer">
						<span class="media-player__tag is-app">{t().app}</span>
						<p class="media-player__cue">{t().cue}</p>
						<div class="media-player__controls">
							<button
								type="button"
								class="media-player__play"
								onClick={() => setPlaying((p) => !p)}
								aria-label={t().togglePlay}
							>
								{playing() ? (
									<svg viewBox="0 0 24 24" width="13" height="13">
										<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
										<rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
									</svg>
								) : (
									<svg viewBox="0 0 24 24" width="13" height="13">
										<path d="M7.5 4.5v15l12-7.5z" fill="currentColor" />
									</svg>
								)}
							</button>
							<span class="media-player__timecode" aria-hidden="true">12:48</span>
							<span class="media-player__track" aria-hidden="true">
								<span class="is-buffered" />
								<span class="is-played" />
							</span>
							<span class="media-player__timecode" aria-hidden="true">42:10</span>
							<span class="media-player__volume" aria-hidden="true">
								<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
									<path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
									<path d="M15.5 8.5a5 5 0 0 1 0 7" />
								</svg>
							</span>
						</div>
					</div>
				</div>
			</div>
		</figure>
	);
}
