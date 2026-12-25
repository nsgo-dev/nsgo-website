// The dock of the site's main products, floating at the foot of every page:
// first the applications icon, leading to the projects page with all of them,
// then the products' app icons, leading to their home pages in the page's
// language, or from the docs to their docs. A card above the icon under the
// pointer, or focused by the keyboard, introduces it. Where a window is too
// narrow for every icon, the stylesheet leaves out the last ones. The dock
// leaves while the reader scrolls down and is back on scrolling up, at either
// end of the page, or when the pointer or focus reaches it. Phones write the
// names under the icons, as nothing there hovers.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, onSettled, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { resolveDock, shortProductName, type DockEntry } from '../../resolve';
import { hasMultipleProducts, isCurrent, options, pathInProduct, releases, rootProduct, siteOrg, sites, starsIn, useSite } from '../../site';
import { SiteLink } from '../Link';
import { productAppIcon } from './product-icon';

export interface ProductDockProps {
	lang: Lang;
	pathname: string;
}

/** What the card says of an icon. */
interface DockCard {
	name: string;
	icon: () => JSX.Element;
	text?: string;
	version?: string;
	stars?: string;
}

/** An app icon for all the applications: a launcher's grid of small tiles. */
function ApplicationsIcon(): JSX.Element {
	const tiles = ['#ff6b5e', '#ffb02e', '#35c759', '#ff7ab6', '#8b6cff', '#1fc7b6', '#3b9cff', '#ff8f3c', '#5b6bff'];
	return (
		<svg class="dock-icon" aria-hidden="true" viewBox="0 0 48 48" width={52} height={52}>
			<rect class="dock-tile" width="48" height="48" />
			{tiles.map((color, i) => (
				<rect x={9 + (i % 3) * 11} y={9 + Math.floor(i / 3) * 11} width="8" height="8" rx="2.4" fill={color} />
			))}
		</svg>
	);
}

export function ProductDock(props: ProductDockProps): JSX.Element {
	const s = useSite(() => props.lang);
	const entries = createMemo(() => resolveDock(options, props.lang));
	const onProjectsPage = createMemo(() => {
		const href = s().paths.projects;
		return Boolean(href && isCurrent(href, props.pathname, props.lang));
	});
	const [away, setAway] = createSignal(false);
	// The card stays filled while it fades out, and glides between icons only
	// while it is open.
	const [card, setCard] = createSignal<DockCard>();
	const [cardOpen, setCardOpen] = createSignal(false);
	const [cardGlides, setCardGlides] = createSignal(false);
	const [cardAt, setCardAt] = createSignal(0);

	let list: HTMLDivElement | undefined;
	const introduce = (e: Event) => {
		const item = (e.target as Element).closest<HTMLElement>('.dock-item');
		if (!list || !item) return;
		const { left, width } = item.getBoundingClientRect();
		setCardGlides(cardOpen());
		setCardAt(left + width / 2);
		setCard(() => cards()[[...list!.querySelectorAll('.dock-item')].indexOf(item)]);
		setCardOpen(true);
	};
	const dismiss = () => setCardOpen(false);

	onSettled(() => {
		let lastY = window.scrollY;
		const onScroll = () => {
			const y = window.scrollY;
			const delta = y - lastY;
			const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 8;
			if (y <= 0 || atEnd) setAway(false);
			else if (Math.abs(delta) > 4) setAway(delta > 0);
			else return;
			lastY = y;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	const picture = (src: string) => <img class="dock-icon" src={src} alt="" width={52} height={52} />;

	const cardOf = (entry: DockEntry): DockCard => {
		if (entry.kind === 'link') {
			const p = entry.link;
			return { name: p.name, icon: () => picture(images[p.logo]), text: p.tagline, stars: p.repo && starsIn(p.repo, props.lang) };
		}
		const item = sites[entry.id][props.lang];
		return {
			name: item.name,
			icon: () => picture(productAppIcon(item)),
			text: item.description,
			version: releases[item.id]?.replace(/^v/, ''),
			stars: starsIn(item.repo, props.lang),
		};
	};
	/** The icons' cards, in the icons' order. */
	const cards = createMemo<DockCard[]>(() => [
		...(s().paths.projects
			? [{ name: s().t.nav.allProjects, icon: () => <ApplicationsIcon />, text: s().t.projects.description(siteOrg?.owner ?? s().name) }]
			: []),
		...entries().map(cardOf),
	]);

	const entryItem = (entry: DockEntry) => {
		const about = cardOf(entry);
		const current = () => !onProjectsPage() && entry.kind === 'product' && entry.id === s().id;
		const href = () => {
			if (entry.kind === 'link') return entry.link.href;
			return entry.id === s().id ? s().paths.home : pathInProduct(props.pathname, entry.id);
		};
		return (
			<SiteLink
				class="dock-item"
				href={href()}
				external={entry.kind === 'link' ? true : undefined}
				aria-label={about.name}
				aria-current={current() ? 'page' : undefined}
			>
				{about.icon()}
				<span class="dock-name">{shortProductName(about.name, sites[rootProduct][props.lang].name)}</span>
			</SiteLink>
		);
	};

	return (
		<Show when={hasMultipleProducts}>
			<nav class="product-dock" aria-label={s().t.nav.products} data-away={away() ? '' : undefined}>
				<div
					class="dock-card"
					aria-hidden="true"
					data-open={cardOpen() ? '' : undefined}
					data-glides={cardGlides() ? '' : undefined}
					style={{ '--dock-card-at': `${cardAt()}px` }}
				>
					<Show when={card()}>
						{(about) => (
							<>
								<div class="dock-card__head">
									{about().icon()}
									<span class="dock-card__name">{about().name}</span>
									<Show when={about().version}>{(version) => <span class="dock-card__meta">{version()}</span>}</Show>
									<Show when={about().stars}>
										{(stars) => (
											<span class="dock-card__meta">
												<KitIcon name="star" size="0.75rem" />
												{stars()}
											</span>
										)}
									</Show>
								</div>
								<Show when={about().text}>{(text) => <p class="dock-card__text">{text()}</p>}</Show>
							</>
						)}
					</Show>
				</div>
				<div
					class="dock-glass"
					onPointerOver={(e) => {
						if (e.pointerType === 'mouse') introduce(e);
					}}
					onPointerLeave={dismiss}
					onFocusIn={(e) => {
						if (e.target.matches(':focus-visible')) introduce(e);
					}}
					onFocusOut={dismiss}
					onClick={dismiss}
				>
					<div class="dock-list" ref={(el) => (list = el)}>
						<Show when={s().paths.projects}>
							{(href) => (
								<>
									<SiteLink
										class="dock-item"
										href={href()}
										aria-label={s().t.nav.allProjects}
										aria-current={onProjectsPage() ? 'page' : undefined}
									>
										<ApplicationsIcon />
										<span class="dock-name">{s().t.nav.projects}</span>
									</SiteLink>
									<span class="dock-sep" aria-hidden="true" />
								</>
							)}
						</Show>
						<For each={entries()}>{entryItem}</For>
					</div>
				</div>
			</nav>
		</Show>
	);
}

export default ProductDock;
