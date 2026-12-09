import { notFound } from '@tanstack/solid-router';
import type { CommunityPostData } from 'virtual:nsgo-website/content';
import { base, siteUrl } from '../kit/site';
import { communityHref } from '../lib/community-core';
import { DATE_LOCALES, NON_DEFAULT_LANGS, type NonDefaultLang, type SiteLang } from '../locales';

const NON_DEFAULT_SET = new Set<string>(NON_DEFAULT_LANGS);

export function requireNonDefaultLang(raw: string): NonDefaultLang {
	if (!NON_DEFAULT_SET.has(raw)) {
		throw notFound();
	}
	return raw as NonDefaultLang;
}

export function normalizeSplat(raw?: string): string {
	return (raw ?? '').replace(/^\/+|\/+$/g, '');
}

export function communityPostJsonLd(lang: SiteLang, post: CommunityPostData) {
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
