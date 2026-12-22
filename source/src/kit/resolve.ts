// A product's settings for one language, with every default filled in:
// what the pages render. Pure, so the Vite plugin, the content loader and
// the pages share it.
import type {
	Action,
	BuiltinNav,
	HomeContent,
	Item,
	Lang,
	Link,
	Localized,
	Maintainer,
	NavItem,
	ProductBackdrop,
	ProductHeroLayout,
	ProductLink,
	ProductOptions,
	ProductPaletteCustom,
	ProductPaletteName,
	ProductSurface,
	ProductTheme,
	Section,
	SiteOptions,
	Sponsor,
	SponsorTier,
	Strings,
} from './config';
import { isLang, locales, nsgoCommunity, type UI } from './locales';

/** The site's languages, its first served at the root; English and Chinese unless set. */
export function languagesOf(options: Pick<SiteOptions, 'languages'>): Lang[] {
	const langs = options.languages ?? ['en', 'zh'];
	if (!langs.length) throw new Error('nsgo-website: languages needs at least one language');
	for (const l of langs) if (!isLang(l)) throw new Error(`nsgo-website: no language "${l}"; use one of ${Object.keys(locales).join(', ')}`);
	return [...new Set(langs)];
}

/** Whether a value is one value per language: an object whose keys are all language codes. */
function isPerLanguage(value: unknown): value is Partial<Record<Lang, unknown>> {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	const keys = Object.keys(value);
	return keys.length > 0 && keys.every(isLang);
}

type Unlocalized<T> = T extends readonly unknown[]
	? { [K in keyof T]: Unlocalized<T[K]> }
	: T extends object
		? keyof T extends Lang
			? Unlocalized<NonNullable<T[keyof T]>>
			: { [K in keyof T]: Unlocalized<T[K]> }
		: T;

/**
 * The value in one language, at every depth; where a value has none for the
 * language, the fallback's, else the first it has.
 */
export function localize<T>(value: T, lang: Lang, fallback: Lang = lang): Unlocalized<T> {
	if (isPerLanguage(value)) {
		const v = lang in value ? value[lang] : fallback in value ? value[fallback] : Object.values(value)[0];
		return localize(v, lang, fallback) as Unlocalized<T>;
	}
	if (Array.isArray(value)) return value.map((v) => localize(v, lang, fallback)) as Unlocalized<T>;
	if (value && typeof value === 'object') {
		return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang, fallback)])) as Unlocalized<T>;
	}
	return value as Unlocalized<T>;
}

/** Words that cannot be a product's id, being paths of the site. */
const RESERVED = new Set(['docs', 'community', 'benchmarks', 'sponsors', 'projects', 'share', 'pagefind', 'gallery', 'live', 'assets', '404']);

/** The site's products, checked: the first is served at the root. */
export function productsOf(options: SiteOptions): ProductOptions[] {
	const langs = languagesOf(options);
	if (!options.products.length) throw new Error('nsgo-website: products needs at least one product');
	const ids = new Set<string>();
	for (const p of options.products) {
		if (!/^[a-z0-9][a-z0-9-]*$/.test(p.id)) throw new Error(`nsgo-website: product id "${p.id}" must be lowercase letters, digits and dashes`);
		if (ids.has(p.id)) throw new Error(`nsgo-website: two products have the id "${p.id}"`);
		if (isLang(p.id) || langs.includes(p.id as Lang) || RESERVED.has(p.id)) throw new Error(`nsgo-website: product id "${p.id}" is taken by the site's paths`);
		ids.add(p.id);
	}
	return options.products;
}

/** The path a product's pages are under: none for the first product, its id and a slash for the others. */
export function productPrefix(options: SiteOptions, id: string): string {
	return options.products[0]?.id === id ? '' : `${id}/`;
}

/**
 * The site's path of a page in a language: the first language's at the
 * root, each other's under its code. A path starting with / is the site's;
 * any other is the product's, under its prefix.
 */
export function pagePath(path: string, lang: Lang, first: Lang, prefix = ''): string {
	const p = path.startsWith('/') ? path.slice(1) : `${prefix}${path}`;
	return lang === first ? p : `${lang}/${p}`;
}

export const isExternal = (href: string) => /^[a-z][a-z0-9+.-]*:/i.test(href);

