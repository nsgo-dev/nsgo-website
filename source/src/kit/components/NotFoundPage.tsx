import type { JSX } from '@solidjs/web';
import { useRouterState } from '@tanstack/solid-router';
import { docsUI } from '../docs-ui';
import type { Lang } from '../locales';
import { langOfPath } from '../site';
import Page from './Page';

export function NotFoundPage(props: { lang?: Lang }): JSX.Element {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const lang = () => props.lang ?? langOfPath(pathname());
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
