// Build-time content loader: compiles docs and community Markdown once per
// source file, resolves per-language fallbacks, builds sidebar trees and
// prev/next pagination, pre-highlights home code blocks, and renders static
// feed/sitemap/llms/markdown endpoints.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { codeBlockKey } from './code-key';
import type { HomeContent, Lang, Section, SidebarItem, SiteOptions } from './config';
import { highlightCode, parseFrontmatter, renderMarkdown, type Heading } from './markdown';
import { languagesOf, localize, pagePath } from './resolve';
import { DATE_LOCALES, SITE_LANGS } from '../locales';
import { gallery } from '../gallery';
import { buildCommunityRss } from '../lib/community-core';
import { communityCopies } from '../lib/community-copy';
import { getCommunityPosts } from '../lib/community';
import { llmsDocs, llmsFull, llmsIndex, pageMarkdown } from '../lib/llms';

export interface RawDocFile {
	lang: Lang;
	/** Slug under docs, e.g. 'docs', 'docs/getting-started', 'docs/components'. */
	slug: string;
	/** File path relative to project root, e.g. 'docs/public/en/getting-started.md'. */
	relPath: string;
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
	slug: string;
	lang: Lang;
	sourceLang: Lang;
	isFallback: boolean;
	filePath: string;
	title: string;
	description?: string;
	html: string;
	headings: Heading[];
	prev?: { label: string; href: string };
	next?: { label: string; href: string };
}

export interface CompiledContent {
	sidebars: Record<string, SidebarEntry[]>;
	docRoutes: string[];
	docsByKey: Record<string, DocPageData>;
	communityByLang: Record<string, any[]>;
	communityPostsByKey: Record<string, any>;
	codeBlocks: Record<string, string>;
}

export { codeBlockKey };

function communityRootDir(rootDir: string, options: SiteOptions): string {
	const docsRoot = path.resolve(rootDir, options.docs?.dir ?? './docs/public');
	return path.resolve(docsRoot, '..', '..');
}

