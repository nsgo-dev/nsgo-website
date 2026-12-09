import { createFileRoute } from '@tanstack/solid-router';
import { HomePage } from '../../kit/components';
import { site } from '../../kit/site';
import { nsgoHead } from '../../seo';
import { requireNonDefaultLang } from '../-helpers';

export const Route = createFileRoute('/$lang/')({
	loader: ({ params }) => ({ lang: requireNonDefaultLang(params.lang) }),
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const lang = loaderData.lang;
		return nsgoHead({
			lang,
			pathname: `/${lang}/`,
			title: site[lang].title,
			description: site[lang].description,
			kind: 'home',
		});
	},
	component: () => {
		const data = Route.useLoaderData();
		return <HomePage lang={data().lang} />;
	},
});
