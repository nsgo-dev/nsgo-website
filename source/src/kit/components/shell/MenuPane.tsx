// The site's collapsed main navigation menu: a floating panel on medium
// screens and a compact sheet with theme/language/social controls on phones.
// Kept independent of the docs sidebar so main navigation and docs never mix.
import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createSignal, For, Show } from 'solid-js';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/solid/collapsible';
import { images } from 'virtual:nsgo-website/assets';
import nsgoLogo from '../../assets/nsgo.svg?url';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { langs, products, sites, starsIn, useSite } from '../../site';
import KIcon from '../KIcon';
import { SiteLink } from '../Link';
import ChoiceGroup from './ChoiceGroup';
import { colors, languageChoices, themeChoices } from './choices';
import { useShell, type ThemeChoice } from './ThemeLangContext';

export interface MenuPaneProps {
	lang: Lang;
	pathname: string;
	is404?: boolean;
}

export function MenuPane(props: MenuPaneProps): JSX.Element {
	const shell = useShell();
	const s = useSite(() => props.lang);
	const t = createMemo(() => s().t);
	const [langOpen, setLangOpen] = createSignal(false);

	const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);
	// Every page is below the first product's home, so a home page is never marked.
	const isHome = (href: string) => products.some((p) => norm(href) === norm(sites[p.id][props.lang].paths.home));
	const current = (href: string) => !href.includes('#') && !isHome(href) && norm(props.pathname).startsWith(norm(href));

	const primaryLinks = createMemo(() => s().nav.flatMap((n) => (n.links ? [] : [n])));
	const navGroups = createMemo(() => s().nav.flatMap((n) => (n.links ? [n] : [])));
	const langItems = createMemo(() => languageChoices(t()));
	const activeLangChoice = createMemo(() => langItems().find((i) => i.value === shell.languageChoice()) ?? langItems()[0]);

	const starLabel = createMemo(() => starsIn(s().repo, props.lang));

	// Collapse the inline language picker whenever the menu closes.
	createEffect(
		() => shell.menuOpen(),
		(open) => {
			if (!open) setLangOpen(false);
		},
	);

	const close = () => shell.setMenuOpen(false);

	return (
		<div
			id="site__menu"
			class="menu-pane"
			data-open={shell.menuOpen() ? '' : undefined}
		>
			<div class="menu-backdrop" aria-hidden="true" onClick={close} />
			<div class="container menu-anchor">
				<div class="menu-panel" role="dialog" aria-label={t().nav.menu}>
					<div class="menu-content">
						<nav class="menu-nav" aria-label={t().nav.label}>
							<Show when={primaryLinks().length > 0}>
								<div class="menu-primary">
									<For each={primaryLinks()}>
										{(link) => {
											const isSponsors = () => link.href === s().paths.sponsors;
											return (
												<SiteLink
													href={link.href}
													external={link.external}
													class={isSponsors() ? 'menu-link-sponsors' : undefined}
													aria-current={!link.external && current(link.href) ? 'page' : undefined}
													data-kubai-trigger={isSponsors() ? '' : undefined}
													onClick={close}
												>
													<Show when={isSponsors()}>
														<KIcon name="heart" size={15} color="#ec4899" />
													</Show>
													<span class="menu-link-label">{link.label}</span>
													<Show when={link.external}>
														<KitIcon name="external" size="0.75rem" class="external" />
													</Show>
												</SiteLink>
											);
										}}
									</For>
								</div>
							</Show>

							<For each={navGroups()}>
								{(group) => (
									<div class="menu-section">
										<p class="menu-group">{group.label}</p>
										<div class="menu-group-links">
											<For each={group.links ?? []}>
												{(link) => (
													<SiteLink
														href={link.href}
														external={link.external}
														aria-current={!link.external && current(link.href) ? 'page' : undefined}
														onClick={close}
													>
														<Show when={link.avatar || link.icon}>
															<span class={{ 'nav-icon': true, avatar: Boolean(link.avatar) }}>
																{link.avatar ? (
																	<img src={images[link.avatar]} alt="" width={28} height={28} />
																) : link.icon === 'nsgo' ? (
																	<img src={nsgoLogo} alt="" width={18} height={18} />
																) : link.icon ? (
																	<KitIcon name={link.icon} size="1.05rem" />
																) : null}
															</span>
														</Show>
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
										</div>
									</div>
								)}
							</For>
						</nav>

						<div class="menu-choices">
							<ChoiceGroup
								name="theme"
								label={t().theme.name}
								items={themeChoices(t())}
								value={shell.themeChoice()}
								onSelect={(val) => shell.setThemeChoice(val as ThemeChoice)}
							/>
							<Show when={langs.length > 1}>
								<Collapsible open={langOpen()} onOpenChange={setLangOpen} class="menu-lang-disclosure">
									<CollapsibleTrigger class="menu-lang-trigger" data-kubai-trigger="">
										<span class="menu-lang-heading">
											<KIcon name="languages" size={16} color={colors.languages} />
											<span>{t().language.name}</span>
										</span>
										<span class="menu-lang-current">
											{activeLangChoice().icon ? (
												<KIcon name={activeLangChoice().icon!} size={14} color={activeLangChoice().color} />
											) : (
												<span class="lang-tag" style={{ '--tag': activeLangChoice().color }}>
													{activeLangChoice().mark}
												</span>
											)}
											<span>{activeLangChoice().label}</span>
											<KitIcon name="down-caret" size="0.95rem" class="caret" />
										</span>
									</CollapsibleTrigger>
									<CollapsiblePanel class="menu-lang-panel">
										<ChoiceGroup
											name="language"
											label={t().language.name}
											items={langItems()}
											value={shell.languageChoice()}
											onSelect={(val) => {
												setLangOpen(false);
												shell.chooseLanguage(val, props.lang, props.pathname, Boolean(props.is404));
											}}
											hideLabel
										/>
									</CollapsiblePanel>
								</Collapsible>
							</Show>
						</div>

						<div class="menu-social">
							<SiteLink class="menu-social-pill" href={s().repo} external aria-label={t().nav.github} onClick={close}>
								<KitIcon name="github" size="0.95rem" />
								<span class={{ stars: Boolean(starLabel()) }}>{starLabel() ?? 'GitHub'}</span>
								<KitIcon name="external" size="0.7rem" class="external" />
							</SiteLink>
							<For each={s().accounts}>
								{(account) => (
									<SiteLink class="menu-social-pill" href={account.href} external onClick={close}>
										<Show when={account.avatar}>
											{(av) => <img class="menu-avatar" src={images[av()]} alt="" width={18} height={18} />}
										</Show>
										<span>{account.label}</span>
										<KitIcon name="external" size="0.7rem" class="external" />
									</SiteLink>
								)}
							</For>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default MenuPane;
