import { createFileRoute, notFound } from '@tanstack/solid-router';
import { SponsorsPage } from '../kit/components';
import { site } from '../kit/site';
import { nsgoHead } from '../seo';

export const Route = createFileRoute('/sponsors')({
	beforeLoad: () => {
		if (!site.en.sponsors) throw notFound();
	},
	head: () =>
		nsgoHead({
			lang: 'en',
			pathname: '/sponsors/',
			title: site.en.t.sponsors.title,
			description: site.en.sponsors ? site.en.sponsors.description : site.en.description,
		}),
	component: () => <SponsorsPage lang="en" />,
});
