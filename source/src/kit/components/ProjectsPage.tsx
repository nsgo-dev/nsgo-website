// The site's dedicated Projects directory (/projects/): one unified, searchable
// list of every configured product, linked site and public repository under the
// site's GitHub organization, filtered by the products' groups, including the
// groups kept out of the header's menu, or the other repositories.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import type { Lang } from '../config';
import { KitIcon } from '../icons';
import { locales } from '../locales';
import { resolveProductMenu } from '../resolve';
import { options, orgRepos, siteOrg, sites, starsIn, useSite } from '../site';
import { SiteLink } from './Link';
import Page from './Page';
import { productAppIcon } from './shell/product-icon';

/** The filter of the repositories that are not products. */
const OTHERS = ':others';

interface UnifiedProject {
	key: string;
	/** A product group's id, or OTHERS. */
	kind: string;
	name: string;
	icon?: string;
	description?: string;
	starsLabel?: string;
	primaryHref: string;
	primaryExternal: boolean;
	websiteHref?: string;
	websiteExternal?: boolean;
	docsHref?: string;
	repoHref?: string;
	searchText: string;
}

export function ProjectsPage(props: { lang: Lang }): JSX.Element {
	const s = useSite(() => props.lang);
	const t = createMemo(() => s().t.projects);
	const menu = createMemo(() => resolveProductMenu(options, props.lang, { all: true }));
	const owner = () => siteOrg?.owner ?? s().name;

	const [query, setQuery] = createSignal('');
	const [kind, setKind] = createSignal('');

	const formatNumber = (n: number) => new Intl.NumberFormat(locales[props.lang].tag, { notation: 'compact' }).format(n);

	const allProjects = createMemo<UnifiedProject[]>(() => {
		const configured: UnifiedProject[] = menu().groups.flatMap((group) =>
			group.items.map((entry) => {
				if (entry.kind === 'product') {
					const item = sites[entry.id][props.lang];
					return {
						key: `product:${item.id}`,
						kind: group.id,
						name: item.name,
						icon: productAppIcon(item),
						description: item.tagline,
						starsLabel: starsIn(item.repo, props.lang),
						primaryHref: item.paths.home,
						primaryExternal: false,
						websiteHref: item.paths.home,
						websiteExternal: false,
						docsHref: item.paths.docs,
						repoHref: item.repo,
						searchText: `${item.name} ${item.id} ${item.tagline ?? ''}`.toLowerCase(),
					};
				}
				const p = entry.link;
				return {
					key: `link:${p.href}`,
					kind: group.id,
					name: p.name,
					icon: images[p.logo],
					description: p.tagline,
					starsLabel: p.repo ? starsIn(p.repo, props.lang) : undefined,
					primaryHref: p.href,
					primaryExternal: true,
					websiteHref: p.href,
					websiteExternal: true,
					repoHref: p.repo,
					searchText: `${p.name} ${p.tagline ?? ''}`.toLowerCase(),
				};
			}),
		);

		const repos: UnifiedProject[] = orgRepos.map((repo) => ({
			key: `repo:${repo.name}`,
			kind: OTHERS,
			name: repo.name,
			description: repo.description,
			starsLabel: repo.stars > 0 ? formatNumber(repo.stars) : undefined,
			primaryHref: repo.homepage ?? repo.url,
			primaryExternal: true,
			websiteHref: repo.homepage,
			websiteExternal: true,
			repoHref: repo.url,
			searchText: `${repo.name} ${repo.description ?? ''} ${repo.topics.join(' ')}`.toLowerCase(),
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

	const renderItem = (item: UnifiedProject) => (
		<article class="project-card">
			<div class="project-card__top">
				<SiteLink class="project-card__brand" href={item.primaryHref} external={item.primaryExternal}>
					<Show when={item.icon}>
						{(src) => <img class="project-card__logo" src={src()} alt="" width={24} height={24} />}
					</Show>
					<span class="project-card__name">{item.name}</span>
					<Show when={item.primaryExternal}>
						<KitIcon name="external" size="0.72rem" class="external" />
					</Show>
				</SiteLink>
				<Show when={item.starsLabel}>
					{(count) => (
						<span class="project-stars">
							<KitIcon name="star" size="0.72rem" />
							{count()}
						</span>
					)}
				</Show>
			</div>
			<Show when={item.description}>
				{(desc) => <p class="project-card__desc">{desc()}</p>}
			</Show>
			<div class="project-card__links">
				<Show when={item.websiteHref}>
					{(href) => (
						<SiteLink href={href()} external={item.websiteExternal}>
							<span>{item.websiteExternal ? t().website : s().t.nav.home}</span>
							<Show when={item.websiteExternal}>
								<KitIcon name="external" size="0.6875rem" class="external" />
							</Show>
						</SiteLink>
					)}
				</Show>
				<Show when={item.docsHref}>
					{(docs) => <SiteLink href={docs()}>{s().t.nav.docs}</SiteLink>}
				</Show>
				<Show when={item.repoHref}>
					{(repo) => (
						<SiteLink href={repo()} external>
							<span>GitHub</span>
							<KitIcon name="external" size="0.6875rem" class="external" />
						</SiteLink>
					)}
				</Show>
			</div>
		</article>
	);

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
