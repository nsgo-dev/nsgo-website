// The header every page shares, home and docs alike.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import { KitIcon } from '../../icons';
import { locales, type Lang } from '../../locales';
import { langs, products, stars, useSite } from '../../site';
import KIcon from '../KIcon';
import { SiteLink } from '../Link';
import { colors, languageChoices, themeChoices } from './choices';
import HeaderMenu from './HeaderMenu';
import NavMenu from './NavMenu';
import ProductMenu from './ProductMenu';
import SiteSearch from './SiteSearch';
import { useShell, type ThemeChoice } from './ThemeLangContext';

export interface SiteHeaderProps {
	lang: Lang;
	pathname: string;
	is404?: boolean;
}

export function SiteHeader(props: SiteHeaderProps): JSX.Element {
	const shell = useShell();
	const s = useSite(() => props.lang);
	const t = createMemo(() => s().t);
	const languages = createMemo(() => languageChoices(t()));
	const themes = createMemo(() => themeChoices(t()));

	const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
	const current = (href: string) =>
		!href.includes('#') && norm(href) !== norm(s().paths.home) && norm(props.pathname).startsWith(norm(href));

	const starLabel = createMemo(() =>
		stars[s().id] === undefined ? undefined : new Intl.NumberFormat(locales[props.lang].tag, { notation: 'compact' }).format(stars[s().id]!),
	);

	return (
		<header class="site-header" data-scrolled={shell.scrolled() ? '' : undefined}>
			<div class="container header-row">
				{/* The logo leads home; with several products, the name opens the menu of products. */}
				<div class="brand-group">
					<SiteLink
						class="brand"
						href={s().paths.home}
						aria-label={products.length > 1 ? s().name : undefined}
						onClick={() => shell.setMenuOpen(false)}
					>
						<img class="logo" src={images[s().logo]} alt="" width={28} height={28} />
						<Show when={products.length < 2}>
							<span>{s().name}</span>
						</Show>
					</SiteLink>
					<Show when={products.length > 1}>
						<ProductMenu
							lang={props.lang}
							current={s().id}
							name={s().name}
							label={t().nav.products}
							onNavigate={() => shell.setMenuOpen(false)}
						/>
					</Show>
				</div>
				<nav class="nav" aria-label={t().nav.label}>
					<For each={s().nav}>
						{(item) =>
							item.links ? (
								<NavMenu label={item.label} links={item.links} />
							) : s().sponsors && item.href === s().paths.sponsors ? (
								<SiteLink
									class="nav-sponsors"
									href={item.href}
									aria-current={current(item.href) ? 'page' : undefined}
									data-kubai-trigger=""
								>
									<KIcon name="heart" size={15} color="#ec4899" />
									{item.label}
								</SiteLink>
							) : item.external ? (
								<SiteLink href={item.href} external>
									{item.label}
									<KitIcon name="external" size="0.75rem" class="external" />
								</SiteLink>
							) : (
								<SiteLink href={item.href} aria-current={current(item.href) ? 'page' : undefined}>
									{item.label}
								</SiteLink>
							)
						}
					</For>
				</nav>
				<div class="actions">
					<Show when={s().sponsors}>
						<SiteLink
							class="icon-button sponsor-button"
							href={s().paths.sponsors}
							aria-current={current(s().paths.sponsors) ? 'page' : undefined}
							data-kubai-trigger=""
						>
							<KIcon name="heart" size={15} color="#ec4899" />
							{t().nav.sponsors}
						</SiteLink>
					</Show>
					<SiteSearch lang={props.lang} />
					<Show when={langs.length > 1}>
						<HeaderMenu
							name="language"
							label={t().language.name}
							items={languages()}
							value={shell.languageChoice()}
							onSelect={(val) => shell.chooseLanguage(val, props.lang, props.pathname, Boolean(props.is404))}
							class="hide-sm"
							icon={<KIcon name="languages" size={18} color={colors.languages} />}
						/>
					</Show>
					<HeaderMenu
						name="theme"
						label={t().theme.name}
						items={themes()}
						value={shell.themeChoice()}
						onSelect={(val) => shell.setThemeChoice(val as ThemeChoice)}
						class="hide-sm"
						icon={
							<span class="theme-icon">
								<span class="when-light">
									<KIcon name="sun" size={18} color={colors.sun} />
								</span>
								<span class="when-dark">
									<KIcon name="moon" size={18} color={colors.moon} />
								</span>
								<span class="when-auto">
									<KIcon name="monitor" size={18} color={colors.monitor} />
								</span>
							</span>
						}
					/>
					<Show when={s().accounts.length > 0}>
						<NavMenu label="X" links={s().accounts} icon="x.com" class="x-menu hide-sm" />
					</Show>
					<SiteLink class="icon-button github hide-sm" href={s().repo} external aria-label={t().nav.github}>
						<KitIcon name="github" size="1.05rem" />
						<span class={{ stars: Boolean(starLabel()) }}>{starLabel() ?? 'GitHub'}</span>
					</SiteLink>
					<button
						class="icon-button menu-button"
						type="button"
						aria-label={t().nav.menu}
						aria-controls="site__menu"
						aria-expanded={shell.menuOpen() ? 'true' : 'false'}
						onClick={() => shell.setMenuOpen(!shell.menuOpen())}
					>
						<KitIcon name="bars" size="1.15rem" class="open" />
						<KitIcon name="close" size="1.15rem" class="close" />
					</button>
				</div>
			</div>
		</header>
	);
}

export default SiteHeader;
