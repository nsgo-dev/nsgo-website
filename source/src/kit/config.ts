// The settings of a site of several products: the site's own languages and
// address, then each product's pages. Every string a reader sees may be one
// string for every language or one per language, as { en, zh }; so may any
// larger part, such as a whole section or the whole home page, when the
// languages differ in more than their words. A language a value leaves out
// takes the site's first language's value.
import type { KitIconName } from './icon-paths';
import type { Lang } from './locales';

export type { Lang, KitIconName };

/** A value for every language, or one per language by its code. */
export type Localized<T> = T | { [L in Lang]?: T };
export type Text = Localized<string>;

/** The places of NSGo's community whose own logos the kit has. */
export type PlaceLogo = 'nsgo' | 'telegram' | 'awesome-nsgo';

/**
 * A link. An address with a scheme (https:, mailto:) leaves the site; one
 * starting with # is a part of the product's home page; one starting with /
 * is a path of the site, and any other a path of the product, as the site's
 * first language has them. Other languages take them under their code, and
 * a product other than the first under its id: docs/ of the media product
 * becomes media/docs/ and zh/media/docs/.
 */
export interface Link {
	label: Text;
	href: Text;
	/** A line under the label in menus. */
	note?: Text;
	/** A kit icon, or the logo of one of NSGo's places. */
	icon?: KitIconName | PlaceLogo;
	/** An image file, from the project's root, shown round in place of the icon. */
	avatar?: string;
}

/** Links whose words the kit has: the site's benchmarks page. */
export type BuiltinNav = 'benchmarks';

/** A link of the header's navigation, a menu of links when it has links, or one of the kit's own by name. */
export type NavItem = BuiltinNav | { label: Text; href: Text } | { label: Text; links: Link[] };

/** A button of the hero or of the end card. */
export interface Action {
	label: Text;
	href: Text;
	/** primary is filled, secondary outlined; the first is primary unless set. */
	variant?: 'primary' | 'secondary';
	/** A kit icon before the label. */
	icon?: KitIconName;
}

/** One highlight of a section: a Kubai icon, a title and a sentence or two. */
export interface Item {
	/** A Kubai Icons name, such as 'film' or 'app-window'. */
	icon?: string;
	/** The icon's color; sections give each item one of theirs otherwise. */
	color?: string;
	title: Text;
	text: Text;
}

interface SectionHead {
	/** The section's anchor, as in #features. */
	id?: string;
	eyebrow?: Text;
	/** Chinese and Japanese headings break only after a full-width comma. */
	title: Text;
	text?: Text;
}

/** Visual layout variant of a features section. */
export type FeaturesVariant = 'grid' | 'bento' | 'rows' | 'mosaic' | 'editorial';

/** Cards in a grid with their icons above, three to a row on wide screens. */
export interface FeaturesSection extends SectionHead {
	type: 'features';
	variant?: FeaturesVariant;
	items: Localized<Item[]>;
	columns?: number;
}

/** Visual layout variant of a cards section. */
export type CardsVariant = 'grid' | 'compact' | 'deck';

/** Cards in one strip with their icons beside, four to a row on wide screens. */
export interface CardsSection extends SectionHead {
	type: 'cards';
	variant?: CardsVariant;
	items: Localized<Item[]>;
	columns?: number;
}

/** Visual layout variant of a split section. */
export type SplitVariant = 'split' | 'stacked' | 'panel';

/** Words and points on one side, code or a component on the other. */
export interface SplitSection extends SectionHead {
	type: 'split';
	variant?: SplitVariant;
	items?: Localized<Item[]>;
	code?: { code: string; lang: string };
	/** A Solid component module, from the project's root, given { lang }. */
	component?: string;
}

/** One switchable view inside a tabs section. */
export interface TabPanel {
	label: Text;
	title: Text;
	text?: Text;
	items?: Localized<Item[]>;
	code?: { code: string; lang: string };
	/** A Solid component module, from the project's root, given { lang }. */
	component?: string;
}

/** Interactive tabbed workbench switching between code, visuals and points. */
export interface TabsSection extends SectionHead {
	type: 'tabs';
	tabs: Localized<TabPanel[]>;
}

/** A closing card over a field of characters, with a logo and buttons. */
export interface EndSection extends SectionHead {
	type: 'end';
	/** An image file from the project's root, or 'nsgo' for NSGo's logo. */
	logo?: string;
	actions?: Action[];
}

/** A project's own Solid component module, from the project's root, given { lang }. */
export interface ComponentSection {
	type: 'component';
	component: string;
}

export type Section = FeaturesSection | CardsSection | SplitSection | TabsSection | EndSection | ComponentSection;

