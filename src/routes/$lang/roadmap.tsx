import { createFileRoute, notFound } from '@tanstack/solid-router';
import { RoadmapPage } from '../../kit/components';
import { site } from '../../kit/site';
import { nsgoHead } from '../../seo';
import { requireNonDefaultLang } from '../-helpers';

export const Route = createFileRoute('/$lang/roadmap')({
	loader: ({ params }) => {
		const lang = requireNonDefaultLang(params.lang);
		if (!site[lang].roadmap) throw notFound();
		return { lang };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const lang = loaderData.lang;
		const rm = site[lang].roadmap;
		return nsgoHead({
			lang,
			pathname: `/${lang}/roadmap/`,
			title: site[lang].t.roadmap.title,
			description: rm ? rm.description : site[lang].description,
		});
	},
	component: () => {
		const data = Route.useLoaderData();
		return <RoadmapPage lang={data().lang} />;
	},
});
