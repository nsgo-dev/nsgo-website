// Vite plugin for the site kit: serves the products' settings, assets, Kubai
// icons, home code blocks, and on-demand Markdown content (in-memory on SSR,
// per-page JSON over HTTP on client), serves each product's public folder
// under its path, wires dev middlewares for /assets/data/, public/ sub-indexes
// (/gallery/, /live/) and static endpoints, and finalizes dist/ with Pagefind.
import { cpSync, createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path, { isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import type { Lang, SiteOptions } from './config';
import {
	buildStaticEndpoints,
	compileCodeBlocks,
	getContentStore,
	invalidateContentStore,
	sharedDocs,
	type StaticEndpoint,
} from './content-loader';
import { highlightPre } from './markdown';
import { docsDirOf, releaseOf } from './repos';
import { assetsOf, languagesOf, localize, orgOf, productPrefix, productsOf } from './resolve';
import { loadOrgRepos, type OrgRepo } from './org-repos';
import { loadStars } from './stars';

const require = createRequire(import.meta.url);
const contentLoaderPath = fileURLToPath(new URL('./content-loader.ts', import.meta.url));

const MODULES = {
	options: 'virtual:nsgo-website/options',
	assets: 'virtual:nsgo-website/assets',
	icons: 'virtual:nsgo-website/icons',
	codeBlocks: 'virtual:nsgo-website/code-blocks',
	content: 'virtual:nsgo-website/content',
};
const CONTENT_SSR = `${MODULES.content}:ssr`;
const CONTENT_CLIENT = `${MODULES.content}:client`;

/** An import of a source file with this query gives its code and its highlighted HTML. */
const HIGHLIGHT = '?highlight';

const EMPTY_MAP = { mappings: '' } as const;

function isStaticEndpointPath(pathname: string): boolean {
	return (
		pathname === '/robots.txt' ||
		/(?:^|\/)llms(?:-full)?\.txt$/.test(pathname) ||
		/^\/sitemap[^/]*\.xml$/.test(pathname) ||
		/(?:^|\/)docs\/.+\.md$/.test(pathname) ||
		/(?:^|\/)schemas\/[^/]+\.(?:json|yaml)$/.test(pathname) ||
		/\/community\/rss\.xml$/.test(pathname)
	);
}

/** Each product's public folder on disk, with the path it is served under. */
function publicDirs(site: SiteOptions, root: string): { prefix: string; dir: string }[] {
	return site.products.flatMap((p) => (p.public ? [{ prefix: productPrefix(site, p.id), dir: resolve(root, p.public) }] : []));
}

/** Products with published release data must never fall back to a possibly unpublished git tag. */
function releasesOf(site: SiteOptions, root: string, published: Record<string, string | undefined>): Record<string, string | undefined> {
	return Object.fromEntries(site.products.map((p) => [p.id, Object.hasOwn(published, p.id) ? published[p.id] : releaseOf(p, root)]));
}

/** Each product's share card per language, as a path of the site: its own, else its first language's. */
function shareCards(site: SiteOptions, root: string): Record<string, Record<string, string>> {
	const langs = languagesOf(site);
	return Object.fromEntries(
		site.products.map((p) => {
			const dir = p.public ? resolve(root, p.public, 'share') : undefined;
			const has = (lang: string) => Boolean(dir && existsSync(path.join(dir, `${lang}.png`)));
			const prefix = productPrefix(site, p.id);
			const cards: Record<string, string> = {};
			for (const lang of langs) {
				const pick = has(lang) ? lang : has(langs[0]) ? langs[0] : undefined;
				if (pick) cards[lang] = `${prefix}share/${pick}.png`;
			}
			return [p.id, cards];
		}),
	);
}

export function nsgoWebsitePlugin(given: SiteOptions, published: Record<string, string | undefined> = {}): Plugin {
	let root = process.cwd();
	let base = '/';
	let starsPromise: Promise<Record<string, number | undefined>> | undefined;
	let orgReposPromise: Promise<OrgRepo[]> | undefined;
	let codeBlocksPromise: Promise<Record<string, string>> | undefined;
	let endpointsPromise: Promise<Map<string, StaticEndpoint>> | undefined;
	productsOf(given);

	const getStars = () =>
		(starsPromise ??= Promise.all(
			[...given.products, ...(given.productLinks ?? [])]
				.flatMap((p) => (p.repo ? [p.repo.replace(/\/$/, '')] : []))
				.map(async (repo) => [repo, await loadStars(repo)] as const),
		).then(Object.fromEntries));

	const getOrgRepos = () =>
		(orgReposPromise ??= (() => {
			const org = orgOf(given);
			if (!org) return Promise.resolve([]);
			const configuredRepos = [...given.products, ...(given.productLinks ?? [])].flatMap((p) => (p.repo ? [p.repo] : []));
			return loadOrgRepos(org.owner, [...configuredRepos, ...(given.hiddenRepos ?? [])]);
		})());

	const getCodeBlocks = () => (codeBlocksPromise ??= compileCodeBlocks(given));
	const getEndpoints = () =>
		(endpointsPromise ??= buildStaticEndpoints(given, root, base).then(
			(list) => new Map(list.map((ep) => [ep.path, ep])),
		));

	const file = (p: string) => JSON.stringify(isAbsolute(p) ? p : resolve(root, p));

	return {
		name: 'nsgo-website',
		configResolved(config) {
			root = config.root;
			base = config.base || '/';
			for (const product of given.products) {
				for (const tier of product.sponsors ? product.sponsors.tiers : []) {
					if (tier.places !== undefined && tier.sponsors.length > tier.places) {
						console.warn(
							`[sponsors] ${product.id}: ${localize(tier.title, languagesOf(given)[0])} has ${tier.sponsors.length} sponsors for ${tier.places} places`,
						);
					}
				}
			}
		},
		configureServer(server) {
			// Watch the docs so edits invalidate the virtual content module and reload.
			const docsPaths = [
				resolve(root, '../docs/community'),
				...given.products.flatMap((p) => docsDirOf(p, root) ?? []),
			];
			server.watcher.add(docsPaths);
			const invalidateDocs = (changedFile: string) => {
				if (!docsPaths.some((dir) => changedFile.startsWith(dir))) return;
				invalidateContentStore(root, base);
				endpointsPromise = undefined;
				server.ws.send({ type: 'full-reload' });
			};
			server.watcher.on('change', invalidateDocs);
			server.watcher.on('add', invalidateDocs);
			server.watcher.on('unlink', invalidateDocs);

			const publicDir = server.config.publicDir;
			const productPublic = publicDirs(given, root).sort((a, b) => b.prefix.length - a.prefix.length);
			const dataPrefix = `${base}assets/data/`;
			server.middlewares.use(async (req, res, next) => {
				const url = new URL(req.url ?? '/', 'http://localhost');
				const pathname = decodeURIComponent(url.pathname);

				// Serve per-page JSON data on demand for client-side navigation in dev.
				if (pathname.startsWith(dataPrefix) && pathname.endsWith('.json')) {
					const rel = pathname.slice(dataPrefix.length, -'.json'.length);
					const store = getContentStore(given, root, base);
					let payload: unknown;
					let match: RegExpMatchArray | null;
					if ((match = rel.match(/^sidebars\/([^/]+)\/([^/]+)$/))) {
						payload = store.loadSidebar(match[1], match[2] as Lang);
					} else if ((match = rel.match(/^docs\/([^/]+)\/([^/]+)\/(.+)$/))) {
						payload = await store.loadDocOnly(match[1], match[2] as Lang, match[3]);
					} else if ((match = rel.match(/^community\/([^/]+)$/))) {
						payload = await store.loadCommunityList(match[1] as Lang);
					} else if ((match = rel.match(/^community\/([^/]+)\/(.+)$/))) {
						payload = await store.loadCommunityPost(match[1] as Lang, match[2]);
					}
					if (payload === undefined) {
						res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
						res.end('null');
						return;
					}
					res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-cache' });
					res.end(JSON.stringify(payload));
					return;
				}

				// Serve static XML/TXT/MD/schema endpoints directly in dev mode.
				if (isStaticEndpointPath(pathname)) {
					const endpoints = await getEndpoints();
					const ep = endpoints.get(pathname);
					if (ep) {
						const headers: Record<string, string> = { 'Content-Type': ep.contentType };
						if (ep.cors) headers['Access-Control-Allow-Origin'] = '*';
						res.writeHead(200, headers);
						res.end(ep.body);
						return;
					}
				}

				// A product's public files, under its path.
				const rel = pathname.slice(base.length);
				for (const { prefix, dir } of productPublic) {
					if (!rel.startsWith(prefix)) continue;
					let target = path.join(dir, rel.slice(prefix.length));
					if (!target.startsWith(dir) || !existsSync(target)) continue;
					if (statSync(target).isDirectory()) {
						const indexFile = path.join(target, 'index.html');
						if (!existsSync(indexFile)) continue;
						if (!pathname.endsWith('/')) {
							res.writeHead(301, { Location: `${pathname}/${url.search}` }).end();
							return;
						}
						target = indexFile;
					}
					if (statSync(target).isFile()) {
						res.setHeader('Content-Type', MIME_TYPES[path.extname(target).toLowerCase()] ?? 'application/octet-stream');
						createReadStream(target).pipe(res);
						return;
					}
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
		resolveId(id, _importer, options) {
			if (id === MODULES.content) {
				const isSSR = Boolean(options?.ssr || this.environment?.name === 'ssr');
				return `\0${isSSR ? CONTENT_SSR : CONTENT_CLIENT}`;
			}
			if (Object.values(MODULES).includes(id)) return `\0${id}`;
		},
		async load(id) {
			if (id.endsWith(HIGHLIGHT)) {
				const source = id.slice(0, -HIGHLIGHT.length);
				this.addWatchFile(source);
				const code = readFileSync(source, 'utf8').trimEnd();
				const html = await highlightPre(code, path.extname(source).slice(1));
				return {
					code: `export const code = ${JSON.stringify(code)};\nexport const html = ${JSON.stringify(html)};`,
					map: EMPTY_MAP,
					moduleType: 'js',
				};
			}
			if (!id.startsWith('\0')) return;
			const name = id.slice(1);
			if (name === MODULES.options) {
				const [stars, orgRepos] = await Promise.all([getStars(), getOrgRepos()]);
				return {
					code: [
						`export default ${JSON.stringify(given)};`,
						`export const releases = ${JSON.stringify(releasesOf(given, root, published))};`,
						`export const stars = ${JSON.stringify(stars)};`,
						`export const shares = ${JSON.stringify(shareCards(given, root))};`,
						`export const sharedDocs = ${JSON.stringify(sharedDocs(given, root))};`,
						`export const orgRepos = ${JSON.stringify(orgRepos)};`,
					].join('\n'),
					map: EMPTY_MAP,
				};
			}
			if (name === MODULES.assets) {
				const { components, images } = assetsOf(given);
				return {
					code: [
						...components.map((c, i) => `import c${i} from ${file(c)};`),
						...images.map((m, i) => `import m${i} from ${file(m)};`),
						`export const components = {${components.map((c, i) => `${JSON.stringify(c)}: c${i}`).join(', ')}};`,
						`export const images = {${images.map((m, i) => `${JSON.stringify(m)}: m${i}`).join(', ')}};`,
					].join('\n'),
					map: EMPTY_MAP,
				};
			}
			if (name === MODULES.icons) {
				const { icons } = assetsOf(given);
				// Import toSvg directly from dist/icon.js instead of the package barrel
				// (which re-exports all 3,000+ icons and bloats Vite dev pre-bundling).
				const kubaiIconPath = path.join(path.dirname(require.resolve('kubai-icons/package.json')), 'dist', 'icon.js');
				return {
					code: [
						`export { toSvg } from ${JSON.stringify(kubaiIconPath)};`,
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
					].join('\n'),
					map: EMPTY_MAP,
				};
			}
			if (name === MODULES.codeBlocks) {
				const codeBlocks = await getCodeBlocks();
				return {
					code: `export const codeBlocks = ${JSON.stringify(codeBlocks)};`,
					map: EMPTY_MAP,
				};
			}
			if (name === CONTENT_SSR) {
				return {
					code: [
						`import { getContentStore } from ${JSON.stringify(contentLoaderPath)};`,
						`import options from ${JSON.stringify(MODULES.options)};`,
						`const store = getContentStore(options, ${JSON.stringify(root)}, ${JSON.stringify(base)});`,
						`export const loadDoc = (product, lang, slug) => store.loadDoc(product, lang, slug);`,
						`export const loadCommunityList = (lang) => store.loadCommunityList(lang);`,
						`export const loadCommunityPost = (lang, slug) => store.loadCommunityPost(lang, slug);`,
					].join('\n'),
					map: EMPTY_MAP,
				};
			}
			if (name === CONTENT_CLIENT) {
				return {
					code: [
						`const base = (import.meta.env?.BASE_URL ?? '/').replace(/\\/$/, '');`,
						`const cache = new Map();`,
						`function fetchJson(url) {`,
						`  let p = cache.get(url);`,
						`  if (!p) {`,
						`    p = fetch(url).then((r) => {`,
						`      if (!r.ok) return undefined;`,
						`      const ct = r.headers.get('content-type') || '';`,
						`      if (!ct.includes('json')) return undefined;`,
						`      return r.json();`,
						`    }).catch((err) => {`,
						`      cache.delete(url);`,
						`      throw err;`,
						`    });`,
						`    cache.set(url, p);`,
						`  }`,
						`  return p;`,
						`}`,
						`function encodeSlug(slug) { return slug.split('/').map(encodeURIComponent).join('/'); }`,
						`export async function loadDoc(product, lang, slug) {`,
						`  const [doc, sidebar] = await Promise.all([`,
						`    fetchJson(\`\${base}/assets/data/docs/\${encodeURIComponent(product)}/\${encodeURIComponent(lang)}/\${encodeSlug(slug)}.json\`),`,
						`    fetchJson(\`\${base}/assets/data/sidebars/\${encodeURIComponent(product)}/\${encodeURIComponent(lang)}.json\`),`,
						`  ]);`,
						`  if (!doc) return undefined;`,
						`  return { doc, sidebar: sidebar ?? [] };`,
						`}`,
						`export async function loadCommunityList(lang) {`,
						`  return (await fetchJson(\`\${base}/assets/data/community/\${encodeURIComponent(lang)}.json\`)) ?? [];`,
						`}`,
						`export async function loadCommunityPost(lang, slug) {`,
						`  return fetchJson(\`\${base}/assets/data/community/\${encodeURIComponent(lang)}/\${encodeSlug(slug)}.json\`);`,
						`}`,
					].join('\n'),
					map: EMPTY_MAP,
				};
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
	'.yaml': 'application/yaml; charset=utf-8',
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
				// Each product's public folder, under its path.
				for (const { prefix, dir } of publicDirs(given, root)) {
					if (existsSync(dir)) cpSync(dir, path.join(distDir, prefix), { recursive: true });
				}
				if (existsSync(serverDir)) {
					rmSync(serverDir, { recursive: true, force: true });
				}
				const viteMeta = path.join(distDir, '.vite');
				if (existsSync(viteMeta)) rmSync(viteMeta, { recursive: true, force: true });

				// Write per-page JSON data for client-side navigation under dist/assets/data/.
				const dataCount = await getContentStore(given, root, base).writeDataFiles(distDir);
				console.log(`[nsgo-website] Content data files written: ${dataCount} files`);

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
						if (/(?:^|\/)schemas\/[^/]+\.(?:json|yaml)$/.test(url.pathname)) {
							res.setHeader('Access-Control-Allow-Origin', '*');
						}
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