export interface HomeContent {
	/** The small pill above the headline. Defaults to the latest release number (linking to its GitHub release) or "In development" (linking to the repo). */
	status?: Text;
	/** Two lines; the second takes the accent. */
	headline: Localized<[string, string]>;
	lead: Text;
	/** Defaults to the docs and the repository. */
	actions?: Action[];
	/** Short tags under the buttons, as the platforms. */
	chips?: Localized<string[]>;
	/** The Solid component module beside the words, from the project's root, given { lang }. */
	visual?: string;
	sections?: Localized<Section[]>;
}

/** A docs sidebar group or entry, its labels in each language. */
export type SidebarItem =
	| string
	| { label: Text; slug: string }
	| { label: Text; link: string }
	| { label: Text; items: SidebarItem[]; collapsed?: boolean }
	| { label: Text; autogenerate: { directory: string; collapsed?: boolean }; collapsed?: boolean };

export interface DocsOptions {
	/**
	 * The GitHub repository the docs are read from, fetched when the site
	 * builds; defaults to the product's.
	 */
	repo?: string;
	/** Its branch; defaults to the product's. */
	branch?: string;
	/**
	 * The folder of the docs in the repository, with one folder per language
	 * named by its code: with English first, en/quick-start.md is served as
	 * docs/quick-start/ and zh/quick-start.md as zh/docs/quick-start/.
	 * Defaults to docs/public.
	 */
	dir?: string;
	/** The page the docs link opens, as 'docs/tsx/'; defaults to docs/, the docs' index.md. */
	entry?: string;
	/**
	 * Every docs page by its first language's slug, as 'docs/quick-start'.
	 * Defaults to the pages' front matter: pages without a `group` by their
	 * `order`, then each group in the order of its first page.
	 */
	sidebar?: SidebarItem[];
	/** The front matter groups' names in the languages whose pages leave them in English. */
	groups?: Record<string, Text>;
}

/** The footer's words; its links are the same for every product: the docs, GitHub, feedback, the site's privacy notice and the sponsors. */
export interface FooterOptions {
	/** Defaults to © the year and the project's name. */
	copyright?: Text;
	/** Defaults to MIT, linking the repository's LICENSE; false shows none. */
	license?: { label: Text; href: string } | false;
}

/** A sponsor of the project, as its tier shows it. */
export interface Sponsor {
	name: string;
	/** Where the sponsor's logo, avatar or name links to. */
	href?: string;
	/** An image file from the site's root: a logo, or a person's avatar; the name tier shows none. */
	image?: string;
	/** The logo on the dark theme, for one that would not show on a dark background. */
	imageDark?: string;
	/** A line under a featured sponsor's logo, or what a service sponsor gives. */
	text?: Text;
}

/**
 * A tier of the sponsors page: its title, as the project's own tiers name
 * it, and how its sponsors show.
 */
export interface SponsorTier {
	title: Text;
	layout: 'featured' | 'large' | 'small' | 'service' | 'avatar' | 'name';
	/** Whether the home page shows the tier too, before its closing card. */
	home?: boolean;
	/** The places the tier offers. */
	places?: number;
	sponsors: Sponsor[];
}

/** A person readers sponsor, as GitHub Sponsors shows them. */
export interface Maintainer {
	name: string;
	/** Their GitHub login, shown under the name. */
	login: string;
	/** An image file from the site's root. */
	avatar: string;
	/** What they do for the project. */
	text?: Text;
	/** Where they are sponsored; defaults to their GitHub Sponsors. */
	href?: string;
}

export interface SponsorsOptions {
	href?: string;
	maintainers?: Maintainer[];
	description?: Text;
	tiers: SponsorTier[];
}

/** Words of the site's frame, to change from the package's own. */
export interface Strings {
	nav?: Partial<Record<'label' | 'menu' | 'products' | 'home' | 'docs' | 'benchmarks' | 'github' | 'community' | 'feedback' | 'privacy' | 'sponsors', string>>;
	theme?: Partial<Record<'name' | 'light' | 'dark' | 'auto', string>>;
	language?: Partial<Record<'name' | 'auto', string>>;
	start?: string;
	license?: string;
}

/** Built-in color palettes for a product; each adapts to light and dark themes. */
export type ProductPaletteName = 'cobalt' | 'arcade' | 'indigo' | 'cinema' | 'editorial';

/** Custom accent colors for a product when none of the built-in palettes fit. */
export interface ProductPaletteCustom {
	/** Primary accent on dark surfaces, e.g. '#2dd4bf'. */
	dark: string;
	/** Primary accent on light surfaces, e.g. '#0f766e'. */
	light: string;
	/** Optional headline gradient on dark surfaces. */
	gradientDark?: string;
	/** Optional headline gradient on light surfaces. */
	gradientLight?: string;
	/** Optional filled CTA background on dark surfaces; defaults to dark. */
	ctaDark?: string;
	/** Optional filled CTA background on light surfaces; defaults to light. */
	ctaLight?: string;
}

