// The hero of Packsmith: its ready-made packs as books on a shelf, as the app
// shows them, each as thick as it has addons. The one pulled out faces the
// reader, and below the shelf is what is in it.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For } from 'solid-js';
import { SiteLink } from '../../../src/kit/components/Link';
import { addons, packs } from '../packs';
import Book from './Book';
import { cloth } from './covers';

const words = {
	en: {
		shelf: 'Ready-made packs',
		count: (n: number) => `${n} addons. The thicker the book, the more there are.`,
	},
	zh: {
		shelf: '现成的整合包',
		count: (n: number) => `${n} 个插件。书越厚，插件越多。`,
	},
};

/** A phone has two shelves, a wider window joins them into one. */
const FIRST = 9;
const rows = [packs.slice(0, FIRST), packs.slice(FIRST)];
/** Books are not all of a height; each keeps its own. */
const heights = [0.94, 0.88, 0.97, 0.91, 0.86, 0.95, 0.9];

export default function Shelf(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];
	const [open, setOpen] = createSignal('raid');
	const pack = createMemo(() => packs.find((p) => p.id === open())!);

	let root: HTMLElement | undefined;
	const onKeyDown = (e: KeyboardEvent) => {
		const at = packs.findIndex((p) => p.id === open());
		const to = { ArrowRight: at + 1, ArrowLeft: at - 1 + packs.length, Home: 0, End: packs.length - 1 }[e.key];
		if (to === undefined || e.metaKey || e.ctrlKey || e.altKey) return;
		e.preventDefault();
		const next = packs[to % packs.length].id;
		setOpen(next);
		root?.querySelector<HTMLElement>(`#ps-book-${next}`)?.focus({ preventScroll: true });
	};

	return (
		<div class="ps-shelf" ref={(el) => (root = el)}>
			<div class="ps-shelf__rows" role="tablist" aria-label={t().shelf} onKeyDown={onKeyDown}>
				<For each={rows}>
					{(row, r) => (
						<div class="ps-shelf__row" role="presentation">
							<For each={row}>
								{(p, i) => (
									<button
										type="button"
										role="tab"
										id={`ps-book-${p.id}`}
										class="ps-book"
										aria-label={p.name[lang()]}
										aria-selected={p.id === open() ? 'true' : 'false'}
										aria-controls="ps-pack"
										tabindex={p.id === open() ? 0 : -1}
										style={{ '--cloth': cloth[p.id], '--thick': p.addons.length + 2, '--tall': heights[(r() * FIRST + i()) % heights.length] }}
										onClick={() => setOpen(p.id)}
									>
										<span class="ps-book__spine" aria-hidden="true">
											{p.name[lang()]}
										</span>
										<Book pack={p} lang={lang()} />
									</button>
								)}
							</For>
						</div>
					)}
				</For>
			</div>

			<div class="ps-pack" id="ps-pack" role="tabpanel" aria-labelledby={`ps-book-${open()}`}>
				<div class="ps-pack__about">
					<h2>{pack().name[lang()]}</h2>
					<p>{pack().text[lang()]}</p>
					<p class="ps-pack__count">{t().count(pack().addons.length)}</p>
				</div>
				<ul class="ps-pack__addons">
					<For each={pack().addons}>
						{(id) => (
							<li>
								<SiteLink href={`https://github.com/${addons[id].repo}`} external>
									{addons[id].name}
								</SiteLink>
								<span>{addons[id].text[lang()]}</span>
							</li>
						)}
					</For>
				</ul>
			</div>
		</div>
	);
}
