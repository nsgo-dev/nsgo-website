// The hero's picture of NSGo TSX: the README's App.tsx beside the native view
// it draws. Pressing the view counts and subtly highlights the reactive line,
// as the code does; drawn in CSS, not taken from a running app.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';

const words = {
	en: {
		label: 'App.tsx beside the native view it draws',
		native: 'Native view',
		press: 'Press to increment',
		tapHint: 'Tap anywhere',
		pressed: (n: number) => `Pressed ${n} times`,
	},
	zh: {
		label: 'App.tsx 和它绘制的原生视图',
		native: '原生视图',
		press: '点击计数',
		tapHint: '点按任意处',
		pressed: (n: number) => `Pressed ${n} times`,
	},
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
	const [pulsing, setPulsing] = createSignal(false);
	let timer: number | undefined;

	const press = () => {
		setCount((n) => n + 1);
		setPulsing(true);
		window.clearTimeout(timer);
		timer = window.setTimeout(() => setPulsing(false), 550);
	};

	return (
		<figure class="tsx-mock" aria-label={t().label}>
			<div class="tsx-mock__studio">
				<div class="tsx-mock__code" aria-hidden="true">
					<div class="tsx-mock__bar">
						<span class="tsx-mock__dots">
							<span />
							<span />
							<span />
						</span>
						<b>App.tsx</b>
						<span class="tsx-mock__pill">TSX · Tailwind</span>
					</div>
					<pre>
						<For each={code}>
							{(line, i) => (
								<code class={{ 'is-reactive': i() === 8 && pulsing() }}>
									<span class="tsx-mock__ln">{i() + 1}</span>
									<span class="tsx-mock__src">
										<For each={line}>{([text, kind]) => (kind ? <span class={`is-${kind}`}>{text}</span> : text)}</For>
									</span>
								</code>
							)}
						</For>
					</pre>
				</div>

				<div class="tsx-mock__device-wrap">
					<span class="tsx-mock__tag">{t().native}</span>
					<div class="tsx-mock__device">
						<div class="tsx-mock__status" aria-hidden="true">
							<span>9:41</span>
							<span class="tsx-mock__island" />
							<span class="tsx-mock__battery" />
						</div>
						<button type="button" class="tsx-mock__view" onClick={press} aria-label={t().press}>
							<span class="tsx-mock__counter">{count()}</span>
							<span class="tsx-mock__text">{t().pressed(count())}</span>
							<span class="tsx-mock__hint">{t().tapHint}</span>
						</button>
						<span class="tsx-mock__home" aria-hidden="true" />
					</div>
				</div>
			</div>
		</figure>
	);
}
