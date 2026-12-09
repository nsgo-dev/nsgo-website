import { createFileRoute } from '@tanstack/solid-router';
import { NotFoundPage } from '../kit/components/NotFoundPage';
import { docsUI } from '../kit/docs-ui';
import { nsgoHead } from '../seo';

export const Route = createFileRoute('/404')({
	head: () =>
		nsgoHead({
			lang: 'en',
			pathname: '/404.html',
			title: docsUI.en.notFoundTitle,
			description: docsUI.en.notFoundText,
			is404: true,
		}),
	component: () => <NotFoundPage lang="en" />,
});
