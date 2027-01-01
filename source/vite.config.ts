import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { tanstackStart } from '@tanstack/solid-start/plugin/vite';
import solidPlugin from '@solidjs/vite-plugin';
import { BENCHMARK_DIR, benchmarksPlugin } from './products/nsgo/lib/benchmark-plugin';
import { packsmithWithRelease } from './products/packsmith/product';
import { loadPacksmithRelease } from './products/packsmith/release';
import settings from './site.config';
import { allPrerenderPaths } from './src/kit/content-loader';
import { fetchDocs, repoDirOf } from './src/kit/repos';
import { nsgoStaticOutputPlugin, nsgoWebsitePlugin } from './src/kit/vite-plugin';

const base = '/';
const rootDir = process.cwd();
const nsgo = settings.products.find((p) => p.id === 'nsgo')!;

export default defineConfig(async ({ command }) => {
	const release = await loadPacksmithRelease();
	const site = {
		...settings,
		products: settings.products.map((product) => product.id === 'packsmith' ? packsmithWithRelease(release) : product),
	};
	// A build reads each product's latest branch commit; the dev server keeps the clones it has.
	await fetchDocs(site, rootDir, { refresh: command === 'build', folders: { nsgo: [BENCHMARK_DIR] } });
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
		preview: {
			// Bind and expose the IPv4 loopback address so TanStack Start's prerenderer
			// fetches 127.0.0.1 directly instead of resolving dual-stack localhost, whose
			// 250ms Happy Eyeballs timeout fails on ::1 when a slow page blocks the event loop.
			host: '127.0.0.1',
		},
		optimizeDeps: {
			exclude: ['@ui-sdk/core'],
		},
		plugins: [
			{
				// The prerender fetches every page from a preview server. A long page, such
				// as Kiln's command reference, holds that server for seconds, and a kept-alive
				// connection it then closes as idle resets the next request sent on it; so
				// the server leaves idle connections to the client to close.
				name: 'nsgo-website:preview-connections',
				configurePreviewServer(server) {
					(server.httpServer as import('node:http').Server).keepAliveTimeout = 0;
				},
			} satisfies Plugin,
			nsgoWebsitePlugin(site, { packsmith: release?.tag }),
			benchmarksPlugin(repoDirOf(nsgo, rootDir)!),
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
			{
				// A page the prerender skipped would only be missing from the deploy.
				name: 'nsgo-website:prerender-check',
				// After TanStack Start's prerender and the static output's move into dist/.
				enforce: 'post',
				buildApp: {
					order: 'post',
					async handler() {
						const missing = pagePaths.filter((p) => !existsSync(path.join(rootDir, 'dist', p, 'index.html')));
						if (missing.length) throw new Error(`Pages not prerendered: ${missing.slice(0, 10).join(', ')}${missing.length > 10 ? ', …' : ''}`);
					},
				},
			} satisfies Plugin,
		],
	};
});