function scanDocs(rootDir: string, options: SiteOptions, langs: Lang[]): Map<string, Map<Lang, RawDocFile>> {
	const docsRoot = path.resolve(rootDir, options.docs?.dir ?? './docs/public');
	const bySlug = new Map<string, Map<Lang, RawDocFile>>();

	for (const lang of langs) {
		const langDir = path.join(docsRoot, lang);
		if (!existsSync(langDir)) continue;
		for (const file of readdirSync(langDir, { recursive: true, encoding: 'utf8' })) {
			if (!/\.mdx?$/.test(file)) continue;
			const rel = file.split(path.sep).join('/');
			if (path.basename(rel).startsWith('_')) continue;
			const fullPath = path.join(langDir, file);
			const source = readFileSync(fullPath, 'utf8');
			const { data, body } = parseFrontmatter(source);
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
				relPath: path.relative(rootDir, fullPath).split(path.sep).join('/'),
				fullPath,
				title: String(data.title ?? withoutExt),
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
	docTitleFor: (slug: string, lang: Lang) => string,
): SidebarEntry[] {
	const root = base.replace(/\/$/, '');
	return items.map((item): SidebarEntry => {
		if (typeof item === 'string') {
			const slug = item.replace(/^\/+|\/+$/g, '');
			return {
				type: 'link',
				label: docTitleFor(slug, lang),
				href: `${root}/${pagePath(`${slug}/`, lang, first)}`,
				slug,
			};
		}
		if ('slug' in item) {
			const slug = item.slug.replace(/^\/+|\/+$/g, '');
			return {
				type: 'link',
				label: localize(item.label, lang, first),
				href: `${root}/${pagePath(`${slug}/`, lang, first)}`,
				slug,
			};
		}
		if ('link' in item) {
			return {
				type: 'link',
				label: localize(item.label, lang, first),
				href: item.link,
				slug: item.link,
			};
		}
		if ('items' in item) {
			return {
				type: 'group',
				label: localize(item.label, lang, first),
				collapsed: item.collapsed,
				entries: buildSidebarForLang(item.items, lang, first, base, docTitleFor),
			};
		}
		return {
			type: 'group',
			label: localize(item.label, lang, first),
			collapsed: item.collapsed,
			entries: [],
		};
	});
}

function flattenSidebarLinks(entries: SidebarEntry[]): SidebarLink[] {
	const out: SidebarLink[] = [];
	for (const e of entries) {
		if (e.type === 'link') out.push(e);
		else out.push(...flattenSidebarLinks(e.entries));
	}
	return out;
}

export async function compileAllContent(options: SiteOptions, rootDir: string, base = '/'): Promise<CompiledContent> {
	const langs = languagesOf(options);
	const first = langs[0];
	const rawDocs = scanDocs(rootDir, options, langs);

	const resolveRawDoc = (slug: string, lang: Lang): RawDocFile | undefined => {
		const translations = rawDocs.get(slug);
		if (!translations) return undefined;
		return translations.get(lang) ?? translations.get(first) ?? translations.values().next().value;
	};

	// Render each physical doc file once.
	const renderedDocCache = new Map<string, { html: string; headings: Heading[] }>();
	for (const translations of rawDocs.values()) {
		for (const raw of translations.values()) {
			renderedDocCache.set(
				raw.fullPath,
				await renderMarkdown(raw.body, { filePath: raw.fullPath, lang: raw.lang, base }),
			);
		}
	}

	const sidebars: Record<string, SidebarEntry[]> = {};
	const docsByKey: Record<string, DocPageData> = {};
	const docRoutes: string[] = [];

	const docTitleFor = (slug: string, lang: Lang) => resolveRawDoc(slug, lang)?.title ?? slug;

	for (const lang of langs) {
		const sidebarItems = options.docs?.sidebar ?? [...rawDocs.keys()];
		const sidebar = buildSidebarForLang(sidebarItems, lang, first, base, docTitleFor);
		sidebars[lang] = sidebar;
		const flat = flattenSidebarLinks(sidebar);
		const flatIndexBySlug = new Map(flat.map((item, idx) => [item.slug, idx]));

		for (const slug of rawDocs.keys()) {
			const raw = resolveRawDoc(slug, lang);
			if (!raw) continue;
			const rendered = renderedDocCache.get(raw.fullPath)!;
			const idx = flatIndexBySlug.get(slug);
			const prevLink = idx !== undefined && idx > 0 ? flat[idx - 1] : undefined;
			const nextLink = idx !== undefined && idx < flat.length - 1 ? flat[idx + 1] : undefined;

			const key = `${lang}:${slug}`;
			docsByKey[key] = {
				slug,
				lang,
				sourceLang: raw.lang,
				isFallback: raw.lang !== lang,
				filePath: raw.relPath,
				title: raw.title,
				description: raw.description,
				html: rendered.html,
				headings: rendered.headings,
				prev: prevLink ? { label: prevLink.label, href: prevLink.href } : undefined,
				next: nextLink ? { label: nextLink.label, href: nextLink.href } : undefined,
			};
			const route = `/${pagePath(`${slug}/`, lang, first)}`;
			docRoutes.push(route);
		}
	}

	// Compile community posts (render each physical file once).
	const communityByLang: Record<string, any[]> = {};
	const communityPostsByKey: Record<string, any> = {};
	const renderedCommunityCache = new Map<string, { html: string; headings: Heading[] }>();

	const communityRoot = communityRootDir(rootDir, options);
	for (const lang of SITE_LANGS) {
		const posts = await getCommunityPosts(lang, communityRoot);
		const summaries: any[] = [];
		for (let i = 0; i < posts.length; i++) {
			const post = posts[i];
			const fileKey = post.entry.filePath ?? `${post.sourceLang}/${post.slug}`;
			let rendered = renderedCommunityCache.get(fileKey);
			if (!rendered) {
				rendered = await renderMarkdown(post.entry.body ?? '', {
					filePath: post.entry.filePath,
					lang: post.sourceLang,
					base,
				});
				renderedCommunityCache.set(fileKey, rendered);
			}
			const summary = {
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
			};
			summaries.push(summary);
			const newer = i > 0 ? posts[i - 1] : undefined;
			const older = i < posts.length - 1 ? posts[i + 1] : undefined;
			communityPostsByKey[`${lang}:${post.slug}`] = {
				...summary,
				html: rendered.html,
				headings: rendered.headings,
				newer: newer ? { slug: newer.slug, title: newer.entry.data.title } : undefined,
				older: older ? { slug: older.slug, title: older.entry.data.title } : undefined,
			};
		}
		communityByLang[lang] = summaries;
	}

	// Pre-highlight any code blocks inside home split sections.
	const codeBlocks: Record<string, string> = {};
	if (options.home) {
		for (const lang of langs) {
			const home = localize(options.home, lang, first) as HomeContent;
			for (const section of (home.sections ?? []) as Section[]) {
				if (section.type === 'split' && section.code) {
					const key = codeBlockKey(section.code.lang, section.code.code);
					if (!codeBlocks[key]) {
						codeBlocks[key] = await highlightCode(section.code.code, section.code.lang);
					}
				}
			}
		}
	}

	return { sidebars, docRoutes, docsByKey, communityByLang, communityPostsByKey, codeBlocks };
}

/** Collect every HTML page path to prerender and include in sitemap-0.xml. */
export async function allPrerenderPaths(options: SiteOptions, rootDir: string, base = '/'): Promise<string[]> {
	const langs = languagesOf(options);
	const first = langs[0];
	const rawDocs = scanDocs(rootDir, options, langs);
	const communityRoot = communityRootDir(rootDir, options);
	const paths: string[] = [];

	for (const lang of langs) {
		if (options.home) paths.push(`/${pagePath('', lang, first)}`);
		if (options.sponsors) paths.push(`/${pagePath('sponsors/', lang, first)}`);
		if (options.roadmap) paths.push(`/${pagePath('roadmap/', lang, first)}`);
		paths.push(`/${pagePath('benchmarks/', lang, first)}`);
		paths.push(`/${pagePath('community/', lang, first)}`);

		const posts = await getCommunityPosts(lang, communityRoot);
		for (const post of posts) {
			paths.push(`/${pagePath(`community/${post.slug}/`, lang, first)}`);
		}

		for (const slug of rawDocs.keys()) {
			paths.push(`/${pagePath(`${slug}/`, lang, first)}`);
		}
	}

	return [...new Set(paths)].map((p) => (base === '/' ? p : `${base.replace(/\/$/, '')}${p}`));
}

export interface StaticEndpoint {
	path: string;
	contentType: string;
	body: string;
}

/** Generate all non-HTML static endpoints (sitemaps, robots.txt, llms.txt, RSS feeds, docs/*.md). */
export async function buildStaticEndpoints(options: SiteOptions, rootDir: string, base = '/'): Promise<StaticEndpoint[]> {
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
	const sitemapGallery = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${gallery}</loc></url></urlset>\n`;
	const robotsTxt = ['User-agent: *', 'Allow: /', '', `Sitemap: ${at('sitemap.xml')}`, `Sitemap: ${at('sitemap-index.xml')}`, ''].join('\n');

	endpoints.push(
		{ path: '/sitemap-0.xml', contentType: 'application/xml; charset=utf-8', body: sitemap0 },
		{ path: '/sitemap-index.xml', contentType: 'application/xml; charset=utf-8', body: sitemapIndex },
		{ path: '/sitemap.xml', contentType: 'application/xml; charset=utf-8', body: sitemapMain },
		{ path: '/sitemap-gallery.xml', contentType: 'application/xml; charset=utf-8', body: sitemapGallery },
		{ path: '/robots.txt', contentType: 'text/plain; charset=utf-8', body: robotsTxt },
	);

	// llms.txt, llms-full.txt, and /docs/<slug>.md
	const docs = await llmsDocs();
	endpoints.push(
		{ path: '/llms.txt', contentType: 'text/plain; charset=utf-8', body: llmsIndex() },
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

	// Community RSS feeds for every language
	const communityRoot = communityRootDir(rootDir, options);
	for (const lang of SITE_LANGS) {
		const copy = communityCopies[lang];
		const posts = await getCommunityPosts(lang, communityRoot);
		const xml = buildCommunityRss({
			site: siteOrigin,
			base,
			lang,
			languageTag: DATE_LOCALES[lang],
			title: `${options.name} ${copy.title}`,
			description: copy.description,
			categoryLabel: (c) => copy.categories[c],
			posts,
		});
		const feedPath = lang === 'en' ? '/community/rss.xml' : `/${lang}/community/rss.xml`;
		endpoints.push({ path: feedPath, contentType: 'application/rss+xml; charset=utf-8', body: xml });
	}

	return endpoints;
}
