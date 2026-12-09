import { createFileRoute, notFound } from '@tanstack/solid-router';
import { docsByKey, sidebars } from 'virtual:nsgo-website/content';
import { DocsPage } from '../../kit/components';
import { nsgoHead } from '../../seo';

export const Route = createFileRoute('/docs/')({
	loader: () => {
		const doc = docsByKey['en:docs'];
		if (!doc) throw notFound();
		return { doc, sidebar: sidebars.en ?? [] };
	},
	head: ({ loaderData }) =>
		loaderData
			? nsgoHead({
					lang: 'en',
					pathname: '/docs/',
					title: loaderData.doc.title,
					description: loaderData.doc.description,
					kind: 'docs',
				})
			: {},
	component: () => {
		const data = Route.useLoaderData();
		return <DocsPage doc={data().doc} sidebar={data().sidebar} />;
	},
});
