// The site's dedicated Projects directory (/projects/): one unified, searchable
// grid of every configured product, linked site and public repository under the
// site's GitHub organization, tagged and filtered by the site's projectTags
// (plus untagged repositories), most starred first. Each card leads to its
// project's home page, or to its repository when it has none.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import type { Lang } from '../config';
import { KitIcon } from '../icons';
import { locales } from '../locales';
import { languageColor } from '../language-colors';
import { localize, normalizeProjectTags, resolveProjectTags, resolveRepoTags } from '../resolve';
import { base, first, options, orgRepos, siteOrg, sites, siteUrl, starCount, starsIn, useSite } from '../site';
import { SiteLink } from './Link';
import Page from './Page';
import LinkIcon, { placeLink } from './shell/LinkIcon';
import { productAppIcon } from './shell/product-icon';

/** The filter of repositories without any configured tag. */
const OTHERS = ':others';

interface UnifiedProject {
	key: string;
	/** Tag ids from projectTags assigned to this project (empty for untagged repositories). */
	tags: string[];
	name: string;
	/** The repository's owner on GitHub, written above the name when it is not the site's organization. */
	owner?: string;
	icon?: string;
	description?: string;
	stars?: number;
	starsLabel?: string;
	language?: string;
	/** Where the card leads: the project's home page, or else its repository. */
	href: string;
	external: boolean;
	/** The address the card leads to, as its corner shows it, or undefined for its repository. */
	place?: string;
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
	const resolvedTags = createMemo(() => resolveProjectTags(options, props.lang));
	const knownTagIds = createMemo(() => resolvedTags().map((tag) => tag.id));
	const tagLabels = createMemo(() => new Map(resolvedTags().map((tag) => [tag.id, tag.label])));
	const owner = () => siteOrg?.owner ?? s().name;
	const siteHost = placeOf(siteUrl);
	const awesome = createMemo(() => placeLink(s().community, 'awesome-nsgo'));

	const [query, setQuery] = createSignal('');
	const [selectedTag, setSelectedTag] = createSignal('');
	const shownOwner = (o?: string) => (o && o.toLowerCase() !== siteOrg?.owner.toLowerCase() ? o : undefined);

	const formatNumber = (n: number) => new Intl.NumberFormat(locales[props.lang].tag, { notation: 'compact' }).format(n);

	const allProjects = createMemo<UnifiedProject[]>(() => {
		const known = knownTagIds();
		const labels = tagLabels();
		const tagTerms = (tags: string[]) => tags.map((id) => `${id} ${labels.get(id) ?? ''}`).join(' ');

		const toProduct = (raw: (typeof options.products)[number]): UnifiedProject => {
			const item = sites[raw.id][props.lang];
			const tags = normalizeProjectTags(known, raw.tags, raw.group);
			return {
				key: `product:${item.id}`,
				tags,
				name: item.name,
				owner: ownerOf(item.repo),
				icon: productAppIcon(item),
				description: item.tagline,
				stars: starCount(item.repo),
				starsLabel: starsIn(item.repo, props.lang),
				href: item.paths.home,
				external: false,
				place: placeOf(`${siteHost}${item.paths.home.slice(base.length)}`),
				searchText: `${item.name} ${item.id} ${item.tagline ?? ''} ${tagTerms(tags)}`.toLowerCase(),
			};
		};

		const configured: UnifiedProject[] = [
			...(options.products.length ? [toProduct(options.products[0])] : []),
			...(options.productLinks ?? []).map((raw): UnifiedProject => {
				const p = localize(raw, props.lang, first);
				const tags = normalizeProjectTags(known, raw.tags, raw.group);
				return {
					key: `link:${p.href}`,
					tags,
					name: p.name,
					owner: ownerOf(p.repo),
					icon: images[p.logo],
					description: p.tagline,
					stars: p.repo ? starCount(p.repo) : undefined,
					starsLabel: p.repo ? starsIn(p.repo, props.lang) : undefined,
					href: p.href,
					external: true,
					place: placeOf(p.href),
					searchText: `${p.name} ${p.tagline ?? ''} ${tagTerms(tags)}`.toLowerCase(),
				};
			}),
			...options.products.slice(1).map(toProduct),
		];

		const repos: UnifiedProject[] = orgRepos.map((repo) => {
			const tags = resolveRepoTags(repo.name, options.repoTags, known);
			return {
				key: `repo:${repo.name}`,
				tags,
				name: repo.name,
				owner: ownerOf(repo.url),
				description: repo.description,
				stars: repo.stars,
				starsLabel: repo.stars > 0 ? formatNumber(repo.stars) : undefined,
				language: repo.language,
				href: repo.homepage ?? repo.url,
				external: true,
				place: repo.homepage && placeOf(repo.homepage),
				searchText: `${repo.name} ${repo.description ?? ''} ${repo.language ?? ''} ${repo.topics.join(' ')} ${tagTerms(tags)}`.toLowerCase(),
			};
		});

		return [...configured, ...repos];
	});

	// One filter for each tag with projects, then untagged repositories when any exist.
	const filters = createMemo(() => {
		const projects = allProjects();
		const countTag = (id: string) => projects.filter((p) => p.tags.includes(id)).length;
		const list = resolvedTags()
			.map((tag) => ({ id: tag.id, label: tag.label, count: countTag(tag.id) }))
			.filter((tag) => tag.count > 0);
		const othersCount = projects.filter((p) => p.tags.length === 0).length;
		if (othersCount > 0) list.push({ id: OTHERS, label: t().others, count: othersCount });
		return list.length > 1 ? [{ id: '', label: t().all, count: projects.length }, ...list] : [];
	});

	const visibleProjects = createMemo(() => {
		const q = query().trim().toLowerCase();
		const tag = selectedTag();
		const matching = allProjects().filter((p) => {
			const matchesTag = !tag || (tag === OTHERS ? p.tags.length === 0 : p.tags.includes(tag));
			return matchesTag && (!q || p.searchText.includes(q));
		});
		return matching.toSorted((a, b) => (b.stars ?? 0) - (a.stars ?? 0));
	});

	// A card in the manner of a repository's social preview on GitHub: the
	// project's icon beside its owner and name, its description, and its stars
	// and language.
	const renderItem = (item: UnifiedProject) => {
		const color = languageColor(item.language);
		return (
			<article class="project-card" style={color ? { '--language-color': color } : undefined}>
				<SiteLink class="project-card__link" href={item.href} external={item.external}>
					<div class="project-card__head">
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
						<div class="project-card__title">
							<Show when={shownOwner(item.owner)}>{(o) => <span class="project-card__owner">{o()}/</span>}</Show>
							<span class="project-card__name">{item.name}</span>
						</div>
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
											aria-pressed={selectedTag() === f.id ? 'true' : 'false'}
											onClick={() => void setSelectedTag((cur) => (f.id && cur === f.id ? '' : f.id))}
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
							<Show when={awesome()}>
								{(link) => (
									<SiteLink
										class="projects-org-link"
										href={link().href}
										external
										title={link().note ? `${link().label} · ${link().note}` : link().label}
									>
										<LinkIcon link={link()} />
										<span>{link().label}</span>
										<KitIcon name="external" size="0.6875rem" class="external" />
									</SiteLink>
								)}
							</Show>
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
