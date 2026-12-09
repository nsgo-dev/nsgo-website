// Vite plugin for the site kit: serves the project's settings, assets, Kubai
// icons, and pre-compiled Markdown content as virtual modules, wires dev
// middlewares for public/ sub-indexes (/gallery/, /live/) and static endpoints,
// and finalizes the static dist/ directory with Pagefind indexing on build.
import { cpSync, createReadStream, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path, { isAbsolute, resolve } from 'node:path';
import type { Plugin } from 'vite';
import type { SiteOptions } from './config';
import { buildStaticEndpoints, compileAllContent, type CompiledContent, type StaticEndpoint } from './content-loader';
import { assetsOf, languagesOf, localize, resolveSite } from './resolve';
import { loadRoadmap, type Roadmap } from './roadmap';
import { loadStars } from './stars';

const require = createRequire(import.meta.url);

const MODULES = {
	options: 'virtual:nsgo-website/options',
	assets: 'virtual:nsgo-website/assets',
	icons: 'virtual:nsgo-website/icons',
	content: 'virtual:nsgo-website/content',
};

export function nsgoWebsitePlugin(given: SiteOptions): Plugin {
	let root = process.cwd();
	let base = '/';
	let resolvedOptions = given;
	let starsPromise: Promise<number | undefined> | undefined;
	let roadmapPromise: Promise<Roadmap | undefined> | undefined;
	let contentPromise: Promise<CompiledContent> | undefined;
	let endpointsPromise: Promise<Map<string, StaticEndpoint>> | undefined;

	const getStars = () => (starsPromise ??= loadStars(resolvedOptions.repo));
	const getRoadmap = () =>
		(roadmapPromise ??= (async () => {
			const r = resolveSite(resolvedOptions, languagesOf(resolvedOptions)[0], base.replace(/\/$/, '')).roadmap;
			if (!r) return undefined;
			const loaded = await loadRoadmap(r);
			if (loaded.status === 'missing') {
				console.warn(`[roadmap] left out: ${r.owner}/${r.name}#${r.tracking} not found`);
				resolvedOptions = { ...resolvedOptions, roadmap: false };
				return undefined;
			}
			return loaded;
		})());

	const getContent = () => (contentPromise ??= compileAllContent(resolvedOptions, root, base));
	const getEndpoints = () =>
		(endpointsPromise ??= buildStaticEndpoints(resolvedOptions, root, base).then(
			(list) => new Map(list.map((ep) => [ep.path, ep])),
		));

	const file = (p: string) => JSON.stringify(isAbsolute(p) ? p : resolve(root, p));

	return {
		name: 'nsgo-website',
		configResolved(config) {
			root = config.root;
			base = config.base || '/';
			for (const tier of given.sponsors ? given.sponsors.tiers : []) {
				if (tier.places !== undefined && tier.sponsors.length > tier.places) {
					console.warn(
						`[sponsors] ${localize(tier.title, languagesOf(given)[0])} has ${tier.sponsors.length} sponsors for ${tier.places} places`,
					);
				}
			}
		},
		configureServer(server) {
			// Watch docs/ so edits invalidate the virtual content module and reload.
			const docsPath = path.dirname(resolve(root, given.docs?.dir ?? './docs/public'));
			server.watcher.add(docsPath);
			const invalidateDocs = (changedFile: string) => {
				if (!changedFile.startsWith(docsPath)) return;
				contentPromise = undefined;
				endpointsPromise = undefined;
				const mod = server.moduleGraph.getModuleById(`\0${MODULES.content}`);
				if (mod) server.moduleGraph.invalidateModule(mod);
			};
			server.watcher.on('change', invalidateDocs);
			server.watcher.on('add', invalidateDocs);
			server.watcher.on('unlink', invalidateDocs);

			const publicDir = server.config.publicDir;
			server.middlewares.use(async (req, res, next) => {
				const url = new URL(req.url ?? '/', 'http://localhost');
				const pathname = decodeURIComponent(url.pathname);

				// Serve static XML/TXT/MD endpoints directly in dev mode.
				const endpoints = await getEndpoints();
				const ep = endpoints.get(pathname);
				if (ep) {
					res.writeHead(200, { 'Content-Type': ep.contentType });
					res.end(ep.body);
					return;
				}

				// GitHub Pages answers a folder of public/ with its index.html, as at /gallery/.
				const dir = pathname.replace(/\/$/, '');
				if (dir && existsSync(path.join(publicDir, dir, 'index.html'))) {
					if (!pathname.endsWith('/')) {
						res.writeHead(301, { Location: `${dir}/${url.search}` }).end();
						return;
					}
					req.url = `${dir}/index.html${url.search}`;
				}
				next();
			});
		},
		resolveId(id) {
			if (Object.values(MODULES).includes(id)) return `\0${id}`;
		},
		async load(id) {
			if (!id.startsWith('\0')) return;
			const name = id.slice(1);
			if (name === MODULES.options) {
				const [stars, roadmap] = await Promise.all([getStars(), getRoadmap()]);
				return [
					`export default ${JSON.stringify(resolvedOptions)};`,
					`export const stars = ${JSON.stringify(stars)};`,
					`export const roadmap = ${JSON.stringify(roadmap)};`,
				].join('\n');
			}
			if (name === MODULES.assets) {
				const { components, images } = assetsOf(resolvedOptions);
				return [
					...components.map((c, i) => `import c${i} from ${file(c)};`),
					...images.map((m, i) => `import m${i} from ${file(m)};`),
					`export const components = {${components.map((c, i) => `${JSON.stringify(c)}: c${i}`).join(', ')}};`,
					`export const images = {${images.map((m, i) => `${JSON.stringify(m)}: m${i}`).join(', ')}};`,
				].join('\n');
			}
			if (name === MODULES.icons) {
				const { icons } = assetsOf(resolvedOptions);
				return [
					...icons.map((iconName, i) => {
						let iconPath: string;
						try {
							iconPath = require.resolve(`kubai-icons/icons/${iconName}`);
						} catch {
							throw new Error(`nsgo-website: Kubai Icons has no icon named "${iconName}"`);
						}
						return `import k${i} from ${JSON.stringify(iconPath)};`;
					}),
					`export const icons = {${icons.map((iconName, i) => `${JSON.stringify(iconName)}: k${i}`).join(', ')}};`,
				].join('\n');
			}
			if (name === MODULES.content) {
				const content = await getContent();
				return [
					`export const sidebars = ${JSON.stringify(content.sidebars)};`,
					`export const docRoutes = ${JSON.stringify(content.docRoutes)};`,
					`export const docsByKey = ${JSON.stringify(content.docsByKey)};`,
					`export const communityByLang = ${JSON.stringify(content.communityByLang)};`,
					`export const communityPostsByKey = ${JSON.stringify(content.communityPostsByKey)};`,
					`export const codeBlocks = ${JSON.stringify(content.codeBlocks)};`,
				].join('\n');
			}
		},
	};
}

const MIME_TYPES: Record<string, string> = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'application/javascript; charset=utf-8',
	'.mjs': 'application/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.json': 'application/json; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.ico': 'image/x-icon',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.xml': 'application/xml; charset=utf-8',
	'.txt': 'text/plain; charset=utf-8',
	'.md': 'text/markdown; charset=utf-8',
	'.wasm': 'application/wasm',
	'.pf_meta': 'application/octet-stream',
	'.pf_fragment': 'application/octet-stream',
	'.pf_index': 'application/octet-stream',
	'.pagefind': 'application/octet-stream',
};

