// The home page's opening: status, headline, lead, actions, chips, and visual.
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import type { Lang, ProductHeroLayout } from '../../config';
import type { ResolvedAction } from '../../resolve';
import ActionButton from './ActionButton';

export interface HeroProps {
	lang: Lang;
	layout?: ProductHeroLayout;
	status?: string;
	statusHref?: string;
	headline: [string, string];
	lead: string;
	actions?: ResolvedAction[];
	chips?: string[];
	visual?: JSX.Element;
}

export function Hero(props: HeroProps): JSX.Element {
	const hasVisual = () => Boolean(props.visual);
	const isSplit = () => props.layout === 'split' && hasVisual();

	return (
		<section class="hero">
			<div class={{ container: true, 'hero-row': true, single: !hasVisual(), 'hero-row--split': isSplit() }}>
				<div class="hero-copy">
					<Show when={props.status}>
						{(status) => (
							<Show
								when={props.statusHref}
								fallback={
									<p class="status-pill rise" style={{ '--i': 0 }}>
										<span class="dot" aria-hidden="true" />
										{status()}
									</p>
								}
							>
								{(href) => (
									<a class="status-pill rise" style={{ '--i': 0 }} href={href()} target="_blank" rel="noopener noreferrer">
										<span class="dot" aria-hidden="true" />
										{status()}
									</a>
								)}
							</Show>
						)}
					</Show>
					<h1 id="_top" class="headline rise" style={{ '--i': 0 }}>
						<span>{props.headline[0]}</span>
						<span class="accent">{props.headline[1]}</span>
					</h1>
					<p class="lead rise" style={{ '--i': 1 }}>
						{props.lead}
					</p>
					<Show when={(props.actions?.length ?? 0) > 0}>
						<div class="cta rise" style={{ '--i': 2 }}>
							<For each={props.actions ?? []}>
								{(action, index) => <ActionButton lang={props.lang} action={action} index={index()} />}
							</For>
						</div>
					</Show>
					<Show when={(props.chips?.length ?? 0) > 0}>
						<ul class="hero-meta rise" style={{ '--i': 3 }}>
							<For each={props.chips ?? []}>{(m) => <li>{m}</li>}</For>
						</ul>
					</Show>
				</div>
				<Show when={props.visual}>
					<div class="hero-stage rise" style={{ '--i': 1 }}>
						{props.visual}
					</div>
				</Show>
			</div>
		</section>
	);
}

export default Hero;
