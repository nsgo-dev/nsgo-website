import { createFileRoute } from '@tanstack/solid-router';
import Benchmarks from '../../components/Benchmarks';
import { benchmarkCopies } from '../../lib/benchmark-copy';
import { nsgoHead } from '../../seo';
import { requireNonDefaultLang } from '../-helpers';

export const Route = createFileRoute('/$lang/benchmarks')({
	loader: ({ params }) => ({ lang: requireNonDefaultLang(params.lang) }),
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const lang = loaderData.lang;
		return nsgoHead({
			lang,
			pathname: `/${lang}/benchmarks/`,
			title: benchmarkCopies[lang].title,
			description: benchmarkCopies[lang].description,
		});
	},
	component: () => {
		const data = Route.useLoaderData();
		return <Benchmarks lang={data().lang} />;
	},
});
