// Animated CC0 pixel-art cavern scene brought over from NSGo Game's original
// homepage: Cave Run's hero sprints across scrolling ground, hops over oncoming
// slimes beside spinning gems, glowing crystals and a pulsing amethyst portal.
import type { JSX } from '@solidjs/web';
import { gameDemo } from '../../../src/gallery';
import { KitIcon } from '../../../src/kit/icons';
import { resolveDevHref } from '../../../src/kit/site';

const words = {
	en: {
		eyebrow: 'Live 60 Hz sprites',
		title: 'One command to your first playable build',
		command: 'go run github.com/nsgo-dev/game/cmd/game@latest new mygame',
		play: 'Play Cave Run',
		docs: 'Read the tutorial',
	},
	zh: {
		eyebrow: '60 Hz 精灵动画',
		title: '一条命令，跑起你的第一个可玩版本',
		command: 'go run github.com/nsgo-dev/game/cmd/game@latest new mygame',
		play: '试玩 Cave Run',
		docs: '阅读入门教程',
	},
};

export default function CavernRunner(props: { lang: string }): JSX.Element {
	const zh = () => props.lang === 'zh';
	const t = () => (zh() ? words.zh : words.en);
	const tutorialHref = () => (zh() ? '/zh/game/docs/tutorial/' : '/game/docs/tutorial/');

	return (
		<section class="section">
			<div class="container">
				<div class="game-cavern">
					<div class="game-cavern__copy">
						<span class="game-px game-sprite-gem game-hover" aria-hidden="true" />
						<p class="game-cavern__eyebrow">{t().eyebrow}</p>
						<h2>{t().title}</h2>
						<code class="game-cavern__cmd">{t().command}</code>
						<div class="game-cavern__actions">
							<a class="button primary" href={tutorialHref()}>
								{t().docs}
								<KitIcon name="right-arrow" size="1rem" />
							</a>
							<a
								class="button game-cavern__glass"
								href={resolveDevHref(`${gameDemo}?example=caverun`)}
								target="_blank"
								rel="noopener noreferrer"
							>
								{t().play}
								<KitIcon name="external" size="0.85rem" />
							</a>
						</div>
					</div>
					<div class="game-cavern__scene" aria-hidden="true">
						<span class="game-px game-sprite-crystal game-wide-only" style={{ left: '6%', bottom: '72px' }} />
						<span
							class="game-px game-sprite-crystal game-wide-only"
							style={{ right: '22%', bottom: '72px', transform: 'scaleX(-1)' }}
						/>
						<span class="game-px game-sprite-portal" style={{ right: '6%', bottom: '72px' }} />
						<span class="game-cavern__mover" style={{ bottom: '138px', 'animation-delay': '-1.5s' }}>
							<span class="game-px game-sprite-gem" />
						</span>
						<span class="game-cavern__mover" style={{ bottom: '120px', 'animation-delay': '-4.2s' }}>
							<span class="game-px game-sprite-gem" />
						</span>
						<span class="game-cavern__mover" style={{ bottom: '72px' }}>
							<span class="game-px game-sprite-slime" />
						</span>
						<span class="game-cavern__hop" style={{ left: '18%', bottom: '72px' }}>
							<span class="game-px game-sprite-run" />
						</span>
						<div class="game-cavern__ground" />
					</div>
				</div>
			</div>
		</section>
	);
}
