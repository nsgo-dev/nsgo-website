// A soft icon button in the header that opens a radio menu of choices
// (theme or language), built on @ui-sdk/solid/menu.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@ui-sdk/solid/menu';
import { KitIcon } from '../../icons';
import KIcon from '../KIcon';
import type { Choice } from './choices';

export interface HeaderMenuProps {
	name: string;
	label: string;
	items: Choice[];
	value: string;
	onSelect: (value: string) => void;
	icon: JSX.Element;
	class?: string;
}

export function HeaderMenu(props: HeaderMenuProps): JSX.Element {
	const [open, setOpen] = createSignal(false);

	return (
		<div class={props.class ? `header-menu ${props.class}` : 'header-menu'} data-name={props.name} data-selected={props.value}>
			<Menu open={open()} onOpenChange={(next) => setOpen(next)}>
				<MenuTrigger class="menu-trigger" aria-label={props.label} title={props.label} data-kubai-trigger="">
					{props.icon}
				</MenuTrigger>
				<MenuContent side="bottom" align="end" sideOffset={6} class="menu-list" aria-label={props.label}>
					<MenuRadioGroup
						value={props.value}
						onValueChange={(v) => {
							props.onSelect(v);
							setOpen(false);
						}}
					>
						<For each={props.items}>
							{(item) => (
								<MenuRadioItem value={item.value} label={item.label} class="menu-list-item" data-kubai-trigger="">
									{item.icon ? (
										<KIcon name={item.icon} size={16} color={item.color} />
									) : (
										<span class="lang-tag" style={{ '--tag': item.color }}>
											{item.mark}
										</span>
									)}
									<span class="menu-item-label">{item.label}</span>
									<KitIcon name="approve-check" size="0.95rem" class="check" />
								</MenuRadioItem>
							)}
						</For>
					</MenuRadioGroup>
				</MenuContent>
			</Menu>
		</div>
	);
}

export default HeaderMenu;
