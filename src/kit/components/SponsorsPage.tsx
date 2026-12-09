// The sponsors page: invitation to sponsor (maintainers' cards or button), then tiers.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import type { Lang } from '../config';
import { site } from '../site';
import KIcon from './KIcon';
import { SiteLink } from './Link';
import Page from './Page';
import ActionButton from './home/ActionButton';
import SponsorTier from './sponsors/Tier';

export function SponsorsPage(props: { lang: Lang }): JSX.Element {
	const s = createMemo(() => site[props.lang]);
	const sp = createMemo(() => {
		const res = s().sponsors;
		if (!res) throw new Error('nsgo-website: SponsorsPage needs the sponsors setting');
		return res;
	});
	const t = () => s().t.sponsors;

	return (
		<Page lang={props.lang} title={t().title} description={sp().description}>
			<div class="home sponsors">
				<header class="sponsors-hero container" data-kubai-trigger="">
					<span class="sponsors-mark rise" style={{ '--i': 0 }}>
						<KIcon name="heart" size={32} color="#ec4899" />
					</span>
					<h1 id="_top" class="rise" style={{ '--i': 0 }}>
						{t().title}
					</h1>
					<p class="lead rise" style={{ '--i': 1 }}>
						{sp().description}
					</p>
					<Show
						when={sp().maintainers.length > 0}
						fallback={
							<div class="cta center rise" style={{ '--i': 2 }}>
								<ActionButton lang={props.lang} action={{ label: t().become, href: sp().href }} index={0} />
							</div>
						}
					>
						<ul id="become" class="maintainers rise" style={{ '--i': 2 }}>
							<For each={sp().maintainers}>
								{(m) => (
									<li class="maintainer">
										<div class="maintainer-who">
											<img class="maintainer-avatar" src={images[m.avatar]} alt="" width={56} height={56} />
											<div>
												<p class="maintainer-name">{m.name}</p>
												<p class="maintainer-login">{m.login}</p>
											</div>
										</div>
										<Show when={m.text}>{(text) => <p class="maintainer-text">{text()}</p>}</Show>
										<SiteLink class="button secondary maintainer-button" href={m.href} external data-kubai-trigger="">
											<KIcon name="heart" size={18} color="#ec4899" />
											{t().sponsor}
										</SiteLink>
									</li>
								)}
							</For>
						</ul>
					</Show>
				</header>

				<For each={sp().tiers}>{(tier) => <SponsorTier lang={props.lang} tier={tier} />}</For>
			</div>
		</Page>
	);
}

export default SponsorsPage;
