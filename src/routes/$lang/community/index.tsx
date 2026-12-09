import { createFileRoute } from '@tanstack/solid-router';
import { communityByLang } from 'virtual:nsgo-website/content';
import CommunityList from '../../../components/CommunityList';
import { communityCopies } from '../../../lib/community-copy';
import { nsgoHead } from '../../../seo';
import { requireNonDefaultLang } from '../../-helpers';

export const Route = createFileRoute('/$lang/community/')({
	loader: ({ params }) => ({ lang: requireNonDefaultLang(params.lang) }),
	head: ({ loaderData }) => {
		if (!loaderData) return {};
		const lang = loaderData.lang;
		return nsgoHead({
			lang,
			pathname: `/${lang}/community/`,
			title: communityCopies[lang].title,
			description: communityCopies[lang].description,
			kind: 'community-index',
		});
	},
	component: () => {
		const data = Route.useLoaderData();
		return <CommunityList lang={data().lang} posts={communityByLang[data().lang] ?? []} />;
	},
});
