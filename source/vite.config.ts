import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/solid-start/plugin/vite';
import solidPlugin from '@solidjs/vite-plugin';
import { BENCHMARK_DIR, benchmarksPlugin } from './products/nsgo/lib/benchmark-plugin';
import site from './site.config';
import { allPrerenderPaths } from './src/kit/content-loader';
import { fetchDocs, repoDirOf } from './src/kit/repos';
import { nsgoStaticOutputPlugin, nsgoWebsitePlugin } from './src/kit/vite-plugin';

const base = '/';
const rootDir = process.cwd();
const nsgo = site.products.find((p) => p.id === 'nsgo')!;

export default defineConfig(async ({ command }) => {
	// A build reads each product's latest branch commit; the dev server keeps the clones it has.
	fetchDocs(site, rootDir, { refresh: command === 'build', folders: { nsgo: [BENCHMARK_DIR] } });
	const pagePaths = command === 'build' ? await allPrerenderPaths(site, rootDir, base) : [];
	const pages =
		command === 'build'
			? [...pagePaths.map((p) => ({ path: p })), { path: '/404', prerender: { outputPath: '/404.html' } }]
			: [];

	return {
		base,
		server: {
			fs: {
				allow: ['..'],
			},
		},
		optimizeDeps: {
			exclude: ['@ui-sdk/core'],
		},
		plugins: [
			nsgoWebsitePlugin(site),
			benchmarksPlugin(repoDirOf(nsgo, rootDir)!),
			tanstackStart({
				prerender: {
					enabled: true,
					autoSubfolderIndex: true,
					autoStaticPathsDiscovery: false,
					crawlLinks: false,
					failOnError: true,
					concurrency: 8,
					// A long page, such as Kiln's command reference, can hold the server past
					// its keep-alive timeout, so a request on an idle connection is reset;
					// retrying sends it on a new one.
					retryCount: 2,
					retryDelay: 1000,
				},
				pages,
			}),
			solidPlugin({ ssr: true }),
			nsgoStaticOutputPlugin(site),
		],
	};
});
