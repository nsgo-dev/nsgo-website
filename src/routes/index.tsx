import { createFileRoute } from '@tanstack/solid-router';
import { HomePage } from '../kit/components';
import { site } from '../kit/site';
import { nsgoHead } from '../seo';

export const Route = createFileRoute('/')({
	head: () =>
		nsgoHead({
			lang: 'en',
			pathname: '/',
			title: site.en.title,
			description: site.en.description,
			kind: 'home',
		}),
	component: () => <HomePage lang="en" />,
});
