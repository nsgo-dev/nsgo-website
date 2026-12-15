// Build-time and on-demand content loader: compiles each product's docs and
// community posts once per physical file, builds sidebar trees and prev/next
// pagination, pre-highlights home code blocks, writes per-page static JSON
// data for client navigation, and renders static feed/sitemap/llms endpoints.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { codeBlockKey } from './code-key';
import type { HomeContent, Lang, ProductOptions, Section, SidebarItem, SiteOptions } from './config';
import { docSchemas, frontMatterSidebar } from './docs-pages';
import { highlightCode, parseFrontmatter, renderMarkdown, type Heading, type RenderedMarkdown } from './markdown';
import { docsDirOf, docsRefOf, docsSourceOf } from './repos';
import { languagesOf, localize, pagePath, productPrefix } from './resolve';
import { DATE_LOCALES, SITE_LANGS, type SiteLang } from '../locales';
import { gallery, gameDemo } from '../gallery';
import { buildCommunityRss } from '../lib/community-core';
import { communityCopies } from '../lib/community-copy';
import { getCommunityPosts } from '../lib/community';
import { llmsDocs, llmsFull, llmsIndex, pageMarkdown } from '../lib/llms';

export interface RawDocFile {
	lang: Lang;
	/** Slug under docs, e.g. 'docs', 'docs/getting-started', 'docs/components'. */
	slug: string;
	/** The file's path below its language, e.g. 'getting-started.md'. */
	file: string;
	fullPath: string;
	title: string;
	description?: string;
	body: string;
}

export interface SidebarLink {
	type: 'link';
	label: string;
	href: string;
	slug: string;
}

export interface SidebarGroup {
	type: 'group';
	label: string;
	collapsed?: boolean;
	entries: SidebarEntry[];
}

export type SidebarEntry = SidebarLink | SidebarGroup;

export interface DocPageData {
	/** The product's id. */
	product: string;
	slug: string;
	lang: Lang;
	sourceLang: Lang;
	isFallback: boolean;
	/** Where the page is edited on GitHub. */
	editUrl: string;
	title: string;
	description?: string;
	html: string;
	headings: Heading[];
	prev?: { label: string; href: string };
	next?: { label: string; href: string };
}

export interface CommunityPostSummary {
	slug: string;
	lang: SiteLang;
	sourceLang: SiteLang;
	isFallback: boolean;
	availableLangs: SiteLang[];
	repoPath: string;
	readingMinutes: number;
	title: string;
	description: string;
	date: string;
	category: string;
	author: string;
	authorUrl?: string;
	tags: string[];
	version?: string;
	cover?: string;
	video?: string;
}

export interface CommunityPostData extends CommunityPostSummary {
	html: string;
	headings: Heading[];
	newer?: { slug: string; title: string };
	older?: { slug: string; title: string };
}

export { codeBlockKey };

/** The community posts are the site's own, in its docs/community/. */
function communityRootDir(rootDir: string): string {
	return path.resolve(rootDir, '..');
}

