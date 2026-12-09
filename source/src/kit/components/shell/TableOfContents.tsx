// Desktop sticky table of contents + mobile TOC popover built on
// @ui-sdk/solid/popover, with IntersectionObserver scroll-spy.
import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createSignal, For, Show } from 'solid-js';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover';
import type { Heading, SidebarEntry } from 'virtual:nsgo-website/content';
import { docsUI } from '../../docs-ui';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import DocPicker from './DocPicker';

export interface TableOfContentsProps {
	lang: Lang;
	headings: Heading[];
	sidebar?: SidebarEntry[];
	currentSlug?: string;
	pageTitle: string;
}

export function TableOfContents(props: TableOfContentsProps): JSX.Element {
	const ui = createMemo(() => docsUI[props.lang]);
	const [activeId, setActiveId] = createSignal('_top');
	const [mobileOpen, setMobileOpen] = createSignal(false);

	const items = createMemo(() => [
		{ depth: 2, slug: '_top', text: ui().overview },
		...props.headings,
	]);

	const activeLabel = createMemo(() => {
		const id = activeId();
		return items().find((i) => i.slug === id)?.text ?? ui().overview;
	});

	createEffect(
		() => items().map((i) => i.slug),
		(slugs) => {
			setActiveId('_top');
			const els = slugs
				.map((s) => document.getElementById(s))
				.filter((el): el is HTMLElement => el !== null);
			if (!els.length) return;
			const observer = new IntersectionObserver(
				(entries) => {
					const visible = entries.filter((e) => e.isIntersecting);
					if (visible.length > 0) setActiveId(visible[0].target.id);
				},
				{ rootMargin: '-80px 0px -70% 0px', threshold: 0 },
			);
			for (const el of els) observer.observe(el);
			return () => observer.disconnect();
		},
	);

	return (
		<>
			<div class="docs-bar">
				<Show when={props.sidebar}>
					<DocPicker
						lang={props.lang}
						sidebar={props.sidebar!}
						currentSlug={props.currentSlug ?? ''}
						fallbackTitle={props.pageTitle}
					/>
				</Show>
				<div class="mobile-starlight-toc-wrap" style={{ flex: '1', 'min-width': 0 }}>
					<div class="mobile-toc-host">
						<Popover open={mobileOpen()} onOpenChange={(next) => setMobileOpen(next)}>
							<div class="toc-trigger-row" style={{ display: 'flex', 'align-items': 'center', 'justify-content': 'space-between', gap: '0.5rem' }}>
								<span class="display-current" style={{ color: 'var(--muted)', 'font-size': '0.8125rem', overflow: 'hidden', 'text-overflow': 'ellipsis', 'white-space': 'nowrap' }}>
									{activeLabel()}
								</span>
								<PopoverTrigger class="toggle" style={{ 'margin-inline-start': 'auto', display: 'inline-flex', 'align-items': 'center', gap: '0.375rem', padding: '0.375rem 0.625rem', border: 0, 'border-radius': '0.625rem', 'background-color': 'var(--surface)', color: 'var(--text)', 'font-size': '0.8125rem', cursor: 'pointer' }}>
									<span>{ui().onThisPage}</span>
									<KitIcon name="down-caret" size="0.95rem" class="caret" />
								</PopoverTrigger>
							</div>
							<PopoverContent inline class="dropdown" style={{ position: 'absolute', top: 'calc(100% + 0.625rem)', right: '1.25rem', width: 'max-content', 'min-width': '11rem', 'max-width': 'min(16rem, calc(100vw - 2.5rem))', 'max-height': 'min(60vh, 24rem)', 'overflow-y': 'auto', padding: '0.25rem', border: '1px solid var(--border)', 'border-radius': '0.75rem', 'background-color': 'var(--bg)', 'box-shadow': '0 1px 2px rgb(0 0 0 / 0.06), 0 12px 32px -8px rgb(0 0 0 / 0.2)', 'z-index': 60 }}>
								<ul class="isMobile" style={{ 'list-style': 'none', padding: 0, margin: 0 }}>
									<For each={items()}>
										{(h) => (
											<li>
												<a
													href={`#${h.slug}`}
													aria-current={activeId() === h.slug ? 'true' : undefined}
													style={{
														display: 'block',
														padding: '0.4375rem 0.625rem',
														'padding-inline-start': `calc(0.625rem + ${Math.max(0, h.depth - 2)} * 0.75rem)`,
														'border-radius': '0.5rem',
														color: activeId() === h.slug ? 'var(--accent)' : 'var(--muted)',
														'font-size': '0.8125rem',
														'font-weight': activeId() === h.slug ? '550' : '400',
														'line-height': '1.35',
														'text-decoration': 'none',
													}}
													onClick={() => setMobileOpen(false)}
												>
													{h.text}
												</a>
											</li>
										)}
									</For>
								</ul>
							</PopoverContent>
						</Popover>
					</div>
				</div>
			</div>

			<div class="right-sidebar-panel">
				<div class="sl-container">
					<starlight-toc>
						<nav aria-labelledby="starlight__on-this-page">
							<h2 id="starlight__on-this-page">{ui().onThisPage}</h2>
							<ul>
								<For each={items()}>
									{(h) => (
										<li>
											<a
												href={`#${h.slug}`}
												aria-current={activeId() === h.slug ? 'true' : undefined}
												style={{ '--depth': String(Math.max(0, h.depth - 2)) }}
											>
												{h.text}
											</a>
										</li>
									)}
								</For>
							</ul>
						</nav>
					</starlight-toc>
				</div>
			</div>
		</>
	);
}

export default TableOfContents;
