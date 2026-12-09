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
				<div class="mobile-toc-host">
					<Popover open={mobileOpen()} onOpenChange={(next) => setMobileOpen(next)}>
						<div class="toc-trigger-row">
							<span class="display-current">{activeLabel()}</span>
							<PopoverTrigger class="toggle">
								<span>{ui().onThisPage}</span>
								<KitIcon name="down-caret" size="0.95rem" class="caret" />
							</PopoverTrigger>
						</div>
						<PopoverContent inline class="dropdown">
							<ul class="isMobile">
								<For each={items()}>
									{(h) => (
										<li>
											<a
												href={`#${h.slug}`}
												aria-current={activeId() === h.slug ? 'true' : undefined}
												style={{ '--depth': String(Math.max(0, h.depth - 2)) }}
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
