// The macOS window alone, its rounded corners and shadow drawn by the page.
import type { JSX } from '@solidjs/web';
import { altOf, shotOf } from './shots';

export function Mac(props: { lang: string; eager?: boolean; class?: string }): JSX.Element {
	return (
		<figure class={`hando-mac ${props.class ?? ''}`}>
			<img
				src={shotOf('macos', props.lang)}
				alt={altOf('macos', props.lang)}
				width={1600}
				height={1152}
				loading={props.eager ? 'eager' : 'lazy'}
				decoding="async"
			/>
		</figure>
	);
}

export default Mac;
