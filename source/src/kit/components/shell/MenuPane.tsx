// The menu pane: on phones, a full-height sheet with the site's links and
// language/theme choices; on wide screens in docs, docked beside the content.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import type { SidebarEntry } from 'virtual:nsgo-website/content';
import { docsUI } from '../../docs-ui';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import type { ResolvedLink } from '../../resolve';
import { langs, site } from '../../site';
import { SiteLink } from '../Link';
import ChoiceGroup from './ChoiceGroup';
import { languageChoices, themeChoices } from './choices';
import DocsSidebar from './DocsSidebar';
import { useShell, type ThemeChoice } from './ThemeLangContext';

export interface MenuPaneProps {
	lang: Lang;
	pathname: string;
	docked: boolean;
	is404?: boolean;
	sidebar?: SidebarEntry[];
	currentSlug?: string;
}

export function MenuPane(props: MenuPaneProps): JSX.Element {
	const shell = useShell();
	const s = createMemo(() => site[props.lang]);
	const t = createMemo(() => s().t);

	const links = createMemo<ResolvedLink[]>(() => [
		...s().nav.flatMap((n) => (n.links ? [] : [n])),
		{ label: 'GitHub', href: s().repo, external: true },
	]);
	const groups = createMemo(() => [
		...(s().accounts.length ? [{ label: 'X', links: s().accounts }] : []),
		...s().nav.flatMap((n) => (n.links ? [n] : [])),
	]);

	const close = () => shell.setMenuOpen(false);

	return (
		<div
			id="starlight__sidebar"
			class="menu-pane"
			data-docked={props.docked ? '' : undefined}
			data-open={shell.menuOpen() ? '' : undefined}
		>
			<div class="menu-content">
				<nav class="menu-links" aria-label={t().nav.label}>
					<For each={links()}>
						{(link) => (
							<SiteLink href={link.href} external={link.external} onClick={close}>
								{link.label}
								<Show when={link.external}>
									<KitIcon name="external" size="0.8rem" class="external" />
								</Show>
							</SiteLink>
						)}
					</For>
					<For each={groups()}>
						{(group) => (
							<>
								<p class="menu-group">{group.label}</p>
								<For each={group.links}>
									{(link) => (
										<SiteLink href={link.href} external={link.external} onClick={close}>
											<Show when={link.avatar}>
												{(av) => <img class="menu-avatar" src={images[av()]} alt="" width={20} height={20} />}
											</Show>
											{link.label}
											<Show when={link.note && group.label === 'X'}>
												<span class="menu-note">{link.note}</span>
											</Show>
											<Show when={link.external}>
												<KitIcon name="external" size="0.8rem" class="external" />
											</Show>
										</SiteLink>
									)}
								</For>
							</>
						)}
					</For>
				</nav>

				<div class="menu-choices">
					<Show when={langs.length > 1}>
						<ChoiceGroup
							name="language"
							label={t().language.name}
							items={languageChoices(props.lang)}
							value={shell.languageChoice()}
							onSelect={(val) => shell.chooseLanguage(val, props.lang, props.pathname, Boolean(props.is404))}
						/>
					</Show>
					<ChoiceGroup
						name="theme"
						label={t().theme.name}
						items={themeChoices(props.lang)}
						value={shell.themeChoice()}
						onSelect={(val) => shell.setThemeChoice(val as ThemeChoice)}
					/>
				</div>

				<Show when={props.docked && props.sidebar}>
					<nav class="sidebar-content" aria-label={docsUI[props.lang].sidebar}>
						<DocsSidebar
							entries={props.sidebar!}
							currentSlug={props.currentSlug ?? ''}
							onNavigate={close}
						/>
					</nav>
				</Show>
			</div>
		</div>
	);
}

export default MenuPane;
