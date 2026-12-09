// The app section's picture of NSGo Player: its sidebar of plugins beside
// the Local Files plugin's page of a folder. Drawn in CSS after the app's
// layout; the folders and videos are made up.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';

const words = {
	en: {
		label: 'NSGo Player: the sidebar of plugins beside the Local Files plugin’s page of a folder',
		open: 'Open',
		settings: 'Settings',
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
	},
	zh: {
		label: 'NSGo Player：插件侧栏旁边是本地文件插件的文件夹页面',
		open: '打开',
		settings: '设置',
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
	},
};

// Each video's thumbnail, a sky of its own.
const skies = [
	'linear-gradient(160deg, #1e3a8a, #6d28d9 55%, #f97316)',
	'linear-gradient(160deg, #0f766e, #0ea5e9 60%, #e0f2fe)',
	'linear-gradient(160deg, #111827, #312e81 50%, #db2777)',
	'linear-gradient(160deg, #064e3b, #65a30d 60%, #fde68a)',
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
	return (
		<figure class="media-app" role="img" aria-label={t().label}>
			<div class="media-app__window" aria-hidden="true">
				<div class="media-app__bar">
					<span />
					<span />
					<span />
				</div>
				<div class="media-app__body">
					<nav class="media-app__side">
						<span class="media-app__entry"><Glyph d={icon.open} />{t().open}</span>
						<span class="media-app__entry"><Glyph d={icon.settings} />{t().settings}</span>
						<span class="media-app__group">{t().local}</span>
						<span class="media-app__entry is-selected"><Glyph d={icon.home} />{t().home}</span>
						<span class="media-app__entry"><Glyph d={icon.search} />{t().search}</span>
						<span class="media-app__group">{t().plugin}</span>
						<span class="media-app__entry"><Glyph d={icon.home} />{t().home}</span>
						<span class="media-app__entry"><Glyph d={icon.search} />{t().search}</span>
						<span class="media-app__entry"><Glyph d={icon.list} />{t().popular}</span>
					</nav>
					<div class="media-app__page">
						<p class="media-app__title">{t().folder}</p>
						<ul class="media-app__cards">
							<For each={t().folders}>
								{(name) => (
									<li class="media-app__card">
										<span class="media-app__thumb is-folder"><Glyph d={icon.open} /></span>
										<span class="media-app__name">{name}</span>
									</li>
								)}
							</For>
							<For each={t().videos}>
								{(v, i) => (
									<li class="media-app__card">
										<span class="media-app__thumb" style={{ background: skies[i() % skies.length] }}>
											<span class="media-app__hill" />
											<span class="media-app__time">{v.time}</span>
										</span>
										<span class="media-app__name">{v.title}</span>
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
