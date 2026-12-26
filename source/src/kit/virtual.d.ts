// The virtual modules the Vite plugin generates from site.config.ts and docs/.
declare module 'virtual:nsgo-website/options' {
	const options: import('./config').SiteOptions;
	export default options;
	/** Each product's latest stable release tag (vX.Y.Z), by its id, or undefined when unreleased. */
	export const releases: Record<string, string | undefined>;
	/** The stars of each product's repository, by its address without a trailing slash. */
	export const stars: Record<string, number | undefined>;
	/** Each product's share card per language, as a path of the site, by its id. */
	export const shares: Record<string, Record<string, string>>;
	/** The slugs of each product's docs pages that another product's docs have too, by its id. */
	export const sharedDocs: Record<string, string[]>;
	/** Public repositories of the site's GitHub organization not already listed as products, fetched at build time. */
	export const orgRepos: import('./org-repos').OrgRepo[];
}

declare module 'virtual:nsgo-website/assets' {
	import type { JSX } from '@solidjs/web';
	/** The Solid components the settings name, by their paths there. */
	export const components: Record<string, (props: { lang: string }) => JSX.Element>;
	/** The images the settings name, by their paths there. */
	export const images: Record<string, string>;
}

declare module 'virtual:nsgo-website/icons' {
	/** The Kubai icons the site renders and animates, by name. */
	export const icons: Record<string, import('kubai-icons').KubaiIconData>;
	export const toSvg: typeof import('kubai-icons').toSvg;
}

declare module 'virtual:nsgo-website/code-blocks' {
	/** Highlighted HTML for home split-section code blocks, keyed by codeBlockKey(). */
	export const codeBlocks: Record<string, string>;
}

/** A source file beside a component, highlighted at build time in the language of its extension. */
declare module '*?highlight' {
	export const code: string;
	export const html: string;
}

declare module 'virtual:nsgo-website/content' {
	export interface Heading {
		depth: number;
		slug: string;
		text: string;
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
		product: string;
		slug: string;
		lang: import('./config').Lang;
		sourceLang: import('./config').Lang;
		isFallback: boolean;
		editUrl: string;
		title: string;
		description?: string;
		html: string;
		headings: Heading[];
		prev?: { label: string; href: string };
		next?: { label: string; href: string };
	}

	export interface CommunityPostSummary {
		slug: string;
		lang: import('../locales').SiteLang;
		sourceLang: import('../locales').SiteLang;
		isFallback: boolean;
		availableLangs: import('../locales').SiteLang[];
		repoPath: string;
		readingMinutes: number;
		title: string;
		description: string;
		date: string;
		category: import('../lib/community-core').CommunityCategory;
		author: string;
		authorUrl?: string;
		tags: string[];
		version?: string;
		cover?: string;
		video?: string;
	}

	export interface CommunityPostData extends CommunityPostSummary {
		html: string;
		headings: Heading[];
		newer?: { slug: string; title: string };
		older?: { slug: string; title: string };
	}

	export function loadDoc(
		product: string,
		lang: import('./config').Lang,
		slug: string,
	): Promise<{ doc: DocPageData; sidebar: SidebarEntry[] } | undefined>;
	export function loadCommunityList(lang: import('./config').Lang): Promise<CommunityPostSummary[]>;
	export function loadCommunityPost(
		lang: import('./config').Lang,
		slug: string,
	): Promise<CommunityPostData | undefined>;
}
