// Project-agnostic head metadata builder for TanStack Router routes:
// title, description, canonical URL, hreflang alternates, Open Graph,
// Twitter Card, 1200x630 share image, sitemap, icons, and optional RSS/JSON-LD.
import { locales, type Lang } from './locales';
import { base, langs, pathIn, products, shares, sites, siteUrl, url } from './site';

export interface PageHeadOptions {
	/** The product's id. */
	product: string;
	lang: Lang;
	pathname: string;
	title: string;
	description?: string;
	isHome?: boolean;
	is404?: boolean;
	rss?: { href: string; title: string };
	jsonLd?: object;
}

export function buildPageHead(opts: PageHeadOptions) {
	const s = sites[opts.product][opts.lang];
	const options = products.find((p) => p.id === opts.product)!;
	const fullTitle = opts.isHome ? opts.title : `${opts.title} | ${s.name}`;
	const description = opts.description ?? s.description;
	const canonicalPath = opts.pathname.endsWith('/') || opts.is404 ? opts.pathname : `${opts.pathname}/`;
	const canonical = `${siteUrl}${canonicalPath}`;

	const headline = s.home ? s.home.headline : [s.title];
	const alt = 'cjk' in s.locale ? `${s.name}：${headline.join('')}` : `${s.name}: ${headline.join(' ')}`;
	const card = shares[opts.product]?.[opts.lang];
	const shareImage = card ? `${siteUrl}${url(card)}` : undefined;

	const meta: Record<string, string>[] = [
		{ title: fullTitle },
		{ name: 'description', content: description },
		{ property: 'og:title', content: fullTitle },
		{ property: 'og:type', content: opts.isHome ? 'website' : 'article' },
		{ property: 'og:url', content: canonical },
		{ property: 'og:locale', content: s.locale.og },
		{ property: 'og:description', content: description },
		{ property: 'og:site_name', content: s.name },
	];

	if (shareImage) {
		meta.push(
			{ property: 'og:image', content: shareImage },
			{ property: 'og:image:type', content: 'image/png' },
			{ property: 'og:image:width', content: '1200' },
			{ property: 'og:image:height', content: '630' },
			{ property: 'og:image:alt', content: alt },
			{ name: 'twitter:card', content: 'summary_large_image' },
			{ name: 'twitter:image', content: shareImage },
			{ name: 'twitter:image:alt', content: alt },
		);
	}

	const links: Record<string, string>[] = [];
	if (!opts.is404) {
		links.push({ rel: 'canonical', href: canonical });
		for (const l of langs) {
			const altPath = pathIn(canonicalPath, l);
			links.push({ rel: 'alternate', hrefLang: locales[l].tag, href: `${siteUrl}${altPath}` });
		}
		links.push({ rel: 'alternate', hrefLang: 'x-default', href: `${siteUrl}${pathIn(canonicalPath, langs[0])}` });
	}

	links.push({ rel: 'sitemap', href: `${base}/sitemap-index.xml` });
	if (opts.rss) {
		links.push({ rel: 'alternate', type: 'application/rss+xml', title: opts.rss.title, href: opts.rss.href });
	}
	if (options.favicon) {
		links.push({ rel: 'shortcut icon', href: url(`${s.prefix}${options.favicon.replace(/^\//, '')}`), type: options.favicon.endsWith('.svg') ? 'image/svg+xml' : 'image/png' });
	}
	if (options.appleTouchIcon) {
		links.push({ rel: 'apple-touch-icon', href: url(`${s.prefix}${options.appleTouchIcon.replace(/^\//, '')}`) });
	}

	const scripts = opts.jsonLd ? [{ type: 'application/ld+json', children: JSON.stringify(opts.jsonLd) }] : [];
	return { meta, links, scripts };
}
