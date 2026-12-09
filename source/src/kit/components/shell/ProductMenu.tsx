// The header's menu of the site's products, opened from the current
// product's name beside its logo: each product's logo, name and tagline,
// leading to its home page in the page's language, then the products with
// sites of their own, opened in a new tab.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover';
import { images } from 'virtual:nsgo-website/assets';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { localize } from '../../resolve';
import { first, productLinks, products, sites } from '../../site';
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
	const links = createMemo(() => productLinks.map((p) => localize(p, props.lang, first)));
	const close = () => {
		setOpen(false);
		props.onNavigate?.();
	};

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
								onClick={close}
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
					<For each={links()}>
						{(p) => (
							<SiteLink href={p.href} external onClick={close}>
								<img class="product-logo" src={images[p.logo]} alt="" width={32} height={32} />
								<span class="nav-text">
									<span class="product-name">{p.name}</span>
									<Show when={p.tagline}>{(tagline) => <span class="nav-note">{tagline()}</span>}</Show>
								</span>
								<KitIcon name="external" size="0.8rem" class="external" />
							</SiteLink>
						)}
					</For>
				</PopoverContent>
			</Popover>
		</div>
	);
}

export default ProductMenu;