/** Hero composition: centered keynote or split two-column stage beside copy. */
export type ProductHeroLayout = 'center' | 'split';

/** Ambient background texture for the hero and closing stage. */
export type ProductBackdrop = 'glow' | 'grid' | 'dots' | 'beam' | 'paper';

/** Surface and card visual grammar across home sections. */
export type ProductSurface = 'bento' | 'hud' | 'hairline' | 'cinema' | 'editorial';

/** Visual identity of a product: palette, hero composition, backdrop and surface grammar. */
export interface ProductTheme {
	palette?: ProductPaletteName | ProductPaletteCustom;
	hero?: ProductHeroLayout;
	backdrop?: ProductBackdrop;
	surface?: ProductSurface;
}

/** A product of the site: its home page, docs and pages, under its own header and footer. */
export interface ProductOptions {
	/** The product's path: the first product is served at the site's root, every other under /<id>/. */
	id: string;
	name: string;
	/** The id of a group in the site's productGroups, for the header's menu of products. */
	group?: string;
	/** Tag ids from the site's projectTags, shown and filtered on the projects page. */
	tags?: string[];
	/** A line under the product's name in the header's menu of products. */
	tagline?: Text;
	title: Text;
	description: Text;
	logo: string;
	/** Visual identity for this product's pages; omit to inherit the default cobalt Bento look. */
	theme?: ProductTheme;
	/**
	 * A folder, from the site's root, served as is under the product's path:
	 * the share cards of its pages, share/<lang>.png at 1200×630, and any
	 * other file. A language without a card takes the first language's.
	 */
	public?: string;
	/** Paths in the public folder. */
	favicon?: string;
	appleTouchIcon?: string;
	repo: string;
	branch?: string;
	editLink?: boolean;
	/** Defaults to the repository's page for a new issue. */
	feedback?: string | false;
	/**
	 * The header's links between the home page, which every product starts
	 * with, and the docs, the community and the sponsors, which every
	 * product ends with. They lead to pages, never to parts of the home page.
	 */
	nav?: NavItem[];
	docs?: DocsOptions | false;
	home: Localized<HomeContent> | false;
	/** The product's own sponsors page; without one its links lead to the first product's. */
	sponsors?: SponsorsOptions | false;
	footer?: FooterOptions;
	strings?: Localized<Strings>;
	icons?: string[];
	/** The paths of the product's own pages, such as 'benchmarks/', which the site's routes draw. */
	pages?: string[];
}

/** A group in the header's menu of products, such as libraries or apps. */
export interface ProductGroup {
	id: string;
	label: Text;
	/**
	 * false keeps the group's products out of the header's menu and the
	 * product bar; the projects page still lists them, under the group's label.
	 */
	menu?: boolean;
}

/** A tag on the projects directory page, such as libraries, apps, games or tools. */
export interface ProjectTag {
	id: string;
	label: Text;
}

/** A product with a site of its own, listed after the first product in the header's menu of products and opened in a new tab. */
export interface ProductLink {
	name: string;
	/** The id of a group in the site's productGroups, for the header's menu of products. */
	group?: string;
	/** Tag ids from the site's projectTags, shown and filtered on the projects page. */
	tags?: string[];
	tagline?: Text;
	/** An image file from the project's root. */
	logo: string;
	href: string;
	/** Its GitHub repository, whose stars the menu shows. */
	repo?: string;
}

export interface SiteOptions {
	/** Public origin URL of the deployed site, e.g. https://nsgo.dev */
	siteUrl?: string;
	/** Every product's languages; the first is served at the root. */
	languages?: Lang[];
	/** The products; the first is served at the site's root. */
	products: ProductOptions[];
	/** Groups of the header's menu of products, in their order. */
	productGroups?: ProductGroup[];
	/** Tags shown and filtered on the projects page, in their order. */
	projectTags?: ProjectTag[];
	/** Tag ids for organization repositories on the projects page, keyed by repository name. */
	repoTags?: Record<string, string[]>;
	/** Products elsewhere, after the first product in the menu of products. */
	productLinks?: ProductLink[];
	/** GitHub repositories of the organization the projects page leaves out, such as the site's own. */
	hiddenRepos?: string[];
	/** Community links shown in the header of every product. */
	community?: Link[] | false;
	/** Social accounts shown in the header of every product. */
	accounts?: Link[];
	/** The site's privacy notice, linked from every product's footer; without one there is no link. */
	privacy?: string;
}

/** The settings, typed; for a site.config.ts that vite.config.ts imports. */
export function defineSite(options: SiteOptions): SiteOptions {
	return options;
}

/** A product's settings, typed. */
export function defineProduct(options: ProductOptions): ProductOptions {
	return options;
}
