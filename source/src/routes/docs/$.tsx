import { createFileRoute, notFound } from '@tanstack/solid-router';
import { docsByKey, sidebars } from 'virtual:nsgo-website/content';
import { DocsPage } from '../../kit/components';
import { nsgoHead } from '../../seo';
import { normalizeSplat } from '../-helpers';

export const Route = createFileRoute('/docs/$')({
	loader: ({ params }) => {
		const sub = normalizeSplat(params._splat);
		const slug = sub ? `docs/${sub}` : 'docs';
		const doc = docsByKey[`en:${slug}`];
		if (!doc) throw notFound();
		return { doc, sidebar: sidebars.en ?? [] };
	},
	head: ({ loaderData }) =>
		loaderData
			? nsgoHead({
					lang: 'en',
					pathname: `/${loaderData.doc.slug}/`,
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
