// A picture of the app in the page's language and theme. Both themes' images
// are in the page, and the lazy one that CSS hides is never downloaded.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { shots, size } from './shots';

const THEMES = ['light', 'dark'] as const;

export function Shot(props: { lang: string; name: keyof typeof shots; alt: string }): JSX.Element {
	const pictures = () => shots[props.name][props.lang === 'zh' ? 'zh' : 'en'];
	return (
		<For each={THEMES}>
			{(theme) => <img class={`${theme}-only`} loading="lazy" decoding="async" src={pictures()[theme]} {...size} alt={props.alt} />}
		</For>
	);
}

export default Shot;
