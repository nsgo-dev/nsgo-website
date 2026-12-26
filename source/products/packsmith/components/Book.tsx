// A pack's cover as the app draws it: a book with its name over the drawing.
import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import type { Pack } from '../packs';
import { cloth, covers } from './covers';

export default function Book(props: { pack: Pack; lang: 'en' | 'zh' }): JSX.Element {
	return (
		<span class={{ 'ps-cover': true, 'is-plain': !covers[props.pack.id] }} style={{ '--cloth': cloth[props.pack.id] }} aria-hidden="true">
			<Show when={covers[props.pack.id]}>
				{(art) => (
					<>
						<img class="ps-cover__light" src={art().light} alt="" width={180} height={240} loading="lazy" />
						<img class="ps-cover__dark" src={art().dark} alt="" width={180} height={240} loading="lazy" />
					</>
				)}
			</Show>
			<b>{props.pack.name[props.lang]}</b>
		</span>
	);
}