/**
 * Post-build & static preview plugin placed after `tanstackStart()` so it runs
 * after TanStack Start finishes prerendering all HTML pages into `dist/client/`.
 */
export function nsgoStaticOutputPlugin(given: SiteOptions): Plugin {
	let root = process.cwd();
	let base = '/';

	return {
		name: 'nsgo-website:static-output',
		enforce: 'post',
		configResolved(config) {
			root = config.root;
			base = config.base || '/';
		},
		buildApp: {
			order: 'post',
			async handler() {
				const distDir = path.join(root, 'dist');
				const clientDir = path.join(distDir, 'client');
				const serverDir = path.join(distDir, 'server');

				if (existsSync(clientDir)) {
					for (const entry of readdirSync(clientDir)) {
						const from = path.join(clientDir, entry);
						const to = path.join(distDir, entry);
						if (existsSync(to)) rmSync(to, { recursive: true, force: true });
						cpSync(from, to, { recursive: true });
					}
					rmSync(clientDir, { recursive: true, force: true });
				}
				if (existsSync(serverDir)) {
					rmSync(serverDir, { recursive: true, force: true });
				}
				const viteMeta = path.join(distDir, '.vite');
				if (existsSync(viteMeta)) rmSync(viteMeta, { recursive: true, force: true });

				// Write static non-HTML endpoints (sitemaps, robots, llms, markdown copies, RSS).
				const endpoints = await buildStaticEndpoints(given, root, base);
				for (const ep of endpoints) {
					const outPath = path.join(distDir, ep.path.replace(/^\/+/, ''));
					mkdirSync(path.dirname(outPath), { recursive: true });
					writeFileSync(outPath, ep.body, 'utf8');
				}
				console.log(`[nsgo-website] Static endpoints written: ${endpoints.length} files`);

				// Build Pagefind search index from the prerendered HTML files.
				const pagefind = await import('pagefind');
				const { index, errors: createErrors } = await pagefind.createIndex();
				if (!index || createErrors.length) {
					throw new Error(`Pagefind createIndex failed: ${createErrors.join('; ')}`);
				}
				const { page_count, errors: dirErrors } = await index.addDirectory({ path: distDir });
				if (dirErrors.length) {
					throw new Error(`Pagefind addDirectory failed: ${dirErrors.join('; ')}`);
				}
				const { errors: writeErrors } = await index.writeFiles({ outputPath: path.join(distDir, 'pagefind') });
				if (writeErrors.length) {
					throw new Error(`Pagefind writeFiles failed: ${writeErrors.join('; ')}`);
				}
				await pagefind.close();
				console.log(`[nsgo-website] Pagefind indexed ${page_count} pages into dist/pagefind/`);
			},
		},
		configurePreviewServer: {
			order: 'pre',
			handler(server) {
				const distDir = path.join(root, 'dist');
				server.middlewares.use((req, res, next) => {
					// Stay out of the way while TanStack Start runs its internal prerender server.
					if (existsSync(path.join(distDir, 'server'))) return next();

					const url = new URL(req.url ?? '/', 'http://localhost');
					const rel = decodeURIComponent(url.pathname.replace(/^\/+/, ''));
					let target = path.resolve(distDir, rel);
					if (!target.startsWith(distDir)) {
						res.statusCode = 403;
						res.end('Forbidden');
						return;
					}
					if (existsSync(target) && statSync(target).isDirectory()) {
						target = path.join(target, 'index.html');
					}
					if (existsSync(target) && statSync(target).isFile()) {
						const ext = path.extname(target).toLowerCase();
						res.setHeader('Content-Type', MIME_TYPES[ext] ?? 'application/octet-stream');
						createReadStream(target).pipe(res);
						return;
					}
					const notFound = path.join(distDir, '404.html');
					if (existsSync(notFound)) {
						res.statusCode = 404;
						res.setHeader('Content-Type', 'text/html; charset=utf-8');
						createReadStream(notFound).pipe(res);
						return;
					}
					res.statusCode = 404;
					res.end('Not found');
				});
			},
		},
	};
}
