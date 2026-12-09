import { createFileRoute } from '@tanstack/solid-router';
import { communityByLang } from 'virtual:nsgo-website/content';
import CommunityList from '../../components/CommunityList';
import { communityCopies } from '../../lib/community-copy';
import { nsgoHead } from '../../seo';

export const Route = createFileRoute('/community/')({
	head: () =>
		nsgoHead({
			lang: 'en',
			pathname: '/community/',
			title: communityCopies.en.title,
			description: communityCopies.en.description,
			kind: 'community-index',
		}),
	component: () => <CommunityList lang="en" posts={communityByLang.en ?? []} />,
});
