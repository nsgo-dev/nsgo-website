// A documentation page: docked sidebar, mobile page picker + TOC bar, desktop
// sticky TOC rail, page title & lead, rendered Markdown prose, GitHub edit
// link, and previous/next pagination.
import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, Show } from 'solid-js';
import type { DocPageData, SidebarEntry } from 'virtual:nsgo-website/content';
import { docsUI } from '../docs-ui';
import { KitIcon } from '../icons';
import { locales } from '../locales';
import { base, site } from '../site';
import { SiteLink } from './Link';
import Page from './Page';
import DocPicker from './shell/DocPicker';
import TableOfContents from './shell/TableOfContents';

export interface DocsPageProps {
	doc: DocPageData;
	sidebar: SidebarEntry[];
}

export function DocsPage(props: DocsPageProps): JSX.Element {
	const s = createMemo(() => site[props.doc.lang]);
	const ui = createMemo(() => docsUI[props.doc.lang]);
	const hasToc = createMemo(() => props.doc.headings.length > 0);
	const editHref = createMemo(() => {
		const basePath = s().path.replace(/^\/+|\/+$/g, '');
		const prefix = basePath ? `/${basePath}/` : '/';
		const normalized = new URL(props.doc.filePath, `https://example.com${prefix}`).pathname.slice(1);
		return `${s().repo}/edit/${s().branch}/${normalized}`;
	});
	let proseRef: HTMLDivElement | undefined;

	// If a doc contains live-preview boxes and was reached via client-side
	// navigation, dynamically execute /live/boxes.js so the boxes mount.
	createEffect(
		() => props.doc.html,
		() => {
			if (!proseRef) return;
			const liveBoxes = proseRef.querySelectorAll('.live:not([data-status])');
			if (!liveBoxes.length) return;
			const script = document.createElement('script');
			script.type = 'module';
			script.src = `${base}/live/boxes.js?t=${Date.now()}`;
			proseRef.append(script);
		},
	);

	return (
		<Page
			lang={props.doc.lang}
			title={props.doc.title}
			description={props.doc.description}
			hasSidebar
			sidebar={props.sidebar}
			currentSlug={props.doc.slug}
			search
		>
			<div class={{ 'two-column': true, 'has-toc': hasToc() }}>
				<Show
					when={hasToc()}
					fallback={
						<aside class="toc toc-bare print:hidden">
							<div class="docs-bar">
								<DocPicker
									lang={props.doc.lang}
									sidebar={props.sidebar}
									currentSlug={props.doc.slug}
									fallbackTitle={props.doc.title}
								/>
							</div>
						</aside>
					}
				>
					<aside class="toc print:hidden">
						<TableOfContents
							lang={props.doc.lang}
							headings={props.doc.headings}
							sidebar={props.sidebar}
							currentSlug={props.doc.slug}
							pageTitle={props.doc.title}
						/>
					</aside>
				</Show>

				<div class="main-pane">
					<main>
						<div class="content-panel">
							<div class="sl-container">
								<h1 id="_top">{props.doc.title}</h1>
								<Show when={props.doc.description}>
									{(desc) => <p class="lead">{desc()}</p>}
								</Show>
							</div>
						</div>

						<div class="content-panel">
							<div class="sl-container">
								<Show when={props.doc.isFallback}>
									<aside class="starlight-aside starlight-aside--caution" style={{ 'margin-bottom': '1.5rem' }}>
										<p class="starlight-aside__content">{ui().untranslated}</p>
									</aside>
								</Show>

								<div
									ref={(el) => (proseRef = el)}
									class="sl-markdown-content"
									lang={locales[props.doc.sourceLang].tag}
									innerHTML={props.doc.html}
								/>

								<footer class="docs-footer">
									<Show when={s().editLink && !props.doc.isFallback}>
										<div class="meta sl-flex">
											<SiteLink href={editHref()} external class="sl-flex print:hidden">
												<KitIcon name="pencil" size="1.2em" />
												{ui().editLink}
											</SiteLink>
										</div>
									</Show>
									<Show when={props.doc.prev || props.doc.next}>
										<div class="pagination-links print:hidden">
											<Show when={props.doc.prev}>
												{(prev) => (
													<SiteLink href={prev().href} rel="prev">
														<span>{ui().previous}</span>
														<span class="link-title">{prev().label}</span>
													</SiteLink>
												)}
											</Show>
											<Show when={props.doc.next}>
												{(next) => (
													<SiteLink href={next().href} rel="next">
														<span>{ui().next}</span>
														<span class="link-title">{next().label}</span>
													</SiteLink>
												)}
											</Show>
										</div>
									</Show>
								</footer>
							</div>
						</div>
					</main>
				</div>
			</div>
		</Page>
	);
}

export default DocsPage;
