// A highlighted file of code/ on the page's own ground, with a copy button.
import type { JSX } from '@solidjs/web';

export function Code(props: { lang: string; code: string; html: string }): JSX.Element {
	const zh = () => props.lang === 'zh';
	const copy = () => (zh() ? '复制代码' : 'Copy the code');
	return (
		<div class="expressive-code weft-code">
			<div class="frame">
				<div innerHTML={props.html} />
				<div class="copy">
					<button type="button" title={copy()} aria-label={copy()} data-copy-code={props.code} data-copied-label={zh() ? '已复制' : 'Copied'} />
				</div>
			</div>
		</div>
	);
}

export default Code;
