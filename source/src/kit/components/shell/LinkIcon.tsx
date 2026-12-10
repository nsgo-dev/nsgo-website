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
