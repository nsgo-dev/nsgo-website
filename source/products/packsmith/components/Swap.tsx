// Switching packs or combining them, to try with the real packs: which addons
// stay, which come in and which go off follows setup.Switch, requestPack and
// addPack in nsgo-dev/packsmith, and the question is the app's own.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import SectionHead from '../../../src/kit/components/home/SectionHead';
import { addons, clashes, packs } from '../packs';
import Book from './Book';

type Way = 'switch' | 'add';
const packOf = (id: string) => packs.find((p) => p.id === id)!;
/** The pack in use, and those to try next to it. */
const mine = packOf('damage');
const others = ['tank', 'healer', 'raid', 'pvp', 'gold', 'everyday', 'immersion-pack', 'blizzard'].map(packOf);

const clash = (a: string, b: string) => clashes.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

const words = {
	en: {
		title: 'Damage today, tank tomorrow',
		text: 'Switch to another pack, or add it to what you use. When two addons do the same job, Packsmith names the one it would turn off and asks you first.',
		aria: 'Try switching and combining packs',
		use: 'You use',
		next: 'You want',
		way: 'What to do with it',
		switch: 'Switch to This Pack',
		add: 'Add to Current',
		stay: 'Stay on',
		come: 'Come in',
		off: 'Go off',
		none: 'None',
		asks: 'Packsmith asks',
		switchTitle: (name: string) => `Switch to “${name}”?`,
		addTitle: (name: string) => `Add “${name}”?`,
		body: (names: string) => `Turns off ${names}. Nothing is deleted.`,
		and: ', ',
		calm: 'Nothing goes off, so there is no question to answer.',
		limit: 'Packsmith knows the clashes noted in its library, and only looks at addons it manages. It offers to take over the ones it knows among those you already had.',
	},
	zh: {
		title: '今天输出，明天坦克',
		text: '可以换成另一套，也可以加到现有插件里。两个插件做同一件事时，Packsmith 会说清要关闭哪一个，先问过你再动手。',
		aria: '试试更换和叠加整合包',
		use: '正在用',
		next: '还想要',
		way: '怎么处理',
		switch: '换成这套',
		add: '加到现有插件',
		stay: '保持开启',
		come: '新装',
		off: '关闭',
		none: '没有',
		asks: 'Packsmith 会问',
		switchTitle: (name: string) => `换成“${name}”？`,
		addTitle: (name: string) => `加入“${name}”？`,
		body: (names: string) => `会关闭 ${names}，不会删除。`,
		and: '、',
		calm: '没有插件会被关闭，也就不用问你。',
		limit: 'Packsmith 只知道插件库里记录的冲突，也只检查由它管理的插件。你原来就有的插件，它认识的可以交给它管理。',
	},
};

export default function Swap(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];
	const [next, setNext] = createSignal('tank');
	const [way, setWay] = createSignal<Way>('add');
	const pack = createMemo(() => packOf(next()));

	const result = createMemo(() => {
		const members = pack().addons;
		const goes = (id: string) => !members.includes(id) && (way() === 'switch' || members.some((m) => clash(m, id)));
		return {
			stay: mine.addons.filter((id) => !goes(id)),
			come: members.filter((id) => !mine.addons.includes(id)),
			off: mine.addons.filter(goes),
		};
	});
	/** Sorted as the app sorts them: capitals first. */
	const offNames = () =>
		result()
			.off.map((id) => addons[id].name)
			.sort()
			.join(t().and);

	return (
		<section class="section" id="switch">
			<div class="container">
				<SectionHead left title={t().title} text={t().text} />
				<div class="ps-swap" role="group" aria-label={t().aria}>
					<div class="ps-swap__packs">
						<div class="ps-swap__mine">
							<h3>{t().use}</h3>
							<Book pack={mine} lang={lang()} />
							<span>{mine.name[lang()]}</span>
						</div>
						<fieldset class="ps-swap__others">
							<legend>{t().next}</legend>
							<For each={others}>
								{(p) => (
									<label>
										<input type="radio" name="ps-next" value={p.id} checked={p.id === next()} onChange={() => setNext(p.id)} />
										<Book pack={p} lang={lang()} />
										<span>{p.name[lang()]}</span>
									</label>
								)}
							</For>
						</fieldset>
					</div>

					<div class="ps-swap__way" role="group" aria-label={t().way}>
						<For each={['switch', 'add'] as Way[]}>
							{(w) => (
								<button type="button" aria-pressed={w === way() ? 'true' : 'false'} onClick={() => setWay(w)}>
									{t()[w]}
								</button>
							)}
						</For>
					</div>

					<div class="ps-swap__result">
						<For each={['stay', 'come', 'off'] as const}>
							{(kind) => (
								<div class={`ps-swap__group is-${kind}`}>
									<h3>
										{t()[kind]} <b>{result()[kind].length}</b>
									</h3>
									<ul>
										<For each={result()[kind]} fallback={<li class="is-none">{t().none}</li>}>
											{(id) => <li>{addons[id].name}</li>}
										</For>
									</ul>
								</div>
							)}
						</For>
						<div class="ps-swap__ask" role="status">
							<Show when={result().off.length > 0} fallback={<p>{t().calm}</p>}>
								<h3>{t().asks}</h3>
								<strong>{way() === 'switch' ? t().switchTitle(pack().name[lang()]) : t().addTitle(pack().name[lang()])}</strong>
								<p>{t().body(offNames())}</p>
							</Show>
						</div>
					</div>
				</div>
				<p class="ps-note">{t().limit}</p>
			</div>
		</section>
	);
}