/** An address as a page of the site under base gives it, with whether it leaves the site. */
export function resolveHref(href: string, lang: Lang, first: Lang, base: string, prefix = ''): { href: string; external: boolean } {
	const root = base.replace(/\/$/, '');
	if (isExternal(href)) return { href, external: true };
	if (href.startsWith('#')) return { href: `${root}/${pagePath('', lang, first, prefix)}${href}`, external: false };
	return { href: `${root}/${pagePath(href, lang, first, prefix)}`, external: false };
}

export interface ResolvedLink {
	label: string;
	href: string;
	external: boolean;
	note?: string;
	icon?: Link['icon'];
	/** The image's path in the settings; the assets module has its file. */
	avatar?: string;
}

export type ResolvedNav = (ResolvedLink & { links?: undefined }) | { label: string; links: ResolvedLink[] };

/** A button in one language; the components resolve its address. */
export type ResolvedAction = Unlocalized<Action>;
export type ResolvedItem = Unlocalized<Item>;
export type ResolvedSection = Unlocalized<Section>;

export interface ResolvedTheme {
	palette: ProductPaletteName | 'custom';
	customPalette?: ProductPaletteCustom;
	hero: ProductHeroLayout;
	backdrop: ProductBackdrop;
	surface: ProductSurface;
}

export function resolveTheme(theme?: ProductTheme): ResolvedTheme {
	const raw = theme?.palette;
	const isCustom = Boolean(raw && typeof raw === 'object');
	return {
		palette: isCustom ? 'custom' : ((raw as ProductPaletteName | undefined) ?? 'cobalt'),
		customPalette: isCustom ? (raw as ProductPaletteCustom) : undefined,
		hero: theme?.hero ?? 'center',
		backdrop: theme?.backdrop ?? 'glow',
		surface: theme?.surface ?? 'bento',
	};
}

export interface ResolvedHome extends Omit<Unlocalized<HomeContent>, 'actions' | 'sections'> {
	actions: ResolvedAction[];
	sections: ResolvedSection[];
}

export type ResolvedSponsor = Unlocalized<Sponsor>;

export interface ResolvedSponsors {
	/** Where readers sponsor the project, without maintainers. */
	href: string;
	maintainers: (Unlocalized<Maintainer> & { href: string })[];
	/** Where invitations to empty places lead: the maintainers' cards, or href. */
	invite: string;
	description: string;
	/** Only those with sponsors or empty places. */
	tiers: ResolvedTier[];
	/** Those the home page shows. */
	home: ResolvedTier[];
}

export interface ResolvedTier {
	title: string;
	layout: SponsorTier['layout'];
	sponsors: ResolvedSponsor[];
	/** Its empty places. */
	left: number;
}

