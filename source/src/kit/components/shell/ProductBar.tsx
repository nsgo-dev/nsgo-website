// The desktop top bar showing the site's primary products side by side, plus
// the community's Awesome list and a link to the dedicated /projects/
// directory page. Scrolls away with the page
// while the main header sticks; below 50rem it hides and ProductMenu takes over.
import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { resolveProductMenu, shortProductName, type ProductMenuEntry, type Resolved } from '../../resolve';
import { hasMultipleProducts, isCurrent, options, pathInProduct, rootProduct, sites, useSite } from '../../site';
import { SiteLink } from '../Link';
import LinkIcon, { placeLink } from './LinkIcon';
import { productAppIcon } from './product-icon';

export interface ProductBarProps {
	lang: Lang;
	pathname: string;
}

export function ProductBar(props: ProductBarProps): JSX.Element {
	const s = useSite(() => props.lang);
	const rootName = createMemo(() => sites[rootProduct][props.lang].name);
	const menu = createMemo(() => resolveProductMenu(options, props.lang));
	const awesome = createMemo(() => placeLink(s().community, 'awesome-nsgo'));
	const onProjectsPage = createMemo(() => {
		const href = s().paths.projects;
		return Boolean(href && isCurrent(href, props.pathname, props.lang));
	});

	// In a narrower window the list scrolls sideways, so it opens at the product
	// being read. The next frame has aria-current on the new product's item.
	let list: HTMLDivElement | undefined;
	createEffect(
		() => s().id,
		() => {
			const frame = requestAnimationFrame(() => {
				const item = list?.querySelector<HTMLElement>('[aria-current]');
				if (!list || !item) return;
				const shown = list.getBoundingClientRect();
				const at = item.getBoundingClientRect();
				list.scrollLeft += Math.max(0, at.right - shown.right) + Math.min(0, at.left - shown.left);
			});
			return () => cancelAnimationFrame(frame);
		},
	);

	const productItem = (item: Resolved) => {
		const active = () => !onProjectsPage() && item.id === s().id;
		return (
			<SiteLink
				class="product-bar-item"
				href={item.id === s().id ? item.paths.home : pathInProduct(props.pathname, item.id)}
				aria-current={active() ? 'page' : undefined}
				title={item.tagline ? `${item.name} — ${item.tagline}` : item.name}
			>
				<img class="product-bar-logo" src={productAppIcon(item)} alt="" width={16} height={16} />
				<span>{shortProductName(item.name, rootName())}</span>
			</SiteLink>
		);
	};

	const entryItem = (entry: ProductMenuEntry) => {
		if (entry.kind === 'product') return productItem(sites[entry.id][props.lang]);
		const p = entry.link;
		return (
			<SiteLink class="product-bar-item" href={p.href} external title={p.tagline ? `${p.name} — ${p.tagline}` : p.name}>
				<img class="product-bar-logo" src={images[p.logo]} alt="" width={16} height={16} />
				<span>{shortProductName(p.name, rootName())}</span>
				<KitIcon name="external" size="0.6875rem" class="external" />
			</SiteLink>
		);
	};

	return (
		<Show when={hasMultipleProducts}>
			<nav class="product-bar" aria-label={s().t.nav.products}>
				<div class="container product-bar-row">
					<div class="product-bar-list" ref={(el) => (list = el)}>
						<For each={menu().groups}>
							{(group, idx) => (
								<>
									<Show when={idx() > 0}>
										<span class="product-bar-sep" aria-hidden="true" />
									</Show>
									<Show when={menu().showGroupHeaders && group.label}>
										{(label) => <span class="product-bar-group">{label()}</span>}
									</Show>
									<For each={group.items}>{entryItem}</For>
								</>
							)}
						</For>
					</div>
					<div class="product-bar-end">
						<Show when={awesome()}>
							{(link) => (
								<SiteLink
									class="product-bar-item product-bar-place"
									href={link().href}
									external
									title={link().note ? `${link().label} — ${link().note}` : link().label}
								>
									<LinkIcon link={link()} />
									<span>{link().label}</span>
									<KitIcon name="external" size="0.6875rem" class="external" />
								</SiteLink>
							)}
						</Show>
						<Show when={s().paths.projects}>
							{(href) => (
								<SiteLink
									class="product-bar-all"
									href={href()}
									aria-current={onProjectsPage() ? 'page' : undefined}
								>
									<span>{s().t.nav.allProjects}</span>
								</SiteLink>
							)}
						</Show>
					</div>
				</div>
			</nav>
		</Show>
	);
}

export default ProductBar;
