// The hero's picture of NSGo TSX: the README's App.tsx beside the native view
// it draws. Pressing the view counts, as the code does; drawn in CSS, not
// taken from a running app.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';

const words = {
	en: { label: 'App.tsx beside the native view it draws', native: 'Native view', press: 'Press' },
	zh: { label: 'App.tsx 和它绘制的原生视图', native: '原生视图', press: '按一下' },
};

type Token = [text: string, kind?: 'k' | 's' | 'f' | 't' | 'a' | 'c'];

// The README's App.tsx, a line a row of tokens.
const code: Token[][] = [
	[['import', 'k'], [' { mount, signal, Text, View } '], ['from', 'k'], [' '], ['"nsgo"', 's'], [';']],
	[],
	[['function', 'k'], [' '], ['App', 'f'], ['() {']],
	[['  '], ['const', 'k'], [' count = '], ['signal', 'f'], ['('], ['0', 'c'], [');']],
	[['  '], ['return', 'k'], [' (']],
	[['    <'], ['View', 't'], [' '], ['class', 'a'], ['='], ['"gap-3 p-6"', 's']],
	[['      '], ['onPress', 'a'], ['={() => count.'], ['update', 'f'], ['((n) => n + '], ['1', 'c'], [')}>']],
	[['      <'], ['Text', 't'], [' '], ['class', 'a'], ['='], ['"text-lg font-bold"', 's'], ['>']],
	[['        Pressed {count()} times']],
	[['      </'], ['Text', 't'], ['>']],
	[['    </'], ['View', 't'], ['>']],
	[['  );']],
	[['}']],
	[],
	[['mount', 'f'], ['(App);']],
];

export default function AppMock(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	const [count, setCount] = createSignal(0);

	return (
		<figure class="tsx-mock" aria-label={t().label}>
			<div class="tsx-mock__code" aria-hidden="true">
				<div class="tsx-mock__bar">
					<span />
					<span />
					<span />
					<b>App.tsx</b>
				</div>
				<pre>
					<For each={code}>
						{(line) => (
							<code>
								<For each={line}>{([text, kind]) => (kind ? <span class={`is-${kind}`}>{text}</span> : text)}</For>
								{'\n'}
							</code>
						)}
					</For>
				</pre>
			</div>
			<div class="tsx-mock__device">
				<span class="tsx-mock__tag">{t().native}</span>
				<button type="button" class="tsx-mock__view" onClick={() => setCount((n) => n + 1)} aria-label={t().press}>
					<span class="tsx-mock__text">Pressed {count()} times</span>
				</button>
			</div>
		</figure>
	);
}
