// Collapsible docs sidebar built on @ui-sdk/solid/collapsible.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/solid/collapsible';
import type { SidebarEntry } from 'virtual:nsgo-website/content';
import { KitIcon } from '../../icons';
import { SiteLink } from '../Link';

function SidebarList(props: {
	entries: SidebarEntry[];
	currentSlug: string;
	topLevel?: boolean;
	onNavigate?: () => void;
}): JSX.Element {
	return (
		<ul class={props.topLevel ? 'top-level' : undefined}>
			<For each={props.entries}>
				{(entry) => (
					<li>
						{entry.type === 'link' ? (
							<SiteLink
								href={entry.href}
								aria-current={entry.slug === props.currentSlug ? 'page' : undefined}
								onClick={() => props.onNavigate?.()}
							>
								{entry.label}
							</SiteLink>
						) : (
							<Collapsible defaultOpen={!entry.collapsed} class="sidebar-group">
								<CollapsibleTrigger class="sidebar-group-trigger">
									<span class="group-label">
										<span class="large">{entry.label}</span>
									</span>
									<KitIcon name="right-caret" size="0.875rem" class="caret" />
								</CollapsibleTrigger>
								<CollapsiblePanel class="sidebar-group-panel">
									<SidebarList
										entries={entry.entries}
										currentSlug={props.currentSlug}
										onNavigate={props.onNavigate}
									/>
								</CollapsiblePanel>
							</Collapsible>
						)}
					</li>
				)}
			</For>
		</ul>
	);
}

export function DocsSidebar(props: {
	entries: SidebarEntry[];
	currentSlug: string;
	onNavigate?: () => void;
}): JSX.Element {
	return (
		<SidebarList
			entries={props.entries}
			currentSlug={props.currentSlug}
			topLevel
			onNavigate={props.onNavigate}
		/>
	);
}

export default DocsSidebar;
