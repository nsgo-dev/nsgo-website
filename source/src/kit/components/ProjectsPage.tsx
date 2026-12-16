// The site's dedicated Projects directory (/projects/): one unified, searchable
// grid of every configured product, linked site and public repository under the
// site's GitHub organization, filtered by the products' groups, including the
// groups kept out of the header's menu, or the other repositories. Each card
// leads to its project's home page, or to its repository when it has none.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import type { Lang } from '../config';
import { KitIcon } from '../icons';
import { locales } from '../locales';
import { languageColor } from '../language-colors';
import { resolveProductMenu, type ResolvedTheme } from '../resolve';
import { base, options, orgRepos, siteOrg, sites, siteUrl, starsIn, useSite } from '../site';
import { SiteLink } from './Link';
import Page from './Page';
import { paletteVars } from './palette';
import { productAppIcon } from './shell/product-icon';

/** The filter of the repositories that are not products. */
const OTHERS = ':others';

interface UnifiedProject {
	key: string;
	/** A product group's id, or OTHERS. */
	kind: string;
	name: string;
	/** The repository's owner on GitHub, written above the name. */
	owner?: string;
	icon?: string;
	description?: string;
	starsLabel?: string;
	language?: string;
	/** Where the card leads: the project's home page, or else its repository. */
	href: string;
	external: boolean;
	/** The address the card leads to, as its corner shows it, or undefined for its repository. */
	place?: string;
	/** A product's palette, for a product of the site. */
	palette?: ResolvedTheme;
	searchText: string;
}

/** A repository's owner on GitHub. */
const ownerOf = (repo?: string) => repo?.match(/github\.com\/([^/]+)/i)?.[1];

/** An address without its scheme and trailing slash. */
const placeOf = (href: string) => href.replace(/^https?:\/\//i, '').replace(/\/+$/, '');

/** A repository's initial, after a prefix it shares with its owner's name, as nsgo-x under nsgo-dev. */
function initialOf(name: string, owner?: string): string {
	const prefix = owner?.split(/[-_.]/)[0]?.toLowerCase();
	const rest = prefix && name.toLowerCase().startsWith(`${prefix}-`) ? name.slice(prefix.length + 1) : name;
	return (rest.match(/[\p{L}\p{N}]/u)?.[0] ?? name[0] ?? '?').toUpperCase();
}

/** A hue of its own for a repository's initial, from its name, as GitHub's identicons have. */
function hueOf(name: string): number {
	let hash = 0;
	for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)!) >>> 0;
	return hash % 360;
}

