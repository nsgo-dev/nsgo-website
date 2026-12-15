// Playable examples showcase section for the NSGo Game home page: six real
// examples compiled to WebAssembly, with muted looping gameplay clips for the
// recorded ones, each opening directly in /game/demo/ in a new tab.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { gameDemo } from '../../../src/gallery';
import { KitIcon } from '../../../src/kit/icons';
import { resolveDevHref } from '../../../src/kit/site';
import caverunMp4 from '../assets/media/caverun.mp4';
import caverunImg from '../assets/media/caverun.webp';
import cryptquestMp4 from '../assets/media/cryptquest.mp4';
import cryptquestImg from '../assets/media/cryptquest.webp';
import fountainMp4 from '../assets/media/fountain.mp4';
import fountainImg from '../assets/media/fountain.webp';
import lantern3dImg from '../assets/media/lantern3d.webp';
import slidegemImg from '../assets/media/slidegem.webp';
import starburstMp4 from '../assets/media/starburst.mp4';
import starburstImg from '../assets/media/starburst.webp';
import { GAME_EXAMPLES, type GameExample } from '../lib/examples';
import LoopVideo from './LoopVideo';

const posters: Record<GameExample['id'], string> = {
	caverun: caverunImg,
	slidegem: slidegemImg,
	cryptquest: cryptquestImg,
	starburst: starburstImg,
	fountain: fountainImg,
	lantern3d: lantern3dImg,
};

const videos: Partial<Record<GameExample['id'], string>> = {
	caverun: caverunMp4,
	cryptquest: cryptquestMp4,
	starburst: starburstMp4,
	fountain: fountainMp4,
};

const words = {
	en: {
		eyebrow: 'Live examples',
		title: 'Play real builds in your browser',
		text: 'Six examples built from pure Go to WebAssembly. Pick any game to open the interactive demo stage in a new tab and switch between them at will.',
		play: 'Play',
		allDemos: 'Open demo hub',
	},
	zh: {
		eyebrow: '在线示例',
		title: '在浏览器里直接试玩',
		text: '六个由纯 Go 编译为 WebAssembly 的真实示例。点击任意卡片在新标签页打开演示舞台，随时切换不同游戏。',
		play: '试玩',
		allDemos: '打开完整演示页',
	},
};

export default function DemoShowcase(props: { lang: string }): JSX.Element {
	const zh = () => props.lang === 'zh';
	const t = () => (zh() ? words.zh : words.en);

	return (
		<section id="examples" class="section section--band">
			<div class="container">
				<div class="section-head">
					<p class="eyebrow">{t().eyebrow}</p>
					<h2>{t().title}</h2>
					<p>{t().text}</p>
				</div>
				<div class="game-demos">
					<For each={GAME_EXAMPLES}>
						{(ex) => {
							const videoSrc = videos[ex.id];
							return (
								<a
									class="game-demo-card"
									href={resolveDevHref(`${gameDemo}?example=${ex.id}`)}
									target="_blank"
									rel="noopener noreferrer"
								>
									<div class="game-demo-card__media">
										{videoSrc ? (
											<LoopVideo
												src={videoSrc}
												poster={posters[ex.id]}
												label={ex.title}
												pixelated={Boolean(ex.pixelated)}
											/>
										) : (
											<img
												src={posters[ex.id]}
												alt={ex.title}
												class={{ 'is-pixelated': Boolean(ex.pixelated), 'is-portrait': ex.orientation === 'portrait' }}
											/>
										)}
										<span class="game-demo-card__genre">{zh() ? ex.genre.zh : ex.genre.en}</span>
										<span class="game-demo-card__play-pill" aria-hidden="true">
											<svg viewBox="0 0 24 24" width="12" height="12">
												<path d="M7 5.5v13l11-6.5z" fill="currentColor" />
											</svg>
											{t().play}
											<KitIcon name="external" size="0.72rem" />
										</span>
									</div>
									<div class="game-demo-card__body">
										<div class="game-demo-card__head">
											<h3>{ex.title}</h3>
											<KitIcon name="external" size="0.85rem" class="game-demo-card__ext" />
										</div>
										<p>{zh() ? ex.summary.zh : ex.summary.en}</p>
										<ul class="game-demo-card__pkgs">
											<For each={ex.packages}>{(pkg) => <li>{pkg}</li>}</For>
										</ul>
									</div>
								</a>
							);
						}}
					</For>
				</div>
				<div class="game-demos__actions">
					<a class="button secondary" href={resolveDevHref(gameDemo)} target="_blank" rel="noopener noreferrer">
						{t().allDemos}
						<KitIcon name="external" size="0.85rem" class="external" />
					</a>
				</div>
			</div>
		</section>
	);
}
