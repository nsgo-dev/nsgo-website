// The mark before a link in the header's menus: the account's avatar, the
// logo of one of NSGo's places, or a kit icon.
import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import nsgo from '../../assets/nsgo-app.png?url';
import telegram from '../../assets/telegram.svg?url';
import type { PlaceLogo } from '../../config';
import { KitIcon, type KitIconName } from '../../icons';
import type { ResolvedLink } from '../../resolve';

const picture = (src: string) => <img src={src} alt="" width={28} height={28} />;

const logos: Record<PlaceLogo, () => JSX.Element> = {
	nsgo: () => picture(nsgo),
	telegram: () => picture(telegram),
	// Inline, as its two colors are the theme's, which an image cannot read.
	'awesome-nsgo': () => (
		<svg aria-hidden="true" viewBox="0 0 32 32" width="100%" height="100%">
			<rect width="32" height="32" rx="9" fill="var(--text)" />
			<g transform="translate(1.6 0) skewX(-10)" fill="var(--bg)">
				<rect x="9.5" y="9" width="15" height="5.5" rx="2.75" />
				<rect x="10.5" y="17.5" width="9" height="5.5" rx="2.75" />
			</g>
			<path d="M24.5 16.5l1.1 2.6 2.6 1.1-2.6 1.1-1.1 2.6-1.1-2.6-2.6-1.1 2.6-1.1z" fill="var(--bg)" />
		</svg>
	),
};

/** The community places with a link elsewhere: Telegram in the header, Awesome NSGo on the projects page. */
const placesElsewhere = new Set<string>(['telegram', 'awesome-nsgo'] satisfies PlaceLogo[]);

/** The community place wearing one of the kit's logos, which the site links to beyond its community pages. */
export function placeLink(links: ResolvedLink[], logo: PlaceLogo): ResolvedLink | undefined {
	return links.find((link) => link.external && !link.avatar && link.icon === logo);
}

/** Whether a community place has its link elsewhere, so community pages need not repeat it. */
export const linkedElsewhere = (link: ResolvedLink) => link.external && !link.avatar && placesElsewhere.has(link.icon ?? '');

/** Telegram's paper plane alone, in its blue, for buttons that carry no frame of their own. */
export function TelegramPlane(props: { size?: string }): JSX.Element {
	return (
		<svg aria-hidden="true" viewBox="2.33 3.41 10 10" width={props.size ?? '1rem'} height={props.size ?? '1rem'}>
			<path
				fill="#2AABEE"
				d="M3.17,7.836 C5.788,6.743 7.533,6.022 8.406,5.673 C10.899,4.679 11.245,4.534 11.583,4.529 C11.657,4.527 11.839,4.558 11.98,4.676 C12.121,4.795 12.164,4.872 12.176,4.939 C12.187,5.006 12.186,5.215 12.174,5.334 C12.039,6.695 11.526,9.838 11.229,11.363 C11.103,12.009 10.855,12.225 10.615,12.246 C10.094,12.292 9.698,11.916 9.193,11.598 C8.403,11.101 8.139,10.918 7.372,10.433 C6.486,9.873 6.851,9.678 7.356,9.175 C7.488,9.044 9.678,7.046 9.711,6.863 C9.739,6.703 9.749,6.682 9.677,6.61 C9.604,6.538 9.517,6.547 9.461,6.559 C9.382,6.576 8.175,7.34 5.842,8.85 C5.483,9.086 5.159,9.201 4.868,9.195 C4.548,9.188 3.931,9.021 3.473,8.878 C2.91,8.702 2.463,8.61 2.502,8.312 C2.523,8.157 2.745,7.998 3.17,7.836 Z"
			/>
		</svg>
	);
}

export function LinkIcon(props: { link: ResolvedLink }): JSX.Element {
	const logo = () => logos[props.link.icon as PlaceLogo] as (() => JSX.Element) | undefined;

	return (
		<Show when={props.link.avatar || props.link.icon}>
			<span class={{ 'nav-icon': true, avatar: Boolean(props.link.avatar), logo: !props.link.avatar && Boolean(logo()) }}>
				{props.link.avatar
					? picture(images[props.link.avatar])
					: (logo()?.() ?? <KitIcon name={props.link.icon as KitIconName} size="1.05rem" />)}
			</span>
		</Show>
	);
}

export default LinkIcon;