export function ProjectsPage(props: { lang: Lang }): JSX.Element {
	const s = useSite(() => props.lang);
	const t = createMemo(() => s().t.projects);
	const menu = createMemo(() => resolveProductMenu(options, props.lang, { all: true }));
	const owner = () => siteOrg?.owner ?? s().name;
	const siteHost = placeOf(siteUrl);

	const [query, setQuery] = createSignal('');
	const [kind, setKind] = createSignal('');

	const formatNumber = (n: number) => new Intl.NumberFormat(locales[props.lang].tag, { notation: 'compact' }).format(n);

	const allProjects = createMemo<UnifiedProject[]>(() => {
		const configured: UnifiedProject[] = menu().groups.flatMap((group) =>
			group.items.map((entry): UnifiedProject => {
				if (entry.kind === 'product') {
					const item = sites[entry.id][props.lang];
					return {
						key: `product:${item.id}`,
						kind: group.id,
						name: item.name,
						owner: ownerOf(item.repo),
						icon: productAppIcon(item),
						description: item.tagline,
						starsLabel: starsIn(item.repo, props.lang),
						href: item.paths.home,
						external: false,
						place: placeOf(`${siteHost}${item.paths.home.slice(base.length)}`),
						palette: item.theme,
						searchText: `${item.name} ${item.id} ${item.tagline ?? ''}`.toLowerCase(),
					};
				}
				const p = entry.link;
				return {
					key: `link:${p.href}`,
					kind: group.id,
					name: p.name,
					owner: ownerOf(p.repo),
					icon: images[p.logo],
					description: p.tagline,
					starsLabel: p.repo ? starsIn(p.repo, props.lang) : undefined,
					href: p.href,
					external: true,
					place: placeOf(p.href),
					searchText: `${p.name} ${p.tagline ?? ''}`.toLowerCase(),
				};
			}),
		);

		const repos: UnifiedProject[] = orgRepos.map((repo) => ({
			key: `repo:${repo.name}`,
			kind: OTHERS,
			name: repo.name,
			owner: ownerOf(repo.url),
			description: repo.description,
			starsLabel: repo.stars > 0 ? formatNumber(repo.stars) : undefined,
			language: repo.language,
			href: repo.homepage ?? repo.url,
			external: true,
			place: repo.homepage && placeOf(repo.homepage),
			searchText: `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''} ${repo.topics.join(' ')}`.toLowerCase(),
		}));

		return [...configured, ...repos];
	});

	// One filter for each group with projects, then the other repositories.
	const filters = createMemo(() => {
		const count = (id: string) => allProjects().filter((p) => p.kind === id).length;
		const list = menu()
			.groups.filter((g) => g.label)
			.map((g) => ({ id: g.id, label: g.label!, count: count(g.id) }));
		if (count(OTHERS)) list.push({ id: OTHERS, label: t().others, count: count(OTHERS) });
		return list.length > 1 ? [{ id: '', label: t().all, count: allProjects().length }, ...list] : [];
	});

	const visibleProjects = createMemo(() => {
		const q = query().trim().toLowerCase();
		const k = kind();
		return allProjects().filter((p) => (!k || p.kind === k) && (!q || p.searchText.includes(q)));
	});

	// A card in the manner of a repository's social preview on GitHub: owner and
	// name, the project's icon, its description, and its stars and language.
	const renderItem = (item: UnifiedProject) => {
		const color = languageColor(item.language);
		return (
			<article
				class={{ 'project-card': true, 'project-card--product': Boolean(item.palette) }}
				data-palette={item.palette?.palette}
				style={{ ...paletteVars(item.palette?.customPalette), ...(color ? { '--language-color': color } : {}) }}
			>
				<SiteLink class="project-card__link" href={item.href} external={item.external}>
					<div class="project-card__head">
						<div class="project-card__title">
							<Show when={item.owner}>{(o) => <span class="project-card__owner">{o()}/</span>}</Show>
							<span class="project-card__name">{item.name}</span>
						</div>
						<Show
							when={item.icon}
							fallback={
								<span
									class="project-card__avatar project-card__avatar--initial"
									style={{ '--initial-hue': String(hueOf(item.name)) }}
									aria-hidden="true"
								>
									{initialOf(item.name, item.owner)}
								</span>
							}
						>
							{(src) => <img class="project-card__avatar" src={src()} alt="" width={44} height={44} loading="lazy" />}
						</Show>
					</div>
					<Show when={item.description}>{(desc) => <p class="project-card__desc">{desc()}</p>}</Show>
					<div class="project-card__meta">
						<Show when={item.starsLabel}>
							{(count) => (
								<span class="project-card__stat">
									<KitIcon name="star" size="0.8125rem" />
									{count()}
								</span>
							)}
						</Show>
						<Show when={item.language}>
							{(language) => (
								<span class="project-card__stat">
									<span class="project-card__dot" aria-hidden="true" />
									{language()}
								</span>
							)}
						</Show>
						<span class="project-card__place">
							<Show when={item.place} fallback={<KitIcon name="github" size="0.8125rem" />}>
								{(place) => <span class="project-card__place-text">{place()}</span>}
							</Show>
							<KitIcon name={item.external ? 'external' : 'right-arrow'} size="0.75rem" class="project-card__go" />
						</span>
					</div>
				</SiteLink>
			</article>
		);
	};

	return (
		<Page lang={props.lang} title={t().title} description={t().description(owner())}>
			<div class="projects-page">
				<div class="container">
					<h1 id="_top" class="sr-only">
						{t().title}
					</h1>
					<div class="projects-toolbar">
						<Show when={filters().length > 0}>
							<div class="projects-filters" role="group" aria-label={t().filters}>
								<For each={filters()}>
									{(f) => (
										<button
											type="button"
											class="projects-filter"
											aria-pressed={kind() === f.id ? 'true' : 'false'}
											onClick={() => void setKind(f.id)}
										>
											<span>{f.label}</span>
											<span class="projects-filter__count">{f.count}</span>
										</button>
									)}
								</For>
							</div>
						</Show>
						<div class="projects-toolbar__end">
							<label class="projects-search">
								<KitIcon name="magnifier" size="0.875rem" class="projects-search__icon" />
								<input
									type="search"
									value={query()}
									onInput={(e) => setQuery(e.currentTarget.value)}
									placeholder={t().searchPlaceholder}
									aria-label={t().searchPlaceholder}
								/>
							</label>
							<Show when={siteOrg}>
								{(org) => (
									<SiteLink
										class="projects-org-link"
										href={org().href}
										external
										aria-label={t().viewOrg(org().owner)}
									>
										<KitIcon name="github" size="0.875rem" />
										<span>{org().owner}</span>
										<KitIcon name="external" size="0.6875rem" class="external" />
									</SiteLink>
								)}
							</Show>
						</div>
					</div>

					<Show when={visibleProjects().length > 0} fallback={<p class="projects-empty">{t().empty}</p>}>
						<div class="projects-grid">
							<For each={visibleProjects()}>{renderItem}</For>
						</div>
					</Show>
				</div>
			</div>
		</Page>
	);
}

export default ProjectsPage;
