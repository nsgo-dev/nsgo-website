// One tier of sponsors, laid out by tier.layout, with an invitation to empty places.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import type { Lang } from '../../config';
import type { ResolvedSponsor, ResolvedTier } from '../../resolve';
import { useSite } from '../../site';
import KIcon from '../KIcon';
import { SiteLink } from '../Link';
import SectionHead from '../home/SectionHead';
import SponsorImage from './SponsorImage';

const LISTS = {
	featured: 'featured-wall',
	large: 'logo-wall large',
	small: 'logo-wall small',
	service: 'service-wall',
	avatar: 'avatar-wall',
	name: 'name-wall',
} as const;

const HEIGHTS = { featured: 48, large: 40, small: 24, service: 32, avatar: 56, name: 0 } as const;

function TileWrapper(props: { sponsor: ResolvedSponsor; class: string; title?: string; children?: JSX.Element }): JSX.Element {
	return (
		<Show
			when={props.sponsor.href}
			fallback={
				<div class={props.class} title={props.title}>
					{props.children}
				</div>
			}
		>
			{(href) => (
				<SiteLink class={props.class} href={href()} external title={props.title}>
					{props.children}
				</SiteLink>
			)}
		</Show>
	);
}

export interface SponsorTierProps {
	lang: Lang;
	tier: ResolvedTier;
	text?: string;
}

export function SponsorTier(props: SponsorTierProps): JSX.Element {
	const current = useSite(() => props.lang);
	const s = createMemo(() => {
		const resolved = current();
		if (!resolved.sponsors) throw new Error('nsgo-website: SponsorTier needs the sponsors setting');
		return resolved;
	});
	const sp = () => s().sponsors as Exclude<ReturnType<typeof s>['sponsors'], false>;
	const t = () => s().t.sponsors;
	const inviteExternal = () => sp().maintainers.length === 0;

	return (
		<section class="section sponsors-section">
			<div class="container">
				<SectionHead title={props.tier.title} text={props.text} />
				<ul class={LISTS[props.tier.layout]}>
					<For each={props.tier.sponsors}>
						{(sponsor) => {
							const layout = props.tier.layout;
							const renderImage = () =>
								sponsor.image ? (
									<SponsorImage sponsor={sponsor} height={HEIGHTS[layout]} decorative={layout === 'avatar'} />
								) : (
									<span class="logo-name">{sponsor.name}</span>
								);

							if (layout === 'featured') {
								return (
									<li>
										<TileWrapper sponsor={sponsor} class="featured-sponsor">
											<span class="featured-logo">{renderImage()}</span>
											<Show when={sponsor.text}>{(text) => <span class="featured-text">{text()}</span>}</Show>
										</TileWrapper>
									</li>
								);
							}
							if (layout === 'large' || layout === 'small') {
								return (
									<li>
										<TileWrapper sponsor={sponsor} class="logo-tile" title={sponsor.name}>
											{renderImage()}
										</TileWrapper>
									</li>
								);
							}
							if (layout === 'service') {
								return (
									<li>
										<TileWrapper sponsor={sponsor} class="service-tile">
											<span class="service-logo">{renderImage()}</span>
											<Show when={sponsor.text}>{(text) => <span class="service-text">{text()}</span>}</Show>
										</TileWrapper>
									</li>
								);
							}
							if (layout === 'avatar') {
								return (
									<li>
										<TileWrapper sponsor={sponsor} class="avatar-tile">
											<span class="avatar">
												{sponsor.image ? (
													<SponsorImage sponsor={sponsor} height={HEIGHTS.avatar} decorative />
												) : (
													sponsor.name.slice(0, 1)
												)}
											</span>
											<span class="avatar-name">{sponsor.name}</span>
										</TileWrapper>
									</li>
								);
							}
							return (
								<li>
									{sponsor.href ? (
										<SiteLink href={sponsor.href} external>
											{sponsor.name}
										</SiteLink>
									) : (
										sponsor.name
									)}
								</li>
							);
						}}
					</For>
					<Show when={props.tier.left > 0}>
						<li class="invite">
							{props.tier.layout === 'featured' ? (
								<SiteLink class="featured-sponsor invite-card" href={sp().invite} external={inviteExternal()} data-kubai-trigger="">
									<KIcon name="heart" size={28} color="#ec4899" />
									<span class="invite-label">{t().become}</span>
									<span class="invite-left">{t().left(props.tier.left)}</span>
								</SiteLink>
							) : props.tier.layout === 'avatar' ? (
								<SiteLink class="avatar-tile" href={sp().invite} external={inviteExternal()} title={t().left(props.tier.left)} data-kubai-trigger="">
									<span class="avatar invite-card">
										<KIcon name="heart" size={22} color="#ec4899" />
									</span>
									<span class="avatar-name">{t().become}</span>
								</SiteLink>
							) : (
								<SiteLink
									class={{
										'invite-card': true,
										'logo-tile': props.tier.layout === 'large' || props.tier.layout === 'small',
										'service-tile': props.tier.layout === 'service',
										'name-invite': props.tier.layout === 'name',
									}}
									href={sp().invite}
									external={inviteExternal()}
									title={t().left(props.tier.left)}
									data-kubai-trigger=""
								>
									<KIcon name="heart" size={props.tier.layout === 'name' ? 14 : 18} color="#ec4899" />
									<span class="invite-label">{t().become}</span>
									<Show when={props.tier.layout !== 'name' && props.tier.layout !== 'small'}>
										<span class="invite-left">{t().left(props.tier.left)}</span>
									</Show>
								</SiteLink>
							)}
						</li>
					</Show>
				</ul>
			</div>
		</section>
	);
}

export default SponsorTier;