function scanDocs(dir: string | undefined, langs: Lang[]): Map<string, Map<Lang, RawDocFile>> {
	const bySlug = new Map<string, Map<Lang, RawDocFile>>();
	if (!dir) return bySlug;

	for (const lang of langs) {
		const langDir = path.join(dir, lang);
		if (!existsSync(langDir)) continue;
		for (const file of readdirSync(langDir, { recursive: true, encoding: 'utf8' })) {
			if (!/\.mdx?$/.test(file)) continue;
			const rel = file.split(path.sep).join('/');
			if (path.basename(rel).startsWith('_')) continue;
			const fullPath = path.join(langDir, file);
			const source = readFileSync(fullPath, 'utf8');
			const parsed = parseFrontmatter(source);
			const { data } = parsed;
			let { body } = parsed;
			// A page without a title in its front matter, as on GitHub, takes its first heading's.
			const heading = data.title ? undefined : body.match(/^\s*# (.+)\r?\n/);
			if (heading) body = body.slice(heading[0].length);
			const withoutExt = rel.replace(/\.mdx?$/, '');
			const page = withoutExt.replace(/(^|\/)index$/, '');
			const slug = page ? `docs/${page}` : 'docs';
			let perLang = bySlug.get(slug);
			if (!perLang) {
				perLang = new Map();
				bySlug.set(slug, perLang);
			}
			perLang.set(lang, {
				lang,
				slug,
				file: rel,
				fullPath,
				title: String(data.title ?? heading?.[1].trim() ?? withoutExt),
				description: typeof data.description === 'string' ? data.description : undefined,
				body,
			});
		}
	}
	return bySlug;
}

function buildSidebarForLang(
	items: SidebarItem[],
	lang: Lang,
	first: Lang,
	base: string,
	prefix: string,
	docTitleFor: (slug: string, lang: Lang) => string,
	hasDoc: (slug: string) => boolean,
): SidebarEntry[] {
	const root = base.replace(/\/$/, '');
	const entries: SidebarEntry[] = [];
	for (const item of items) {
		if (typeof item === 'string') {
			const slug = item.replace(/^\/+|\/+$/g, '');
			if (!hasDoc(slug)) continue;
			entries.push({
				type: 'link',
				label: docTitleFor(slug, lang),
				href: `${root}/${pagePath(`${slug}/`, lang, first, prefix)}`,
				slug,
			});
			continue;
		}
		if ('slug' in item) {
			const slug = item.slug.replace(/^\/+|\/+$/g, '');
			if (!hasDoc(slug)) continue;
			entries.push({
				type: 'link',
				label: localize(item.label, lang, first),
				href: `${root}/${pagePath(`${slug}/`, lang, first, prefix)}`,
				slug,
			});
			continue;
		}
		if ('link' in item) {
			entries.push({
				type: 'link',
				label: localize(item.label, lang, first),
				href: item.link,
				slug: item.link,
			});
			continue;
		}
		if ('items' in item) {
			const children = buildSidebarForLang(item.items, lang, first, base, prefix, docTitleFor, hasDoc);
			if (children.length > 0) {
				entries.push({
					type: 'group',
					label: localize(item.label, lang, first),
					collapsed: item.collapsed,
					entries: children,
				});
			}
			continue;
		}
	}
	return entries;
}

function flattenSidebarLinks(entries: SidebarEntry[]): SidebarLink[] {
	const out: SidebarLink[] = [];
	for (const e of entries) {
		if (e.type === 'link') out.push(e);
		else out.push(...flattenSidebarLinks(e.entries));
	}
	return out;
}

/** Pre-highlight any code blocks inside home split and tabs sections. */
export async function compileCodeBlocks(site: SiteOptions): Promise<Record<string, string>> {
	const langs = languagesOf(site);
	const first = langs[0];
	const codeBlocks: Record<string, string> = {};
	const collect = async (code?: { code: string; lang: string }) => {
		if (!code) return;
		const key = codeBlockKey(code.lang, code.code);
		if (!codeBlocks[key]) {
			codeBlocks[key] = await highlightCode(code.code, code.lang);
		}
	};
	for (const product of site.products) {
		if (!product.home) continue;
		for (const lang of langs) {
			const home = localize(product.home, lang, first) as HomeContent;
			for (const section of (home.sections ?? []) as Section[]) {
				if (section.type === 'split') await collect(section.code);
				if (section.type === 'tabs') {
					for (const tab of (section.tabs ?? []) as { code?: { code: string; lang: string } }[]) {
						await collect(tab.code);
					}
				}
			}
		}
	}
	return codeBlocks;
}

interface ProductDocsIndex {
	product: ProductOptions;
	dir: string;
	prefix: string;
	repoUrl: string;
	repo: string;
	ref: string;
	branch: string;
	sourceDir: string;
	rawDocs: Map<string, Map<Lang, RawDocFile>>;
	sidebarItems: SidebarItem[];
	sidebars: Map<Lang, { entries: SidebarEntry[]; flat: SidebarLink[]; indexBySlug: Map<string, number> }>;
}

/**
 * On-demand Markdown compiler and cache shared across SSR prerendering, dev
 * middleware and static JSON data output. Compiles each physical source file
 * at most once.
 */
export class ContentStore {
	private langs: Lang[];
	private first: Lang;
	private productsById: Map<string, ProductOptions>;
	private productIndices = new Map<string, ProductDocsIndex | null>();
	private renderedDocs = new Map<string, Promise<RenderedMarkdown>>();
	private communityPostsByLang = new Map<SiteLang, Promise<Awaited<ReturnType<typeof getCommunityPosts>>>>();
	private renderedCommunity = new Map<string, Promise<RenderedMarkdown>>();

	constructor(
		private site: SiteOptions,
		private rootDir: string,
		private base = '/',
	) {
		this.langs = languagesOf(site);
		this.first = this.langs[0];
		this.productsById = new Map(site.products.map((p) => [p.id, p]));
	}

	invalidate() {
		this.productIndices.clear();
		this.renderedDocs.clear();
		this.communityPostsByLang.clear();
		this.renderedCommunity.clear();
	}

	private getProductIndex(productId: string): ProductDocsIndex | null {
		if (this.productIndices.has(productId)) return this.productIndices.get(productId)!;
		const product = this.productsById.get(productId);
		if (!product) {
			this.productIndices.set(productId, null);
			return null;
		}
		const dir = docsDirOf(product, this.rootDir);
		const source = docsSourceOf(product);
		if (!dir || !source) {
			this.productIndices.set(productId, null);
			return null;
		}
		if (!existsSync(dir)) {
			console.warn(`[docs] ${product.id}: no docs at ${path.relative(this.rootDir, dir)}`);
			this.productIndices.set(productId, null);
			return null;
		}
		const rawDocs = scanDocs(dir, this.langs);
		const repoUrl = `https://github.com/${source.owner}/${source.name}`;
		const ref = docsRefOf(source);
		const repo = `${repoUrl}/blob/${ref}/${source.dir}`;
		const sidebarItems =
			(product.docs && product.docs.sidebar) ||
			frontMatterSidebar(dir, this.langs, product.docs ? product.docs.groups : undefined);

		const index: ProductDocsIndex = {
			product,
			dir,
			prefix: productPrefix(this.site, product.id),
			repoUrl,
			repo,
			ref,
			branch: source.branch,
			sourceDir: source.dir,
			rawDocs,
			sidebarItems,
			sidebars: new Map(),
		};
		this.productIndices.set(productId, index);
		return index;
	}

	private resolveRawDoc(index: ProductDocsIndex, slug: string, lang: Lang): RawDocFile | undefined {
		const translations = index.rawDocs.get(slug);
		if (!translations) return undefined;
		return translations.get(lang) ?? translations.get(this.first) ?? translations.values().next().value;
	}

	private getSidebarState(index: ProductDocsIndex, lang: Lang) {
		let state = index.sidebars.get(lang);
		if (!state) {
			const docTitleFor = (slug: string, l: Lang) => this.resolveRawDoc(index, slug, l)?.title ?? slug;
			const hasDoc = (slug: string) => index.rawDocs.has(slug);
			const entries = buildSidebarForLang(index.sidebarItems, lang, this.first, this.base, index.prefix, docTitleFor, hasDoc);
			const flat = flattenSidebarLinks(entries);
			const indexBySlug = new Map(flat.map((item, idx) => [item.slug, idx]));
			state = { entries, flat, indexBySlug };
			index.sidebars.set(lang, state);
		}
		return state;
	}

	private renderDocFile(index: ProductDocsIndex, raw: RawDocFile): Promise<RenderedMarkdown> {
		let pending = this.renderedDocs.get(raw.fullPath);
		if (!pending) {
			const body = index.ref.startsWith('v') ? raw.body.replaceAll('{version}', index.ref) : raw.body;
			pending = renderMarkdown(body, {
				filePath: raw.fullPath,
				lang: raw.lang,
				base: this.base,
				docsRoot: index.dir,
				prefix: index.prefix,
				repo: index.repo,
			});
			this.renderedDocs.set(raw.fullPath, pending);
		}
		return pending;
	}

	loadSidebar(productId: string, lang: Lang): SidebarEntry[] | undefined {
		if (!this.langs.includes(lang)) return undefined;
		const index = this.getProductIndex(productId);
		if (!index) return undefined;
		return this.getSidebarState(index, lang).entries;
	}

	async loadDocOnly(productId: string, lang: Lang, slug: string): Promise<DocPageData | undefined> {
		if (!this.langs.includes(lang)) return undefined;
		const index = this.getProductIndex(productId);
		if (!index) return undefined;
		const raw = this.resolveRawDoc(index, slug, lang);
		if (!raw) return undefined;
		const rendered = await this.renderDocFile(index, raw);
		const { flat, indexBySlug } = this.getSidebarState(index, lang);
		const idx = indexBySlug.get(slug);
		const prevLink = idx !== undefined && idx > 0 ? flat[idx - 1] : undefined;
		const nextLink = idx !== undefined && idx < flat.length - 1 ? flat[idx + 1] : undefined;
		return {
			product: productId,
			slug,
			lang,
			sourceLang: raw.lang,
			isFallback: raw.lang !== lang,
			editUrl: `${index.repoUrl}/edit/${index.branch}/${index.sourceDir}/${raw.lang}/${raw.file}`,
			title: raw.title,
			description: raw.description,
			html: rendered.html,
			headings: rendered.headings,
			prev: prevLink ? { label: prevLink.label, href: prevLink.href } : undefined,
			next: nextLink ? { label: nextLink.label, href: nextLink.href } : undefined,
		};
	}

	async loadDoc(productId: string, lang: Lang, slug: string): Promise<{ doc: DocPageData; sidebar: SidebarEntry[] } | undefined> {
		const doc = await this.loadDocOnly(productId, lang, slug);
		if (!doc) return undefined;
		const sidebar = this.loadSidebar(productId, lang) ?? [];
		return { doc, sidebar };
	}

	private getRawCommunityPosts(lang: SiteLang) {
		let pending = this.communityPostsByLang.get(lang);
		if (!pending) {
			pending = getCommunityPosts(lang, communityRootDir(this.rootDir));
			this.communityPostsByLang.set(lang, pending);
		}
		return pending;
	}

	private toCommunitySummary(post: Awaited<ReturnType<typeof getCommunityPosts>>[number]): CommunityPostSummary {
		return {
			slug: post.slug,
			lang: post.lang,
			sourceLang: post.sourceLang,
			isFallback: post.isFallback,
			availableLangs: post.availableLangs,
			repoPath: post.repoPath,
			readingMinutes: post.readingMinutes,
			title: post.entry.data.title,
			description: post.entry.data.description,
			date: post.entry.data.date.toISOString(),
			category: post.entry.data.category,
			author: post.entry.data.author,
			authorUrl: post.entry.data.authorUrl,
			tags: post.entry.data.tags,
			version: post.entry.data.version,
			cover: post.cover,
			video: post.video,
		};
	}

	async loadCommunityList(lang: Lang): Promise<CommunityPostSummary[]> {
		if (!SITE_LANGS.includes(lang as SiteLang)) return [];
		const posts = await this.getRawCommunityPosts(lang as SiteLang);
		return posts.map((post) => this.toCommunitySummary(post));
	}

	async loadCommunityPost(lang: Lang, slug: string): Promise<CommunityPostData | undefined> {
		if (!SITE_LANGS.includes(lang as SiteLang)) return undefined;
		const posts = await this.getRawCommunityPosts(lang as SiteLang);
		const i = posts.findIndex((p) => p.slug === slug);
		if (i === -1) return undefined;
		const post = posts[i];
		const fileKey = post.entry.filePath ?? `${post.sourceLang}/${post.slug}`;
		let pending = this.renderedCommunity.get(fileKey);
		if (!pending) {
			pending = renderMarkdown(post.entry.body ?? '', {
				filePath: post.entry.filePath,
				lang: post.sourceLang,
				base: this.base,
			});
			this.renderedCommunity.set(fileKey, pending);
		}
		const rendered = await pending;
		const newer = i > 0 ? posts[i - 1] : undefined;
		const older = i < posts.length - 1 ? posts[i + 1] : undefined;
		return {
			...this.toCommunitySummary(post),
			html: rendered.html,
			headings: rendered.headings,
			newer: newer ? { slug: newer.slug, title: newer.entry.data.title } : undefined,
			older: older ? { slug: older.slug, title: older.entry.data.title } : undefined,
		};
	}

	/** Write per-page static JSON files for client-side navigation under dist/assets/data/. */
	async writeDataFiles(distDir: string): Promise<number> {
		const dataRoot = path.join(distDir, 'assets', 'data');
		let count = 0;
		const writeJson = (relPath: string, value: unknown) => {
			const outPath = path.join(dataRoot, relPath);
			mkdirSync(path.dirname(outPath), { recursive: true });
			writeFileSync(outPath, JSON.stringify(value), 'utf8');
			count++;
		};

		for (const product of this.site.products) {
			const index = this.getProductIndex(product.id);
			if (!index) continue;
			for (const lang of this.langs) {
				writeJson(path.join('sidebars', product.id, `${lang}.json`), this.getSidebarState(index, lang).entries);
				for (const slug of index.rawDocs.keys()) {
					const doc = await this.loadDocOnly(product.id, lang, slug);
					if (doc) writeJson(path.join('docs', product.id, lang, `${slug}.json`), doc);
				}
			}
		}

		for (const lang of SITE_LANGS) {
			const list = await this.loadCommunityList(lang);
			writeJson(path.join('community', `${lang}.json`), list);
			for (const summary of list) {
				const post = await this.loadCommunityPost(lang, summary.slug);
				if (post) writeJson(path.join('community', lang, `${summary.slug}.json`), post);
			}
		}

		return count;
	}
}

const STORE_SYMBOL = Symbol.for('nsgo-website.content-stores');

function storeRegistry(): Map<string, ContentStore> {
	const g = globalThis as Record<symbol, Map<string, ContentStore> | undefined>;
	return (g[STORE_SYMBOL] ??= new Map());
}

/** Shared content store for a workspace root and base, reused across SSR and build output. */
export function getContentStore(site: SiteOptions, rootDir: string, base = '/'): ContentStore {
	const key = `${rootDir}\0${base}`;
	const reg = storeRegistry();
	let store = reg.get(key);
	if (!store) {
		store = new ContentStore(site, rootDir, base);
		reg.set(key, store);
	}
	return store;
}

export function invalidateContentStore(rootDir: string, base = '/') {
	storeRegistry().get(`${rootDir}\0${base}`)?.invalidate();
}

/** The slugs of each product's docs pages that another product's docs have too, by its id. */
export function sharedDocs(site: SiteOptions, rootDir: string): Record<string, string[]> {
	const slugs = site.products.map((p) => [...scanDocs(docsDirOf(p, rootDir), languagesOf(site)).keys()]);
	return Object.fromEntries(
		site.products.map((p, i) => [p.id, slugs[i].filter((slug) => slugs.some((other, j) => j !== i && other.includes(slug)))]),
	);
}

/** Collect every HTML page path to prerender and include in sitemap-0.xml. */
export async function allPrerenderPaths(site: SiteOptions, rootDir: string, base = '/'): Promise<string[]> {
	const langs = languagesOf(site);
	const first = langs[0];
	const communityRoot = communityRootDir(rootDir);
	const paths: string[] = [];

	for (const product of site.products) {
		const prefix = productPrefix(site, product.id);
		const rawDocs = scanDocs(docsDirOf(product, rootDir), langs);
		const at = (p: string, lang: Lang) => `/${pagePath(p, lang, first, prefix)}`;
		for (const lang of langs) {
			if (product.home) paths.push(at('', lang));
			if (product.sponsors) paths.push(at('sponsors/', lang));
			for (const page of product.pages ?? []) paths.push(at(page, lang));
			for (const slug of rawDocs.keys()) paths.push(at(`${slug}/`, lang));
		}
	}

	const hasProjectsPage = site.products.length + (site.productLinks?.length ?? 0) > 1;
	for (const lang of langs) {
		if (hasProjectsPage) paths.push(`/${pagePath('/projects/', lang, first)}`);
		paths.push(`/${pagePath('/community/', lang, first)}`);
		for (const post of await getCommunityPosts(lang, communityRoot)) {
			paths.push(`/${pagePath(`/community/${post.slug}/`, lang, first)}`);
		}
	}

	return [...new Set(paths)].map((p) => (base === '/' ? p : `${base.replace(/\/$/, '')}${p}`));
}

export interface StaticEndpoint {
	path: string;
	contentType: string;
	body: string;
	/** Whether to send Access-Control-Allow-Origin: * in dev/preview servers. */
	cors?: boolean;
}

/** Generate all non-HTML static endpoints (sitemaps, robots.txt, llms.txt, RSS feeds, docs/*.md). */
export async function buildStaticEndpoints(options: SiteOptions, rootDir: string, base = '/'): Promise<StaticEndpoint[]> {
	const home = options.products[0];
	const siteOrigin = (options.siteUrl ?? 'https://nsgo.dev').replace(/\/$/, '');
	const root = base.replace(/\/$/, '');
	const at = (p: string) => `${siteOrigin}${root}/${p.replace(/^\//, '')}`;
	const endpoints: StaticEndpoint[] = [];

	// Page list for sitemap-0.xml
	const pagePaths = await allPrerenderPaths(options, rootDir, base);
	const urlEntries = pagePaths
		.map((p) => `<url><loc>${siteOrigin}${p}</loc></url>`)
		.join('');
	const sitemap0 = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlEntries}</urlset>\n`;
	const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${at('sitemap-0.xml')}</loc></sitemap></sitemapindex>\n`;
	const sitemapMain = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${at('sitemap-0.xml')}</loc></sitemap><sitemap><loc>${at('sitemap-gallery.xml')}</loc></sitemap></sitemapindex>\n`;
	const sitemapGallery = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${gallery}</loc></url><url><loc>${gameDemo}</loc></url></urlset>\n`;
	const robotsTxt = ['User-agent: *', 'Allow: /', '', `Sitemap: ${at('sitemap.xml')}`, `Sitemap: ${at('sitemap-index.xml')}`, ''].join('\n');

	endpoints.push(
		{ path: '/sitemap-0.xml', contentType: 'application/xml; charset=utf-8', body: sitemap0 },
		{ path: '/sitemap-index.xml', contentType: 'application/xml; charset=utf-8', body: sitemapIndex },
		{ path: '/sitemap.xml', contentType: 'application/xml; charset=utf-8', body: sitemapMain },
		{ path: '/sitemap-gallery.xml', contentType: 'application/xml; charset=utf-8', body: sitemapGallery },
		{ path: '/robots.txt', contentType: 'text/plain; charset=utf-8', body: robotsTxt },
	);

	// llms.txt, llms-full.txt, /<prefix>docs/<slug>.md, and /<prefix>schemas/<file> for each product.
	const langs = languagesOf(options);
	const first = langs[0];
	for (const product of options.products) {
		const prefix = productPrefix(options, product.id);
		const docsDir = docsDirOf(product, rootDir);
		const hasDocs = Boolean(docsDir && existsSync(docsDir));
		const docs = hasDocs ? llmsDocs(docsDir!) : [];

		// Schemas under docs/public/schemas/ (*.json, *.yaml), served with CORS.
		for (const schema of docSchemas(docsDir)) {
			endpoints.push({
				path: `/${prefix}schemas/${schema.name}`,
				contentType: schema.contentType,
				body: readFileSync(schema.fullPath, 'utf8'),
				cors: true,
			});
		}

		// The root product always emits /llms.txt and /llms-full.txt; other products emit when their docs exist.
		if (product === home) {
			endpoints.push(
				{ path: '/llms.txt', contentType: 'text/plain; charset=utf-8', body: llmsIndex(docsDir ?? '', langs) },
				{ path: '/llms-full.txt', contentType: 'text/plain; charset=utf-8', body: llmsFull(docs) },
			);
			for (const doc of docs) {
				const slug = doc.page.file.replace(/(.)\/index$/, '$1');
				endpoints.push({
					path: `/docs/${slug}.md`,
					contentType: 'text/markdown; charset=utf-8',
					body: pageMarkdown(doc),
				});
			}
		} else if (docs.length > 0) {
			const llmsProduct = {
				name: product.name,
				description: localize(product.description, first, first),
				site: siteOrigin,
				prefix,
				repo: product.repo,
			};
			endpoints.push(
				{
					path: `/${prefix}llms.txt`,
					contentType: 'text/plain; charset=utf-8',
					body: llmsIndex(docsDir!, langs, llmsProduct),
				},
				{
					path: `/${prefix}llms-full.txt`,
					contentType: 'text/plain; charset=utf-8',
					body: llmsFull(docs, llmsProduct),
				},
			);
			for (const doc of docs) {
				const slug = doc.page.file.replace(/(.)\/index$/, '$1');
				endpoints.push({
					path: `/${prefix}docs/${slug}.md`,
					contentType: 'text/markdown; charset=utf-8',
					body: pageMarkdown(doc, llmsProduct),
				});
			}
		}
	}

	// Community RSS feeds for every language
	const communityRoot = communityRootDir(rootDir);
	for (const lang of SITE_LANGS) {
		const copy = communityCopies[lang];
		const posts = await getCommunityPosts(lang, communityRoot);
		const xml = buildCommunityRss({
			site: siteOrigin,
			base,
			lang,
			languageTag: DATE_LOCALES[lang],
			title: `${home.name} ${copy.title}`,
			description: copy.description,
			categoryLabel: (c) => copy.categories[c],
			posts,
		});
		const feedPath = lang === 'en' ? '/community/rss.xml' : `/${lang}/community/rss.xml`;
		endpoints.push({ path: feedPath, contentType: 'application/rss+xml; charset=utf-8', body: xml });
	}

	return endpoints;
}
