// The hero's picture of NSGo Player: its sidebar of plugins beside the Local
// Files plugin's page of a folder. Drawn in CSS after the app's layout;
// folders and videos are illustrative.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';

const words = {
	en: {
		label: 'NSGo Player: the sidebar of plugins beside the Local Files plugin’s page of a folder',
		appTitle: 'NSGo Player',
		open: 'Open',
		settings: 'Settings',
		local: 'Local Files',
		home: 'Home',
		search: 'Search',
		plugin: 'Demo Plugin',
		popular: 'Popular',
		folder: 'Movies',
		folders: ['Travel', 'Concerts'],
		videos: [
			{ title: 'Evening Hills', time: '12:48', progress: 64, meta: '4K · SRT' },
			{ title: 'Harbor Morning', time: '8:05', progress: 28, meta: '1080p · ASS' },
			{ title: 'City Lights', time: '1:42:10', progress: 82, meta: 'HDR · 5.1' },
			{ title: 'Spring Fields', time: '24:31', progress: 0, meta: '4K · WebVTT' },
		],
	},
	zh: {
		label: 'NSGo Player：插件侧栏旁边是本地文件插件的文件夹页面',
		appTitle: 'NSGo Player',
		open: '打开',
		settings: '设置',
		local: '本地文件',
		home: '首页',
		search: '搜索',
		plugin: 'Demo 插件',
		popular: '热门',
		folder: '影片',
		folders: ['旅行', '演唱会'],
		videos: [
			{ title: '傍晚的山丘', time: '12:48', progress: 64, meta: '4K · SRT' },
			{ title: '港口的早晨', time: '8:05', progress: 28, meta: '1080p · ASS' },
			{ title: '城市灯火', time: '1:42:10', progress: 82, meta: 'HDR · 5.1' },
			{ title: '春天的田野', time: '24:31', progress: 0, meta: '4K · WebVTT' },
		],
	},
};

// Cinematic multi-stop backdrops for the video thumbnails.
const skies = [
	'radial-gradient(60% 55% at 72% 38%, rgb(253 186 116 / 0.85), transparent 65%), linear-gradient(165deg, #172554 0%, #4c1d95 52%, #c2410c 100%)',
	'radial-gradient(55% 55% at 32% 30%, rgb(186 230 253 / 0.85), transparent 62%), linear-gradient(165deg, #0c4a6e 0%, #0284c7 55%, #38bdf8 100%)',
	'radial-gradient(65% 55% at 64% 62%, rgb(244 114 182 / 0.65), transparent 65%), linear-gradient(165deg, #090d1f 0%, #312e81 55%, #831843 100%)',
	'radial-gradient(65% 60% at 68% 28%, rgb(254 240 138 / 0.72), transparent 60%), linear-gradient(165deg, #064e3b 0%, #15803d 55%, #65a30d 100%)',
];

const icon = {
	open: 'M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z',
	settings: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
	home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
	search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3',
	list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
};

const Glyph = (props: { d: string }) => (
	<svg viewBox="0 0 24 24">
		<path d={props.d} />
	</svg>
);

export default function AppMock(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	const [tab, setTab] = createSignal<'local' | 'plugin'>('local');

	return (
		<figure class="media-app" aria-label={t().label}>
			<div class="media-app__window">
				<div class="media-app__bar" aria-hidden="true">
					<span class="media-app__dots">
						<span />
						<span />
						<span />
					</span>
					<span class="media-app__win-title">{t().appTitle}</span>
					<span class="media-app__search-pill">
						<Glyph d={icon.search} />
						<span>{t().search}</span>
					</span>
				</div>
				<div class="media-app__body">
					<nav class="media-app__side" aria-hidden="true">
						<span class="media-app__entry"><Glyph d={icon.open} />{t().open}</span>
						<span class="media-app__entry"><Glyph d={icon.settings} />{t().settings}</span>
						<span class="media-app__group">{t().local}</span>
						<button
							type="button"
							class={{ 'media-app__entry': true, 'is-selected': tab() === 'local' }}
							onClick={() => setTab('local')}
						>
							<Glyph d={icon.home} />
							{t().home}
						</button>
						<span class="media-app__entry"><Glyph d={icon.search} />{t().search}</span>
						<span class="media-app__group">{t().plugin}</span>
						<button
							type="button"
							class={{ 'media-app__entry': true, 'is-selected': tab() === 'plugin' }}
							onClick={() => setTab('plugin')}
						>
							<Glyph d={icon.list} />
							{t().popular}
						</button>
						<span class="media-app__entry"><Glyph d={icon.search} />{t().search}</span>
					</nav>
					<div class="media-app__page" aria-hidden="true">
						<div class="media-app__head">
							<p class="media-app__title">{tab() === 'local' ? t().folder : t().popular}</p>
							<span class="media-app__source-badge">{tab() === 'local' ? t().local : t().plugin}</span>
						</div>
						<ul class="media-app__cards">
							{tab() === 'local' && (
								<For each={t().folders}>
									{(name) => (
										<li class="media-app__card">
											<span class="media-app__thumb is-folder">
												<Glyph d={icon.open} />
											</span>
											<span class="media-app__name">{name}</span>
										</li>
									)}
								</For>
							)}
							<For each={t().videos}>
								{(v, i) => (
									<li class="media-app__card">
										<span class="media-app__thumb" style={{ background: skies[i() % skies.length] }}>
											<span class="media-app__hill is-back" />
											<span class="media-app__hill" />
											<span class="media-app__play-badge">
												<svg viewBox="0 0 24 24" width="14" height="14">
													<path d="M8 5.5v13l11-6.5z" fill="currentColor" />
												</svg>
											</span>
											<span class="media-app__time">{v.time}</span>
											{v.progress > 0 && (
												<span class="media-app__progress">
													<span style={{ width: `${v.progress}%` }} />
												</span>
											)}
										</span>
										<span class="media-app__meta-row">
											<span class="media-app__name">{v.title}</span>
											<span class="media-app__spec">{v.meta}</span>
										</span>
									</li>
								)}
							</For>
						</ul>
					</div>
				</div>
			</div>
		</figure>
	);
}
