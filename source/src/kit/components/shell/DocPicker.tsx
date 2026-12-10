// On phones, where the docs' sidebar has no room, the current page's title at
// the left of the bar above the content opens a popover of the docs' pages,
// built on @ui-sdk/solid/popover.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For } from 'solid-js';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover';
import type { SidebarEntry } from 'virtual:nsgo-website/content';
import { docsUI } from '../../docs-ui';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { SiteLink } from '../Link';

interface Row {
	label: string;
	depth: number;
	href?: string;
	current?: boolean;
}

export function DocPicker(props: {
	lang: Lang;
	sidebar: SidebarEntry[];
	currentSlug: string;
	fallbackTitle: string;
}): JSX.Element {
	const [open, setOpen] = createSignal(false);

	const rows = createMemo(() => {
		const out: Row[] = [];
		const walk = (entries: SidebarEntry[], depth: number) => {
			for (const e of entries) {
				if (e.type === 'link') {
					out.push({ label: e.label, href: e.href, current: e.slug === props.currentSlug, depth });
				} else {
					out.push({ label: e.label, depth });
					walk(e.entries, depth + 1);
				}
			}
		};
		walk(props.sidebar, 0);
		return out;
	});

	const title = () => rows().find((r) => r.current)?.label ?? props.fallbackTitle;

	return (
		<div class="doc-picker">
			<Popover open={open()} onOpenChange={(next) => setOpen(next)}>
				<PopoverTrigger class="doc-picker-trigger">
					<span class="doc-title">{title()}</span>
					<KitIcon name="down-caret" size="1rem" class="caret" />
				</PopoverTrigger>
				<PopoverContent side="bottom" align="start" sideOffset={10} class="doc-list">
					<nav aria-label={docsUI[props.lang].sidebar} style={{ display: 'grid' }}>
						<For each={rows()}>
							{(r) =>
								r.href ? (
									<SiteLink
										href={r.href}
										aria-current={r.current ? 'page' : undefined}
										style={{ '--depth': String(Math.max(0, r.depth - 1)) }}
										onClick={() => setOpen(false)}
									>
										{r.label}
									</SiteLink>
								) : (
									<p class="doc-group">{r.label}</p>
								)
							}
						</For>
					</nav>
				</PopoverContent>
			</Popover>
		</div>
	);
}

export default DocPicker;
