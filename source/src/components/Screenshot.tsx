// An app's screenshot in the reader's language and appearance: the window
// alone, its shadow tinted. Both appearances' pictures are in the page and CSS
// shows the one the theme chooses, so switching the theme never loads late.
import type { JSX } from '@solidjs/web';

export interface ShotPictures {
	light: string;
	dark: string;
}

export interface ScreenshotProps {
	lang: string;
	/** The pictures by language; a language without its own takes English's. */
	pictures: { en: ShotPictures } & Record<string, ShotPictures>;
	alt: { en: string } & Record<string, string>;
	/** The pictures' width and height, so the page keeps their place before they load. */
	width: number;
	height: number;
	/** The shadow's tint. */
	tone?: string;
	/** The hero's picture loads at once; others load as they come near. */
	eager?: boolean;
}

export function Screenshot(props: ScreenshotProps): JSX.Element {
	const pictures = () => props.pictures[props.lang] ?? props.pictures.en;
	const alt = () => props.alt[props.lang] ?? props.alt.en;
	const loading = () => (props.eager ? 'eager' : 'lazy');

	return (
		<figure class="app-shot" style={props.tone ? { '--shot-tone': props.tone } : undefined}>
			<div class="app-shot__frame">
				<img
					class="app-shot__img app-shot__img--light"
					src={pictures().light}
					alt={alt()}
					width={props.width}
					height={props.height}
					loading={loading()}
					decoding="async"
				/>
				<img
					class="app-shot__img app-shot__img--dark"
					src={pictures().dark}
					alt={alt()}
					width={props.width}
					height={props.height}
					loading={loading()}
					decoding="async"
				/>
			</div>
		</figure>
	);
}

export default Screenshot;
