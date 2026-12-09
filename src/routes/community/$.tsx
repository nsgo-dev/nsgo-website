import { createFileRoute, notFound } from '@tanstack/solid-router';
import { communityPostsByKey } from 'virtual:nsgo-website/content';
import CommunityPostView from '../../components/CommunityPost';
import { nsgoHead } from '../../seo';
import { communityPostJsonLd, normalizeSplat } from '../-helpers';

export const Route = createFileRoute('/community/$')({
	loader: ({ params }) => {
		const slug = normalizeSplat(params._splat);
		const post = communityPostsByKey[`en:${slug}`];
		if (!post) throw notFound();
		return { post };
	},
	head: ({ loaderData }) =>
		loaderData
			? nsgoHead({
					lang: 'en',
					pathname: `/community/${loaderData.post.slug}/`,
					title: loaderData.post.title,
					description: loaderData.post.description,
					kind: 'community-post',
					jsonLd: communityPostJsonLd('en', loaderData.post),
				})
			: {},
	component: () => {
		const data = Route.useLoaderData();
		return <CommunityPostView lang="en" post={data().post} />;
	},
});
