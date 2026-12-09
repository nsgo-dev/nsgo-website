// A section's eyebrow, title and words.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';

export interface SectionHeadProps {
	eyebrow?: string;
	title: string;
	text?: string;
	left?: boolean;
}

export function SectionHead(props: SectionHeadProps): JSX.Element {
	const phrases = createMemo(() => props.title.split(/(?<=[，、])/));

	return (
		<header class={{ 'section-head': true, left: Boolean(props.left) }}>
			<Show when={props.eyebrow}>{(eyebrow) => <p class="eyebrow">{eyebrow()}</p>}</Show>
			<h2>
				<For each={phrases()}>{(p) => <span class="phrase">{p}</span>}</For>
			</h2>
			<Show when={props.text}>{(text) => <p>{text()}</p>}</Show>
		</header>
	);
}

export default SectionHead;
