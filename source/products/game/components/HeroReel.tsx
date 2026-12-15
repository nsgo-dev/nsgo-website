// Interactive hero showcase reel for NSGo Game: switches live looping
// WebAssembly gameplay previews right above the fold, each opening directly
// in /game/demo/.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For } from 'solid-js';
import { gameDemo } from '../../../src/gallery';
import { KitIcon } from '../../../src/kit/icons';
import { resolveDevHref } from '../../../src/kit/site';
import caverunMp4 from '../assets/media/caverun.mp4';
import caverunImg from '../assets/media/caverun.webp';
import cryptquestMp4 from '../assets/media/cryptquest.mp4';
import cryptquestImg from '../assets/media/cryptquest.webp';
import lantern3dImg from '../assets/media/lantern3d.webp';
import starburstMp4 from '../assets/media/starburst.mp4';
import starburstImg from '../assets/media/starburst.webp';
import { GAME_EXAMPLES, type GameExample } from '../lib/examples';
import LoopVideo from './LoopVideo';

const FEATURED_IDS: GameExample['id'][] = ['caverun', 'cryptquest', 'starburst', 'lantern3d'];
const FEATURED = FEATURED_IDS.map((id) => GAME_EXAMPLES.find((ex) => ex.id === id)!);

const posters: Partial<Record<GameExample['id'], string>> = {
	caverun: caverunImg,
	cryptquest: cryptquestImg,
	starburst: starburstImg,
	lantern3d: lantern3dImg,
};

const videos: Partial<Record<GameExample['id'], string>> = {
	caverun: caverunMp4,
	cryptquest: cryptquestMp4,
	starburst: starburstMp4,
};

const words = {
	en: {
		label: 'Interactive NSGo Game gameplay reel',
		play: 'Play in browser',
		badge: '60 FPS · Pure Go',
	},
	zh: {
		label: 'NSGo Game 实机试玩预览',
		play: '浏览器直接试玩',
		badge: '60 FPS · 纯 Go',
	},
};

export default function HeroReel(props: { lang: string }): JSX.Element {
	const zh = () => props.lang === 'zh';
	const t = () => (zh() ? words.zh : words.en);
	const [activeId, setActiveId] = createSignal<GameExample['id']>('caverun');
	const current = createMemo(() => FEATURED.find((ex) => ex.id === activeId()) ?? FEATURED[0]);

	return (
		<figure class="game-reel" aria-label={t().label}>
			<div class="game-reel__stage">
				<div class="game-reel__viewport">
					<For each={FEATURED}>
						{(ex) => {
							const videoSrc = videos[ex.id];
							return (
								<div class={{ 'game-reel__slide': true, 'is-active': activeId() === ex.id }}>
									{videoSrc ? (
										<LoopVideo
											src={videoSrc}
											poster={posters[ex.id]!}
											label={ex.title}
											pixelated={Boolean(ex.pixelated)}
										/>
									) : (
										<img
											src={posters[ex.id]!}
											alt={ex.title}
											class={{ 'is-pixelated': Boolean(ex.pixelated) }}
										/>
									)}
								</div>
							);
						}}
					</For>
					<div class="game-reel__overlay">
						<span class="game-reel__fps">
							<i aria-hidden="true" />
							{t().badge}
						</span>
						<a
							class="game-reel__launch"
							href={resolveDevHref(`${gameDemo}?example=${current().id}`)}
							target="_blank"
							rel="noopener noreferrer"
						>
							<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
								<path d="M7 5.5v13l11-6.5z" fill="currentColor" />
							</svg>
							{t().play}
							<KitIcon name="external" size="0.78rem" />
						</a>
					</div>
				</div>
				<div class="game-reel__dock" role="tablist">
					<For each={FEATURED}>
						{(ex) => (
							<button
								type="button"
								role="tab"
								class={{ 'game-reel__tab': true, 'is-active': activeId() === ex.id }}
								aria-selected={activeId() === ex.id ? 'true' : 'false'}
								onClick={() => setActiveId(ex.id)}
							>
								<span class="game-reel__tab-title">{ex.title}</span>
								<span class="game-reel__tab-genre">{zh() ? ex.genre.zh : ex.genre.en}</span>
							</button>
						)}
					</For>
				</div>
			</div>
		</figure>
	);
}
