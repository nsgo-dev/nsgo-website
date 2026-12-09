import { createFileRoute } from '@tanstack/solid-router';
import { NotFoundPage } from '../kit/components/NotFoundPage';
import { docsUI } from '../kit/docs-ui';
import { rootProduct } from '../kit/site';
import { pageHead } from '../seo';

export const Route = createFileRoute('/404')({
	head: () =>
		pageHead({
			product: rootProduct,
			lang: 'en',
			pathname: '/404.html',
			title: docsUI.en.notFoundTitle,
			description: docsUI.en.notFoundText,
			is404: true,
		}),
	component: () => <NotFoundPage lang="en" />,
});
