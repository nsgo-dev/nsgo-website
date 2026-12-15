// Resolves any non-root path into its serializable PageData and head tags.
// Kept free of page view components so TanStack Start code-splits views away
// from the eagerly loaded route manifest.
import { notFound } from '@tanstack/solid-router';
import {
	loadCommunityList,
	loadCommunityPost,
	loadDoc,
	type CommunityPostData,
	type CommunityPostSummary,
	type DocPageData,
	type SidebarEntry,
} from 'virtual:nsgo-website/content';
import { hasMultipleProducts, langOfPath, productOfPath, rootProduct, siteOrg, sites } from '../kit/site';
import { PageHtml, type WithPageHtml } from '../kit/page-html';
import { communityCopies } from '../lib/community-copy';
import type { SiteLang } from '../locales';
import { productPageMeta } from '../pages';
import { pageHead } from '../seo';
import { communityPostJsonLd } from './-helpers';

export type PageData = { product: string; lang: SiteLang; pathname: string } & (
	| { kind: 'home' | 'sponsors' | 'projects' }
	| { kind: 'docs'; doc: WithPageHtml<DocPageData>; sidebar: SidebarEntry[] }
	| { kind: 'page'; page: string; title: string; description: string }
	| { kind: 'community'; posts: CommunityPostSummary[] }
	| { kind: 'post'; post: WithPageHtml<CommunityPostData> }
);

/** The page at a path below the base, as /zh/media/docs/core/; throws notFound for none. */
export async function resolvePage(path: string): Promise<PageData> {
	const lang = langOfPath(path) as SiteLang;
	const product = productOfPath(path);
	const s = sites[product][lang];
	const parts = path.split('/').filter(Boolean);
	const rest = parts.slice((s.lang === s.langs[0] ? 0 : 1) + (s.prefix ? 1 : 0)).join('/');
	const pathname = `/${parts.join('/')}${parts.length ? '/' : ''}`;
	const at = { product, lang, pathname };

	if (rest === '') {
		if (!s.home) throw notFound();
		return { ...at, kind: 'home' };
	}
	if (rest === 'docs' || rest.startsWith('docs/')) {
		const loaded = await loadDoc(product, lang, rest);
		if (!loaded) throw notFound();
		return { ...at, kind: 'docs', doc: { ...loaded.doc, html: new PageHtml(loaded.doc.html) }, sidebar: loaded.sidebar };
	}
	if (rest === 'sponsors' && s.sponsors) return { ...at, kind: 'sponsors' };
	if (product === rootProduct && rest === 'projects' && hasMultipleProducts) return { ...at, kind: 'projects' };
	const loadMeta = productPageMeta[product]?.[rest];
	if (loadMeta) {
		const { title, description } = await loadMeta(lang);
		return { ...at, kind: 'page', page: rest, title, description };
	}
	if (product === rootProduct && rest === 'community') {
		const posts = await loadCommunityList(lang);
		return { ...at, kind: 'community', posts };
	}
	if (product === rootProduct && rest.startsWith('community/')) {
		const post = await loadCommunityPost(lang, rest.slice('community/'.length));
		if (!post) throw notFound();
		return { ...at, kind: 'post', post: { ...post, html: new PageHtml(post.html) } };
	}
	throw notFound();
}

/** The page's head: title, description, share card and structured data. */
export function headOf(data: PageData) {
	const s = sites[data.product][data.lang];
	const base = { product: data.product, lang: data.lang, pathname: data.pathname };
	switch (data.kind) {
		case 'home':
			return pageHead({ ...base, title: s.title, description: s.description, kind: 'home' });
		case 'docs':
			return pageHead({ ...base, title: data.doc.title, description: data.doc.description, kind: 'docs' });
		case 'sponsors':
			return pageHead({ ...base, title: s.t.sponsors.title, description: s.sponsors ? s.sponsors.description : s.description });
		case 'projects':
			return pageHead({
				...base,
				title: s.t.projects.title,
				description: s.t.projects.description(siteOrg?.owner ?? s.name),
			});
		case 'page':
			return pageHead({ ...base, title: data.title, description: data.description });
		case 'community':
			return pageHead({
				...base,
				title: communityCopies[data.lang].title,
				description: communityCopies[data.lang].description,
				kind: 'community-index',
			});
		case 'post':
			return pageHead({
				...base,
				title: data.post.title,
				description: data.post.description,
				kind: 'community-post',
				jsonLd: communityPostJsonLd(data.lang, data.post),
			});
	}
}
