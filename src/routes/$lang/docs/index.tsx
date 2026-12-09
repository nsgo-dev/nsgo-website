import { createFileRoute, notFound } from '@tanstack/solid-router';
import { docsByKey, sidebars } from 'virtual:nsgo-website/content';
import { DocsPage } from '../../../kit/components';
import { nsgoHead } from '../../../seo';
import { requireNonDefaultLang } from '../../-helpers';

export const Route = createFileRoute('/$lang/docs/')({
	loader: ({ params }) => {
		const lang = requireNonDefaultLang(params.lang);
		const doc = docsByKey[`${lang}:docs`];
		if (!doc) throw notFound();
		return { lang, doc, sidebar: sidebars[lang] ?? [] };
	},
	head: ({ loaderData }) =>
		loaderData
			? nsgoHead({
					lang: loaderData.lang,
					pathname: `/${loaderData.lang}/docs/`,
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
