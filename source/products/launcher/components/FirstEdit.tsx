// The first app's own code beside its window. Its name in the code is a field:
// what the reader writes there, the window shows.
import type { JSX } from '@solidjs/web';
import { createSignal, onSettled } from 'solid-js';
import * as app from '../code/app.go?highlight';
import { FirstApp } from './FirstApp';

const NAME = 'myapp';

const fields = { en: 'The app’s name in the code', zh: '代码里的应用名字' };

export default function FirstEdit(props: { lang: string }): JSX.Element {
	const [name, setName] = createSignal(NAME);

	let code: HTMLDivElement | undefined;
	onSettled(() => {
		// The highlighted code is plain HTML; the name in it becomes a field once the page runs.
		const token = [...(code?.querySelectorAll('span') ?? [])].find((el) => !el.children.length && el.textContent === `"${NAME}"`);
		if (!token) return;
		const field = document.createElement('input');
		field.type = 'text';
		field.value = NAME;
		field.maxLength = 18;
		field.spellcheck = false;
		field.autocomplete = 'off';
		field.setAttribute('aria-label', props.lang === 'zh' ? fields.zh : fields.en);
		const fit = () => field.style.setProperty('--chars', String(Math.max(2, [...field.value].reduce((n, c) => n + (c > '\u2e7f' ? 2 : 1), 0))));
		field.addEventListener('input', () => {
			fit();
			setName(field.value);
		});
		fit();
		token.replaceChildren('"', field, '"');
	});

	return (
		<div class="lnch-edit">
			<div class="home-code-window" lang="en">
				<div class="home-code-bar" aria-hidden="true">
					<span class="home-code-dots">
						<span />
						<span />
						<span />
					</span>
					<span class="home-code-lang">go</span>
				</div>
				<div class="expressive-code">
					<div class="frame" ref={(el) => (code = el)} innerHTML={app.html} />
				</div>
			</div>
			<FirstApp title={name()} />
		</div>
	);
}
