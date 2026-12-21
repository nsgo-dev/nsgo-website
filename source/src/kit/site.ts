/// <reference path="./virtual.d.ts" />
// Each product's settings in each language, and the site's paths: a page's
// path starts with its language's code, unless it is the first language,
// then its product's id, unless it is the first product.
import { useRouterState } from '@tanstack/solid-router';
import { createMemo, type Accessor } from 'solid-js';
import options, { orgRepos, releases, shares, sharedDocs, stars } from 'virtual:nsgo-website/options';
import type { Lang } from './config';
import { languagesOf, orgOf, pageInProduct, productPrefix, resolveHref, resolveProduct, type Resolved } from './resolve';
import { locales } from './locales';

export { options, orgRepos, releases, shares, stars };

export const base = (import.meta.env?.BASE_URL ?? '/').replace(/\/$/, '');
export const siteUrl = (options.siteUrl ?? 'https://nsgo.dev').replace(/\/$/, '');

/** The site's languages; the first is served at the root. */
export const langs = languagesOf(options);
export const first = langs[0];

/** The products; the first is served at the root. */
export const products = options.products;
export const rootProduct = products[0].id;
/** Products elsewhere, after the first product in the menu of products. */
export const productLinks = options.productLinks ?? [];
/** Groups of the header's menu of products, in their order. */
export const productGroups = options.productGroups ?? [];
/** The GitHub organization page of the site's products, derived from the first product's repository. */
export const siteOrg = orgOf(options);
/** Whether the site lists more than one product (including external product links). */
export const hasMultipleProducts = products.length + productLinks.length > 1;

/** Each product's content in each of the site's languages, by its id. */
export const sites = Object.fromEntries(
	products.map((p) => [p.id, Object.fromEntries(langs.map((l) => [l, resolveProduct(options, p, l, base)])) as Record<Lang, Resolved>]),
) as Record<string, Record<Lang, Resolved>>;

/** A repository's stars, or undefined when GitHub did not tell them. */
export function starCount(repo: string): number | undefined {
	return stars[repo.replace(/\/$/, '')];
}

/** A repository's stars as a language writes them, such as 1K, or undefined when GitHub did not tell them. */
export function starsIn(repo: string, lang: Lang): string | undefined {
	const count = starCount(repo);
	return count === undefined ? undefined : new Intl.NumberFormat(locales[lang].tag, { notation: 'compact' }).format(count);
}

/** A path of the site under its base, which is a subpath on GitHub Pages. */
export function url(path: string): string {
	return `${base}/${path.replace(/^\//, '')}`;
}

/** An address of a product's settings as a page in a language has it. */
export function hrefIn(href: string, lang: Lang, product: string) {
	return resolveHref(href, lang, first, base, productPrefix(options, product));
}

/** The site's language of a BCP-47 tag. */
export function langOf(tag: string): Lang {
	return langs.find((l) => locales[l].tag.toLowerCase() === tag.toLowerCase()) ?? first;
}

/** A path's segments below the base. */
const segments = (pathname: string) => pathname.slice(base.length).replace(/^\//, '').split('/');

/** The language a path of the site is in, by its first segment. */
export function langOfPath(pathname: string): Lang {
	const segment = segments(pathname)[0];
	return langs.find((l) => l !== first && l === segment) ?? first;
}

/** The product a path of the site is in, by the segment after its language. */
export function productOfPath(pathname: string): string {
	const parts = segments(pathname);
	const segment = langOfPath(pathname) === first ? parts[0] : parts[1];
	return products.find((p, i) => i > 0 && p.id === segment)?.id ?? rootProduct;
}

/** The same page's path in another language. */
export function pathIn(pathname: string, lang: Lang): string {
	const from = langOfPath(pathname);
	let path = pathname.slice(base.length).replace(/^\//, '');
	if (from !== first) path = path.slice(from.length).replace(/^\//, '');
	return `${base}/${lang === first ? '' : `${lang}/`}${path}`;
}

/** Whether a link of the navigation leads to the page at a path or above it; every page is below a home page, so that is only itself. */
export function isCurrent(href: string, pathname: string, lang: Lang): boolean {
	const norm = (p: string) => p.replace(/\/*$/, '/');
	const [link, page] = [norm(href), norm(pathname)];
	return products.some((p) => norm(sites[p.id][lang].paths.home) === link) ? page === link : page.startsWith(link);
}

/** Where switching to another product leads from a path of the site, in its language. */
export function pathInProduct(pathname: string, product: string): string {
	const lang = langOfPath(pathname);
	const from = sites[productOfPath(pathname)][lang];
	return pageInProduct(pathname.slice(from.paths.home.length), sites[product][lang], sharedDocs[product]);
}

/** The current page's product in a language, by the router's path. */
export function useSite(lang: () => Lang): Accessor<Resolved> {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return createMemo(() => sites[productOfPath(pathname())][lang()]);
}

/** Normalize a href for local dev when linking to a site-hosted standalone app. */
export function resolveDevHref(href: string): string {
	if (import.meta.env?.DEV && href.startsWith(`${siteUrl}/`)) {
		return href.slice(siteUrl.length);
	}
	return href;
}
