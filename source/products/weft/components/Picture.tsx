// A picture of the app in the page's language and theme. Both themes' images
// are in the page, and the lazy one that CSS hides is never downloaded.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import type { Shot } from './shots';

const THEMES = ['light', 'dark'] as const;

export interface PictureProps {
	lang: string;
	shot: Shot;
	alt: string;
	/** The width it is shown at, when the shot has a smaller file too. */
	sizes?: string;
	/** The one picture of the first screen. */
	first?: boolean;
}

export function Picture(props: PictureProps): JSX.Element {
	const pictures = () => props.shot.pictures[props.lang === 'zh' ? 'zh' : 'en'];
	const srcset = (theme: (typeof THEMES)[number]) => {
		const { src, small } = pictures()[theme];
		return small ? `${small} ${props.shot.smallWidth}w, ${src} ${props.shot.width}w` : undefined;
	};
	return (
		<For each={THEMES}>
			{(theme) => (
				<img
					class={`${theme}-only`}
					loading="lazy"
					decoding="async"
					fetchpriority={props.first ? 'high' : undefined}
					sizes={props.sizes}
					srcset={srcset(theme)}
					src={pictures()[theme].src}
					width={props.shot.width}
					height={props.shot.height}
					alt={props.alt}
				/>
			)}
		</For>
	);
}

/** A picture in a phone's frame, which scales with the width it is given. */
export function Phone(props: PictureProps & { class?: string }): JSX.Element {
	return (
		<div class={`weft-phone ${props.class ?? ''}`}>
			<div class="weft-phone__frame">
				<Picture lang={props.lang} shot={props.shot} alt={props.alt} />
			</div>
		</div>
	);
}
