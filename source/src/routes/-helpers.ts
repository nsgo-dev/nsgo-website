import type { CommunityPostSummary } from 'virtual:nsgo-website/content';
import { base, siteUrl } from '../kit/site';
import { communityHref } from '../lib/community-core';
import { DATE_LOCALES, type SiteLang } from '../locales';

export function communityPostJsonLd(lang: SiteLang, post: CommunityPostSummary) {
	const canonicalUrl = `${siteUrl}${communityHref(lang, post.slug, `${base}/`)}`;
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.description,
		datePublished: post.date,
		inLanguage: DATE_LOCALES[post.sourceLang],
		url: canonicalUrl,
		author: post.authorUrl
			? { '@type': 'Person', name: post.author, url: post.authorUrl }
			: { '@type': 'Organization', name: post.author },
		...(post.tags.length ? { keywords: post.tags.join(', ') } : {}),
	};
}
