import { createFileRoute, notFound } from '@tanstack/solid-router';
import { communityPostsByKey } from 'virtual:nsgo-website/content';
import CommunityPostView from '../../../components/CommunityPost';
import { nsgoHead } from '../../../seo';
import { communityPostJsonLd, normalizeSplat, requireNonDefaultLang } from '../../-helpers';

export const Route = createFileRoute('/$lang/community/$')({
	loader: ({ params }) => {
		const lang = requireNonDefaultLang(params.lang);
		const slug = normalizeSplat(params._splat);
		const post = communityPostsByKey[`${lang}:${slug}`];
		if (!post) throw notFound();
		return { lang, post };
	},
	head: ({ loaderData }) =>
		loaderData
			? nsgoHead({
					lang: loaderData.lang,
					pathname: `/${loaderData.lang}/community/${loaderData.post.slug}/`,
					title: loaderData.post.title,
					description: loaderData.post.description,
					kind: 'community-post',
					jsonLd: communityPostJsonLd(loaderData.lang, loaderData.post),
				})
			: {},
	component: () => {
		const data = Route.useLoaderData();
		return <CommunityPostView lang={data().lang} post={data().post} />;
	},
});
