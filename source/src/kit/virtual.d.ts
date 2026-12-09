// The virtual modules the Vite plugin generates from site.config.ts and docs/.
declare module 'virtual:nsgo-website/options' {
	const options: import('./config').SiteOptions;
	export default options;
	export const stars: number | undefined;
	export const roadmap: import('./roadmap').Roadmap | undefined;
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
		slug: string;
		lang: import('./config').Lang;
		sourceLang: import('./config').Lang;
		isFallback: boolean;
		filePath: string;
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
	}

	export interface CommunityPostData extends CommunityPostSummary {
		html: string;
		headings: Heading[];
		newer?: { slug: string; title: string };
		older?: { slug: string; title: string };
	}

	export const sidebars: Record<string, SidebarEntry[]>;
	export const docRoutes: string[];
	export const docsByKey: Record<string, DocPageData>;
	export const communityByLang: Record<string, CommunityPostSummary[]>;
	export const communityPostsByKey: Record<string, CommunityPostData>;
	export const codeBlocks: Record<string, string>;
}
