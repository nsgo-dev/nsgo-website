// A link or icon button in the header that opens a menu of further links
// (community links or X accounts), built on @ui-sdk/solid/popover.
import type { JSX } from '@solidjs/web';
import { createSignal, For, Show } from 'solid-js';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover';
import { KitIcon, type KitIconName } from '../../icons';
import type { ResolvedLink } from '../../resolve';
import { SiteLink } from '../Link';
import LinkIcon from './LinkIcon';

export interface NavMenuProps {
	label: string;
	links: ResolvedLink[];
	icon?: KitIconName;
	class?: string;
}

export function NavMenu(props: NavMenuProps): JSX.Element {
	const [open, setOpen] = createSignal(false);

	return (
		<div class={props.class ? `nav-menu ${props.class}` : 'nav-menu'} data-icon={props.icon ? '' : undefined}>
			<Popover open={open()} onOpenChange={(next) => setOpen(next)}>
				<Show
					when={props.icon}
					fallback={
						<PopoverTrigger class="nav-trigger">
							{props.label}
							<KitIcon name="down-caret" size="1rem" class="caret" />
						</PopoverTrigger>
					}
				>
					{(iconName) => (
						<PopoverTrigger class="nav-trigger icon-trigger" aria-label={props.label} title={props.label}>
							<KitIcon name={iconName()} size="1rem" />
						</PopoverTrigger>
					)}
				</Show>
				<PopoverContent
					side="bottom"
					align={props.icon ? 'end' : 'start'}
					sideOffset={8}
					class="nav-list"
					data-icon={props.icon ? '' : undefined}
				>
					<For each={props.links}>
						{(link) => (
							<SiteLink href={link.href} external={link.external} onClick={() => setOpen(false)}>
								<LinkIcon link={link} />
								<span class="nav-text">
									<span>{link.label}</span>
									<Show when={link.note}>
										<span class="nav-note">{link.note}</span>
									</Show>
								</span>
								<Show when={link.external}>
									<KitIcon name="external" size="0.8rem" class="external" />
								</Show>
							</SiteLink>
						)}
					</For>
				</PopoverContent>
			</Popover>
		</div>
	);
}

export default NavMenu;
