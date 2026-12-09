import { createFileRoute, notFound } from '@tanstack/solid-router';
import { RoadmapPage } from '../kit/components';
import { site } from '../kit/site';
import { nsgoHead } from '../seo';

export const Route = createFileRoute('/roadmap')({
	beforeLoad: () => {
		if (!site.en.roadmap) throw notFound();
	},
	head: () =>
		nsgoHead({
			lang: 'en',
			pathname: '/roadmap/',
			title: site.en.t.roadmap.title,
			description: site.en.roadmap ? site.en.roadmap.description : site.en.description,
		}),
	component: () => <RoadmapPage lang="en" />,
});
