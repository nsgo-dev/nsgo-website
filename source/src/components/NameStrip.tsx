// A strip of the names of what an app works with, such as the agents it runs,
// under a line saying so and over a note.
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';

export interface NameStripWords {
	title: string;
	names: string[];
	note?: string;
}

export function NameStrip(props: { lang: string; words: { en: NameStripWords } & Record<string, NameStripWords> }): JSX.Element {
	const t = () => props.words[props.lang] ?? props.words.en;
	return (
		<section class="name-strip">
			<div class="container">
				<p class="name-strip__title">{t().title}</p>
				<ul class="name-strip__names">
					<For each={t().names}>{(name) => <li>{name}</li>}</For>
				</ul>
				<Show when={t().note}>{(note) => <p class="name-strip__note">{note()}</p>}</Show>
			</div>
		</section>
	);
}

export default NameStrip;
