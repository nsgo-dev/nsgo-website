// The header's menu of the site's products, opened from the current
// product's logo and name: each product's app icon, name, stars and
// tagline, leading to its home page in the page's language, or from the docs to
// its docs. Entries are grouped by productGroups (group headers appear only
// when more than one group is non-empty) and switch to two columns once there
// are more than five items.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover';
import { images } from 'virtual:nsgo-website/assets';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { resolveProductMenu, type ProductMenuEntry, type Resolved } from '../../resolve';
import { options, pathInProduct, products, sites, starsIn, url } from '../../site';
import { SiteLink } from '../Link';

export interface ProductMenuProps {
	lang: Lang;
	pathname: string;
	/** The current product's id. */
	current: string;
	/** The current product's name, which opens the menu. */
	name: string;
	/** The address of the current product's logo, beside its name. */
	logo: string;
	label: string;
	onNavigate?: () => void;
}

/** The product's app icon, or its logo when it has none. */
function appIcon(s: Resolved): string {
	const icon = products.find((p) => p.id === s.id)?.appleTouchIcon;
	return icon ? url(`${s.prefix}${icon.replace(/^\//, '')}`) : images[s.logo];
}

export function ProductMenu(props: ProductMenuProps): JSX.Element {
	const [open, setOpen] = createSignal(false);
	const menu = createMemo(() => resolveProductMenu(options, props.lang));
	const close = () => {
		setOpen(false);
		props.onNavigate?.();
	};

	const heading = (name: string, repo?: string) => (
		<span class="product-heading">
			<span class="product-name">{name}</span>
			<Show when={repo && starsIn(repo, props.lang)}>
				{(count) => (
					<span class="product-stars">
						<KitIcon name="star" size="0.75rem" />
						{count()}
					</span>
				)}
			</Show>
		</span>
	);
	const productItem = (s: Resolved) => (
		<SiteLink
			href={s.id === props.current ? s.paths.home : pathInProduct(props.pathname, s.id)}
			aria-current={s.id === props.current ? 'page' : undefined}
			onClick={close}
		>
			<img class="product-logo" src={appIcon(s)} alt="" width={32} height={32} />
			<span class="nav-text">
				{heading(s.name, s.repo)}
				<Show when={s.tagline}>{(tagline) => <span class="nav-note">{tagline()}</span>}</Show>
			</span>
			<Show when={s.id === props.current}>
				<KitIcon name="approve-check" size="1rem" class="product-check" />
			</Show>
		</SiteLink>
	);
	const entryItem = (entry: ProductMenuEntry) => {
		if (entry.kind === 'product') return productItem(sites[entry.id][props.lang]);
		const p = entry.link;
		return (
			<SiteLink href={p.href} external onClick={close}>
				<img class="product-logo" src={images[p.logo]} alt="" width={32} height={32} />
				<span class="nav-text">
					{heading(p.name, p.repo)}
					<Show when={p.tagline}>{(tagline) => <span class="nav-note">{tagline()}</span>}</Show>
				</span>
				<KitIcon name="external" size="0.8rem" class="external" />
			</SiteLink>
		);
	};

	return (
		<div class="nav-menu product-menu">
			<Popover open={open()} onOpenChange={(next) => setOpen(next)}>
				<PopoverTrigger class="product-trigger" title={props.label}>
					<img class="logo" src={props.logo} alt="" width={28} height={28} />
					<span>{props.name}</span>
					<KitIcon name="down-caret" size="1rem" class="caret" />
				</PopoverTrigger>
				<PopoverContent
					side="bottom"
					align="start"
					sideOffset={8}
					class="nav-list product-list"
					data-columns={menu().columns === 2 ? '2' : undefined}
				>
					<For each={menu().groups}>
						{(group) => (
							<div
								class="product-group"
								role={menu().showGroupHeaders && group.label ? 'group' : undefined}
								aria-label={menu().showGroupHeaders ? group.label : undefined}
							>
								<Show when={menu().showGroupHeaders && group.label}>
									{(label) => <p class="product-group-label">{label()}</p>}
								</Show>
								<div class="product-group-items">
									<For each={group.items}>{entryItem}</For>
								</div>
							</div>
						)}
					</For>
				</PopoverContent>
			</Popover>
		</div>
	);
}

export default ProductMenu;
