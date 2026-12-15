// Every page's frame: the shared header and footer around the page's own
// content (home, benchmarks, community, sponsors, or docs).
import type { JSX } from '@solidjs/web';
import { createMemo, Show } from 'solid-js';
import { useRouterState } from '@tanstack/solid-router';
import type { SidebarEntry } from 'virtual:nsgo-website/content';
import { docsUI } from '../docs-ui';
import { useSite } from '../site';
import type { Lang } from '../locales';
import DocsSidebar from './shell/DocsSidebar';
import MenuPane from './shell/MenuPane';
import ProductBar from './shell/ProductBar';
import SiteFooter from './shell/SiteFooter';
import SiteHeader from './shell/SiteHeader';

export interface PageProps {
	lang: Lang;
	title?: string;
	description?: string;
	/** Whether the page is indexed by Pagefind (defaults to false for marketing/index pages). */
	search?: boolean;
	/** Whether the page uses the docked docs layout. */
	hasSidebar?: boolean;
	sidebar?: SidebarEntry[];
	currentSlug?: string;
	is404?: boolean;
	children?: JSX.Element;
}

export function Page(props: PageProps): JSX.Element {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const isDocs = () => Boolean(props.hasSidebar);
	const isHome = () => !isDocs();
	const s = useSite(() => props.lang);
	// Search finds the pages of the product it is opened in.
	const filter = () => `product:${s().id}`;
	const paletteStyle = createMemo((): JSX.CSSProperties | undefined => {
		const custom = s().theme.customPalette;
		if (!custom) return undefined;
		const vars: Record<string, string> = {
			'--theme-accent-dark': custom.dark,
			'--theme-accent-light': custom.light,
		};
		if (custom.gradientDark) vars['--theme-gradient-dark'] = custom.gradientDark;
		if (custom.gradientLight) vars['--theme-gradient-light'] = custom.gradientLight;
		if (custom.ctaDark) vars['--theme-cta-dark'] = custom.ctaDark;
		if (custom.ctaLight) vars['--theme-cta-light'] = custom.ctaLight;
		return vars;
	});

	return (
		<div
			class={{ shell: true, 'is-home': isHome(), 'is-docs': isDocs() }}
			data-palette={s().theme.palette}
			style={paletteStyle()}
		>
			<ProductBar lang={props.lang} pathname={pathname()} />
			<SiteHeader lang={props.lang} pathname={pathname()} is404={props.is404} />
			<MenuPane lang={props.lang} pathname={pathname()} is404={props.is404} />
			<Show
				when={isDocs()}
				fallback={
					<div class="main-frame" data-pagefind-body={props.search ? '' : undefined} data-pagefind-filter={props.search ? filter() : undefined}>
						<main>{props.children}</main>
					</div>
				}
			>
				<div class="container docs-frame">
					<Show when={props.sidebar}>
						{(entries) => (
							<aside class="docs-sidebar">
								<nav class="sidebar-content" aria-label={docsUI[props.lang].sidebar}>
									<DocsSidebar entries={entries()} currentSlug={props.currentSlug ?? ''} />
								</nav>
							</aside>
						)}
					</Show>
					<div class="main-frame" data-pagefind-body={props.search !== false ? '' : undefined} data-pagefind-filter={props.search !== false ? filter() : undefined}>
						{props.children}
					</div>
				</div>
			</Show>
			<SiteFooter lang={props.lang} />
		</div>
	);
}

export default Page;
