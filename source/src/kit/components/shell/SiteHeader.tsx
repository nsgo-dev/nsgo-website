// The header every page shares, home and docs alike.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { hasMultipleProducts, isCurrent, langs, starsIn, useSite } from '../../site';
import KIcon from '../KIcon';
import { SiteLink } from '../Link';
import { colors, languageChoices, themeChoices } from './choices';
import HeaderMenu from './HeaderMenu';
import { placeLink, TelegramPlane } from './LinkIcon';
import NavMenu from './NavMenu';
import { productAppIcon } from './product-icon';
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

	const current = (href: string) => isCurrent(href, props.pathname, props.lang);

	const starLabel = createMemo(() => starsIn(s().repo, props.lang));
	const appIcon = createMemo(() => productAppIcon(s()));
	const telegram = createMemo(() => placeLink(s().community, 'telegram'));

	return (
		<header class="site-header" data-scrolled={shell.scrolled() ? '' : undefined}>
			<div class="container header-row">
				{/* On desktop with multiple products, ProductBar shows primary products above and the brand leads home; on narrower screens ProductMenu switches between them. */}
				<Show
					when={hasMultipleProducts}
					fallback={
						<SiteLink class="brand" href={s().paths.home} onClick={() => shell.setMenuOpen(false)}>
							<img class="logo" src={appIcon()} alt="" width={28} height={28} />
							<span>{s().name}</span>
						</SiteLink>
					}
				>
					<SiteLink class="brand brand-desktop" href={s().paths.home} onClick={() => shell.setMenuOpen(false)}>
						<img class="logo" src={appIcon()} alt="" width={28} height={28} />
						<span>{s().name}</span>
					</SiteLink>
					<ProductMenu
						lang={props.lang}
						pathname={props.pathname}
						current={s().id}
						name={s().name}
						logo={appIcon()}
						label={t().nav.products}
						allProjectsLabel={t().nav.allProjects}
						projectsHref={s().paths.projects}
						onNavigate={() => shell.setMenuOpen(false)}
					/>
				</Show>
				<nav class="nav" aria-label={t().nav.label}>
					<For each={s().nav}>
						{(item) =>
							item.links ? (
								<NavMenu label={item.label} links={item.links} />
							) : item.href === s().paths.sponsors ? (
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
					<Show when={s().paths.sponsors}>
						{(href) => (
							<SiteLink
								class="icon-button sponsor-button"
								href={href()}
								aria-current={current(href()) ? 'page' : undefined}
								data-kubai-trigger=""
							>
								<KIcon name="heart" size={15} color="#ec4899" />
								<span class="sponsor-label">{t().nav.sponsors}</span>
							</SiteLink>
						)}
					</Show>
					<SiteSearch lang={props.lang} />
					<Show when={langs.length > 1}>
						<HeaderMenu
							name="language"
							label={t().language.name}
							items={languages()}
							value={shell.shownLanguage(props.lang)}
							onSelect={(val) => shell.chooseLanguage(val, props.lang, props.pathname, Boolean(props.is404))}
							class="hide-sm"
							icon={<KIcon name="languages" size={17} color={colors.languages} />}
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
									<KIcon name="sun" size={17} color={colors.sun} />
								</span>
								<span class="when-dark">
									<KIcon name="moon" size={17} color={colors.moon} />
								</span>
								<span class="when-auto">
									<KIcon name="monitor" size={17} color={colors.monitor} />
								</span>
							</span>
						}
					/>
					<Show when={telegram()}>
						{(link) => (
							<SiteLink
								class="icon-button place-button hide-sm"
								href={link().href}
								external
								aria-label={link().label}
								title={link().note ? `${link().label} · ${link().note}` : link().label}
							>
								<TelegramPlane size="1.0625rem" />
							</SiteLink>
						)}
					</Show>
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
