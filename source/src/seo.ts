// The site's route head builder: combines the kit's Open Graph & share card
// tags with the community's RSS alternate link and JSON-LD structured data.
import { buildPageHead } from './kit/head';
import type { Lang } from './kit/locales';
import { base, shares, sites, siteUrl, url } from './kit/site';
import { communityRssHref } from './lib/community-core';
import { communityCopies } from './lib/community-copy';
import { asSiteLang } from './locales';

export type PageKind = 'home' | 'docs' | 'community-index' | 'community-post' | 'other';

export interface HeadOptions {
	/** The product's id. */
	product: string;
	lang: Lang;
	pathname: string;
	title: string;
	description?: string;
	kind?: PageKind;
	is404?: boolean;
	jsonLd?: object;
}

export function pageHead(opts: HeadOptions) {
	const s = sites[opts.product][opts.lang];
	const siteLang = asSiteLang(opts.lang);
	const canonicalPath = opts.pathname.endsWith('/') || opts.is404 ? opts.pathname : `${opts.pathname}/`;
	const pageUrl = `${siteUrl}${canonicalPath}`;
	const rootUrl = `${siteUrl}${s.paths.home}`;
	const card = shares[opts.product]?.[opts.lang];
	const shareImage = card ? `${siteUrl}${url(card)}` : undefined;
	const description = opts.description ?? s.description;
	const website = { '@type': 'WebSite', '@id': `${rootUrl}#website`, name: s.name, url: rootUrl };

	let jsonLd: object | undefined = opts.jsonLd;
	if (!jsonLd && !opts.is404) {
		if (opts.kind === 'home') {
			jsonLd = {
				'@context': 'https://schema.org',
				'@graph': [
					{ ...website, description, inLanguage: s.locale.tag },
					{
						'@type': 'SoftwareSourceCode',
						name: s.name,
						description,
						url: rootUrl,
						codeRepository: s.repo,
						...(s.footer.license ? { license: s.footer.license.href } : {}),
						...(shareImage ? { image: shareImage } : {}),
					},
				],
			};
		} else if (opts.kind === 'docs') {
			jsonLd = {
				'@context': 'https://schema.org',
				'@type': 'TechArticle',
				headline: opts.title,
				description,
				url: pageUrl,
				inLanguage: s.locale.tag,
				isPartOf: website,
				...(shareImage ? { image: shareImage } : {}),
			};
		} else if (opts.kind === 'community-index') {
			jsonLd = {
				'@context': 'https://schema.org',
				'@type': 'Blog',
				name: `${s.name} ${communityCopies[siteLang].title}`,
				description,
				url: pageUrl,
				inLanguage: s.locale.tag,
				isPartOf: website,
			};
		}
	}

	return buildPageHead({
		product: opts.product,
		lang: opts.lang,
		pathname: opts.pathname,
		title: opts.title,
		description,
		isHome: opts.kind === 'home',
		is404: opts.is404,
		rss: {
			href: `${siteUrl}${communityRssHref(siteLang, `${base}/`)}`,
			title: `${s.name} ${communityCopies[siteLang].title}`,
		},
		jsonLd,
	});
}
