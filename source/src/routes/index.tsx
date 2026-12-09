import { createFileRoute } from '@tanstack/solid-router';
import { HomePage } from '../kit/components/HomePage';
import { first, rootProduct, sites } from '../kit/site';
import { pageHead } from '../seo';

export const Route = createFileRoute('/')({
	head: () => {
		const s = sites[rootProduct][first];
		return pageHead({
			product: rootProduct,
			lang: first,
			pathname: '/',
			title: s.title,
			description: s.description,
			kind: 'home',
		});
	},
	component: () => <HomePage lang={first} />,
});
