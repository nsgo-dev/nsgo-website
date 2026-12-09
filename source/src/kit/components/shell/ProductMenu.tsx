// The header's menu of the site's products, opened from the current
// product's name beside its logo: each product's logo, name and tagline,
// leading to its home page in the page's language.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover';
import { images } from 'virtual:nsgo-website/assets';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { products, sites } from '../../site';
import { SiteLink } from '../Link';

export interface ProductMenuProps {
	lang: Lang;
	/** The current product's id. */
	current: string;
	/** The current product's name, which opens the menu. */
	name: string;
	label: string;
	onNavigate?: () => void;
}

export function ProductMenu(props: ProductMenuProps): JSX.Element {
	const [open, setOpen] = createSignal(false);
	const items = createMemo(() => products.map((p) => sites[p.id][props.lang]));

	return (
		<div class="nav-menu product-menu">
			<Popover open={open()} onOpenChange={(next) => setOpen(next)}>
				<PopoverTrigger class="product-trigger" title={props.label}>
					<span>{props.name}</span>
					<KitIcon name="down-caret" size="1rem" class="caret" />
				</PopoverTrigger>
				<PopoverContent inline class="nav-list product-list">
					<p class="product-list-label">{props.label}</p>
					<For each={items()}>
						{(s) => (
							<SiteLink
								href={s.paths.home}
								aria-current={s.id === props.current ? 'page' : undefined}
								onClick={() => {
									setOpen(false);
									props.onNavigate?.();
								}}
							>
								<img class="product-logo" src={images[s.logo]} alt="" width={32} height={32} />
								<span class="nav-text">
									<span class="product-name">{s.name}</span>
									<Show when={s.tagline}>{(tagline) => <span class="nav-note">{tagline()}</span>}</Show>
								</span>
								<Show when={s.id === props.current}>
									<KitIcon name="approve-check" size="1rem" class="product-check" />
								</Show>
							</SiteLink>
						)}
					</For>
				</PopoverContent>
			</Popover>
		</div>
	);
}

export default ProductMenu;
