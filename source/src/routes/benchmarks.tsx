import { createFileRoute } from '@tanstack/solid-router';
import Benchmarks from '../components/Benchmarks';
import { benchmarkCopies } from '../lib/benchmark-copy';
import { nsgoHead } from '../seo';

export const Route = createFileRoute('/benchmarks')({
	head: () =>
		nsgoHead({
			lang: 'en',
			pathname: '/benchmarks/',
			title: benchmarkCopies.en.title,
			description: benchmarkCopies.en.description,
		}),
	component: () => <Benchmarks lang="en" />,
});
