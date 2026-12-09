// A button of the hero or the end card.
import type { JSX } from '@solidjs/web';
import { createMemo, Show } from 'solid-js';
import type { Lang } from '../../config';
import { KitIcon } from '../../icons';
import type { ResolvedAction } from '../../resolve';
import { hrefIn, useSite } from '../../site';
import { SiteLink } from '../Link';

export interface ActionButtonProps {
	lang: Lang;
	action: ResolvedAction;
	index: number;
}

export function ActionButton(props: ActionButtonProps): JSX.Element {
	const variant = () => props.action.variant ?? (props.index === 0 ? 'primary' : 'secondary');
	const s = useSite(() => props.lang);
	const target = createMemo(() => hrefIn(props.action.href, props.lang, s().id));

	return (
		<SiteLink class={`button ${variant()}`} href={target().href} external={target().external}>
			<Show when={props.action.icon}>{(icon) => <KitIcon name={icon()} size="1.05rem" />}</Show>
			{props.action.label}
			{target().external ? (
				variant() === 'secondary' ? (
					<KitIcon name="external" size="0.85rem" class="external" />
				) : (
					<KitIcon name="external" size="0.9rem" />
				)
			) : (
				variant() === 'primary' && <KitIcon name="right-arrow" size="1rem" />
			)}
		</SiteLink>
	);
}

export default ActionButton;
