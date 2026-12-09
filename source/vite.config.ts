import { defineConfig } from 'vite';
import { tanstackStart } from '@tanstack/solid-start/plugin/vite';
import solidPlugin from '@solidjs/vite-plugin';
import site from './site.config';
import { allPrerenderPaths } from './src/kit/content-loader';
import { fetchDocs } from './src/kit/repos';
import { nsgoStaticOutputPlugin, nsgoWebsitePlugin } from './src/kit/vite-plugin';

const base = '/';
const rootDir = process.cwd();

export default defineConfig(async ({ command }) => {
	// A build reads the docs' latest commits; the dev server keeps the clones it has.
	fetchDocs(site, rootDir, { refresh: command === 'build' });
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
			tanstackStart({
				prerender: {
					enabled: true,
					autoSubfolderIndex: true,
					autoStaticPathsDiscovery: false,
					crawlLinks: false,
					failOnError: true,
					concurrency: 8,
				},
				pages,
			}),
			solidPlugin({ ssr: true }),
			nsgoStaticOutputPlugin(site),
		],
	};
});