/** The owner and name of a GitHub repository's address. */
export function repoOf(url: string): { owner: string; name: string } {
	const m = url.match(/github\.com\/([^/]+)\/([^/#?]+)/);
	if (!m) throw new Error(`nsgo-website: repo must be a GitHub repository's address, not ${url}`);
	return { owner: m[1], name: m[2].replace(/\.git$/, '') };
}

/** The GitHub organization or user page derived from the site's first product repository. */
export function orgOf(site: Pick<SiteOptions, 'products'>): { owner: string; href: string } | undefined {
	const firstRepo = site.products[0]?.repo;
	if (!firstRepo) return undefined;
	const { owner } = repoOf(firstRepo);
	return { owner, href: `https://github.com/${owner}` };
}

function merge<T>(base: T, over: unknown): T {
	if (!over || typeof over !== 'object') return base;
	const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
	for (const [k, v] of Object.entries(over)) {
		const b = out[k];
		out[k] = b && typeof b === 'object' && !Array.isArray(b) && typeof b !== 'function' ? merge(b, v) : v;
	}
	return out as T;
}

export type Resolved = ReturnType<typeof resolveProduct>;

/** Everything the pages of one product in one language show. */
export function resolveProduct(site: SiteOptions, options: ProductOptions, lang: Lang, base: string) {
	const langs = languagesOf(site);
	const first = langs[0];
	const prefix = productPrefix(site, options.id);
	const resolveHref_ = (href: string) => resolveHref(href, lang, first, base, prefix);
	const locale: (typeof locales)[Lang] = locales[lang];
	const loc = <T>(value: T) => localize(value, lang, first);
	const t: UI = merge(locale.ui, loc(options.strings as Localized<Strings> | undefined));
	const branch = options.branch ?? 'main';
	const repo = options.repo.replace(/\/$/, '');
	const feedback = options.feedback === false ? undefined : (options.feedback ?? `${repo}/issues/new/choose`);
	const docsEntry = options.docs === false ? undefined : (options.docs?.entry ?? 'docs/');

	const link = (l: Link): ResolvedLink => {
		const v = loc(l);
		return { label: v.label, note: v.note, icon: v.icon, avatar: v.avatar, ...resolveHref_(v.href) };
	};

	const home: ResolvedHome | false = (() => {
		if (!options.home) return false;
		const h = loc(options.home) as Unlocalized<HomeContent>;
		const actions: ResolvedAction[] = h.actions ?? [
			...(docsEntry ? [{ label: t.start, href: docsEntry }] : []),
			{ label: 'GitHub', href: repo, icon: 'github' },
		];
		return { ...h, actions, sections: (h.sections ?? []) as ResolvedSection[] };
	})();

	const sponsors: ResolvedSponsors | false = (() => {
		if (!options.sponsors) return false;
		const o = options.sponsors;
		const list = (l: Sponsor[]) => l.map((x) => loc(x) as ResolvedSponsor);
		const left = (tier: SponsorTier) => Math.max(0, (tier.places ?? 0) - tier.sponsors.length);
		const shown = o.tiers.filter((tier) => tier.sponsors.length || left(tier));
		const tiers: ResolvedTier[] = shown.map((tier) => ({ title: loc(tier.title), layout: tier.layout, sponsors: list(tier.sponsors), left: left(tier) }));
		const href = o.href ?? `https://github.com/sponsors/${repoOf(repo).owner}`;
		const maintainers = (o.maintainers ?? []).map((m) => ({ ...(loc(m) as Unlocalized<Maintainer>), href: m.href ?? `https://github.com/sponsors/${m.login}` }));
		return {
			href,
			maintainers,
			invite: maintainers.length ? resolveHref_('sponsors/#become').href : href,
			description: o.description ? loc(o.description) : t.sponsors.description(options.name),
			tiers,
			home: tiers.filter((_, i) => shown[i].home),
		};
	})();

	const community = (site.community === false ? [] : (site.community ?? nsgoCommunity(t))).map(link);
	const communityPage = community.find((item) => !item.external);
	const accounts = (site.accounts ?? []).map(link);

	// The benchmarks and the sponsors are the site's: products without a page of their own share the first product's.
	const main = site.products[0];
	const benchmarksPath = main.pages?.includes('benchmarks/') ? '/benchmarks/' : undefined;
	const sponsorsPath = sponsors ? 'sponsors/' : main.sponsors ? '/sponsors/' : undefined;
	const hasProjectsPage = site.products.length + (site.productLinks?.length ?? 0) > 1;
	const projectsLink = hasProjectsPage ? link({ label: t.nav.projects, href: '/projects/' }) : undefined;
	const docsLink = docsEntry ? [link({ label: t.nav.docs, href: docsEntry })] : [];
	const sponsorsLink = sponsorsPath ? link({ label: t.nav.sponsors, href: sponsorsPath }) : undefined;
	const communityNav: ResolvedNav[] = communityPage
		? [{ label: t.nav.community, href: communityPage.href, external: false }]
		: community.length
			? [{ label: t.nav.community, links: community }]
			: [];

	const builtin: Record<BuiltinNav, ResolvedNav[]> = {
		benchmarks: benchmarksPath ? [link({ label: t.nav.benchmarks, href: benchmarksPath })] : [],
	};
	const nav: ResolvedNav[] = [
		...(home ? [link({ label: t.nav.home, href: '' })] : []),
		...(options.nav ?? []).flatMap((n: NavItem): ResolvedNav[] => {
			if (typeof n === 'string') return builtin[n];
			if ('links' in n) return [{ label: loc(n.label), links: n.links.map(link) }];
			if (loc(n.href).startsWith('#')) throw new Error(`nsgo-website: the header of "${options.id}" cannot link to ${loc(n.href)}, a part of its home page`);
			return [link({ label: n.label, href: n.href })];
		}),
		...docsLink,
		...communityNav,
		...(sponsorsLink ? [sponsorsLink] : []),
	];

	const f = options.footer ?? {};
	const footer = {
		copyright: f.copyright ? loc(f.copyright) : `© ${new Date().getFullYear()} ${options.name}`,
		license:
			f.license === false
				? undefined
				: f.license
					? { label: loc(f.license.label), href: f.license.href }
					: { label: t.license, href: `${repo}/blob/${branch}/LICENSE` },
		links: [
			...docsLink,
			link({ label: 'GitHub', href: repo }),
			...(feedback ? [link({ label: t.nav.feedback, href: feedback })] : []),
			...(site.privacy ? [link({ label: t.nav.privacy, href: site.privacy })] : []),
		],
		/** At the end of the row, with its heart. */
		sponsors: sponsorsLink,
	};

	const root = base.replace(/\/$/, '');
	const at = (path: string) => `${root}/${pagePath(path, lang, first, prefix)}`;
	const theme = resolveTheme(options.theme);
	return {
		/** The product's id, and the path its pages are under. */
		id: options.id,
		prefix,
		lang,
		/** The site's languages, its first at the root. */
		langs,
		locale,
		t,
		name: options.name,
		tagline: options.tagline ? loc(options.tagline) : undefined,
		title: loc(options.title),
		description: loc(options.description),
		logo: options.logo,
		theme,
		repo,
		branch,
		editLink: options.editLink ?? true,
		feedback,
		nav,
		community,
		accounts,
		home,
		sponsors,
		footer,
		paths: {
			home: at(''),
			docs: docsEntry ? at(docsEntry) : undefined,
			projects: projectsLink?.href,
			/** The sponsors page its links open: its own, or the first product's. */
			sponsors: sponsorsLink?.href,
		},
	};
}

/** The home page's top status pill: the latest release number linking to its GitHub release, or "In development" linking to the repo. */
export function releaseStatus(release: string | undefined, repo: string, inDevelopment: string): { label: string; href: string } {
	const base = repo.replace(/\/$/, '');
	return release
		? { label: release.replace(/^v/, ''), href: `${base}/releases/tag/${release}` }
		: { label: inDevelopment, href: base };
}

/**
 * Where switching to a product leads from a page, given by its path below its
 * own product: from the docs to the same page of the product's docs when it is
 * one of the pages they share, else to their entry; from any other page home.
 */
export function pageInProduct(page: string, to: Pick<Resolved, 'paths'>, shared: string[] = []): string {
	const slug = page.replace(/\/+$/, '');
	if (!to.paths.docs || !/^docs(\/|$)/.test(slug)) return to.paths.home;
	return shared.includes(slug) ? `${to.paths.home}${slug}/` : to.paths.docs;
}

/** Short display name for a compact product bar: drops a leading "<rootName> " prefix on sibling products. */
export function shortProductName(name: string, rootName: string): string {
	if (!rootName || name === rootName) return name;
	const prefix = `${rootName} `;
	return name.startsWith(prefix) && name.length > prefix.length ? name.slice(prefix.length) : name;
}

/** Maximum total items shown in a single column before the header's product menu switches to two columns. */
export const PRODUCT_MENU_SINGLE_COLUMN_LIMIT = 5;

export type ProductMenuEntry =
	| { kind: 'product'; id: string; group?: string }
	| { kind: 'link'; link: Unlocalized<ProductLink>; group?: string };

export interface ProductMenuGroup {
	id: string;
	label?: string;
	items: ProductMenuEntry[];
}

export interface ProductMenuLayout {
	groups: ProductMenuGroup[];
	showGroupHeaders: boolean;
	columns: 1 | 2;
}

/**
 * The header's menu of products in one language: entries grouped by
 * productGroups (empty groups and groups kept out of the menu omitted, unless
 * all asks for every group, as the projects page does), with group headers shown only when
 * more than one non-empty group exists, and two columns only when the total
 * exceeds PRODUCT_MENU_SINGLE_COLUMN_LIMIT.
 */
export function resolveProductMenu(
	site: Pick<SiteOptions, 'products' | 'productLinks' | 'productGroups' | 'languages'>,
	lang: Lang,
	{ all = false }: { all?: boolean } = {},
): ProductMenuLayout {
	const first = languagesOf(site)[0];
	const known = site.productGroups ?? [];
	// An entry of no group, or of a group not set, belongs to the first group.
	const groupOf = (group?: string) => (known.some((g) => g.id === group) ? group : known[0]?.id);
	const listed = new Set(known.filter((g) => all || g.menu !== false).map((g) => g.id));
	const entries: ProductMenuEntry[] = [
		...(site.products.length ? [{ kind: 'product' as const, id: site.products[0].id, group: groupOf(site.products[0].group) }] : []),
		...(site.productLinks ?? []).map((p) => ({ kind: 'link' as const, link: localize(p, lang, first), group: groupOf(p.group) })),
		...site.products.slice(1).map((p) => ({ kind: 'product' as const, id: p.id, group: groupOf(p.group) })),
	].filter((entry) => !known.length || listed.has(entry.group!));

	const groups: ProductMenuGroup[] = known.length
		? known
				.filter((g) => listed.has(g.id))
				.map((g) => ({ id: g.id, label: localize(g.label, lang, first), items: entries.filter((e) => e.group === g.id) }))
				.filter((g) => g.items.length > 0)
		: entries.length
			? [{ id: '', items: entries }]
			: [];

	return {
		groups,
		showGroupHeaders: groups.length > 1,
		columns: entries.length > PRODUCT_MENU_SINGLE_COLUMN_LIMIT ? 2 : 1,
	};
}

export interface ResolvedProjectTag {
	id: string;
	label: string;
}

/**
 * The projects page's tags in one language, in their configured order.
 * Falls back to productGroups when projectTags is not set.
 */
export function resolveProjectTags(
	site: Pick<SiteOptions, 'projectTags' | 'productGroups' | 'languages'>,
	lang: Lang,
): ResolvedProjectTag[] {
	const first = languagesOf(site)[0];
	const source = site.projectTags ?? site.productGroups ?? [];
	return source.map((tag) => ({ id: tag.id, label: localize(tag.label, lang, first) }));
}

/**
 * Normalize a project's tags against the site's known tag order: keep known ids,
 * drop duplicates, preserve site order. Falls back to the product's group when
 * tags is omitted.
 */
export function normalizeProjectTags(knownIds: readonly string[], raw?: readonly string[], fallbackGroup?: string): string[] {
	const input = raw !== undefined ? raw : fallbackGroup ? [fallbackGroup] : [];
	if (!input.length) return [];
	const selected = new Set(input);
	return knownIds.filter((id) => selected.has(id));
}

/** Resolve tags for an organization repository from site.repoTags (matched case-insensitively by name). */
export function resolveRepoTags(
	repoName: string,
	repoTags: Record<string, string[]> | undefined,
	knownIds: readonly string[],
): string[] {
	if (!repoTags) return [];
	const direct = repoTags[repoName];
	if (direct) return normalizeProjectTags(knownIds, direct);
	const lower = repoName.toLowerCase();
	for (const [name, tags] of Object.entries(repoTags)) {
		if (name.toLowerCase() === lower) return normalizeProjectTags(knownIds, tags);
	}
	return [];
}

/** Every file the settings name, by kind: components to render, images to import and Kubai icons to bundle. */
export function assetsOf(site: SiteOptions): { components: string[]; images: string[]; icons: string[] } {
	const langs = languagesOf(site);
	const components = new Set<string>();
	const images = new Set<string>();
	const icons = new Set<string>(['languages', 'globe', 'sun', 'moon', 'monitor']);
	for (const p of site.productLinks ?? []) images.add(p.logo);
	for (const c of site.community || []) if (c.avatar) images.add(c.avatar);
	for (const a of site.accounts ?? []) if (a.avatar) images.add(a.avatar);
	for (const options of site.products) {
		images.add(options.logo);
		for (const i of options.icons ?? []) icons.add(i);
		const links: Link[] = [];
		for (const n of options.nav ?? []) if (typeof n !== 'string' && 'links' in n) links.push(...n.links);
		for (const l of links) if (l.avatar) images.add(l.avatar);
		if (options.sponsors) {
			icons.add('heart');
			const shown = [...(options.sponsors.maintainers ?? []).map((m) => ({ image: m.avatar })), ...options.sponsors.tiers.flatMap((tier) => (tier.layout === 'name' ? [] : tier.sponsors))];
			for (const s of shown as { image?: string; imageDark?: string }[]) for (const m of [s.image, s.imageDark]) if (m) images.add(m);
		}
		if (!options.home) continue;
		for (const lang of langs) {
			const h = localize(options.home, lang, langs[0]) as Unlocalized<HomeContent>;
			if (h.visual) components.add(h.visual);
			for (const s of (h.sections ?? []) as Unlocalized<Section>[]) {
				if ((s.type === 'component' || s.type === 'split') && s.component) components.add(s.component);
				if (s.type === 'tabs') {
					for (const tab of s.tabs ?? []) {
						if (tab.component) components.add(tab.component);
						for (const i of tab.items ?? []) if (i.icon) icons.add(i.icon);
					}
				}
				if (s.type === 'end' && s.logo && s.logo !== 'nsgo') images.add(s.logo);
				if ('items' in s) for (const i of s.items ?? []) if (i.icon) icons.add(i.icon);
			}
		}
	}
	return { components: [...components], images: [...images], icons: [...icons] };
}
