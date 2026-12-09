import { createFileRoute, notFound } from '@tanstack/solid-router';
import { SponsorsPage } from '../../kit/components';
import { site } from '../../kit/site';
import { nsgoHead } from '../../seo';
import { requireNonDefaultLang } from '../-helpers';

export const Route = createFileRoute('/$lang/sponsors')({
	loader: ({ params }) => {
		const lang = requireNonDefaultLang(params.lang);
		if (!site[lang].sponsors) throw notFound();
		return { lang };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const lang = loaderData.lang;
		const sp = site[lang].sponsors;
		return nsgoHead({
			lang,
			pathname: `/${lang}/sponsors/`,
			title: site[lang].t.sponsors.title,
			description: sp ? sp.description : site[lang].description,
		});
	},
	component: () => {
		const data = Route.useLoaderData();
		return <SponsorsPage lang={data().lang} />;
	},
});
