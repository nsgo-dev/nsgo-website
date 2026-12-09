import type { JSX } from '@solidjs/web';
import { docsUI } from '../docs-ui';
import type { Lang } from '../locales';
import Page from './Page';

export function NotFoundPage(props: { lang?: Lang }): JSX.Element {
	const lang = () => props.lang ?? 'en';
	const ui = () => docsUI[lang()];

	return (
		<Page lang={lang()} title={ui().notFoundTitle} is404>
			<div class="not-found container">
				<h1>{ui().notFoundTitle}</h1>
				<p>{ui().notFoundText}</p>
			</div>
		</Page>
	);
}

export default NotFoundPage;
