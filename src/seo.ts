// NSGo's route head builder: combines the kit's Open Graph & share card tags
// with NSGo's RSS alternate link and JSON-LD structured data.
import { buildPageHead } from './kit/head';
import type { Lang } from './kit/locales';
import { base, site, siteUrl, url } from './kit/site';
import { communityRssHref } from './lib/community-core';
import { communityCopies } from './lib/community-copy';
import { asSiteLang } from './locales';

export type NsgoPageKind = 'home' | 'docs' | 'community-index' | 'community-post' | 'other';

export interface NsgoHeadOptions {
	lang: Lang;
	pathname: string;
	title: string;
	description?: string;
	kind?: NsgoPageKind;
	is404?: boolean;
	jsonLd?: object;
}

export function nsgoHead(opts: NsgoHeadOptions) {
	const s = site[opts.lang];
	const siteLang = asSiteLang(opts.lang);
	const canonicalPath = opts.pathname.endsWith('/') || opts.is404 ? opts.pathname : `${opts.pathname}/`;
	const pageUrl = `${siteUrl}${canonicalPath}`;
	const rootUrl = `${siteUrl}${base}/`;
	const shareImage = s.share.cards ? `${siteUrl}${url(`share/${opts.lang}.png`)}` : undefined;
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
						programmingLanguage: ['Go', 'TypeScript'],
						license: 'https://www.apache.org/licenses/LICENSE-2.0',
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
