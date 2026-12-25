// Updates index page (/community/): category filters, keyword filter and RSS/external
// actions in one toolbar, matching the Projects directory's quiet 3-column card grid.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, onSettled, Show } from 'solid-js';
import type { CommunityPostSummary } from 'virtual:nsgo-website/content';
import { linkedElsewhere, LinkIcon, Page, SiteLink } from '../kit/components';
import { KitIcon } from '../kit/icons';
import { base, useSite } from '../kit/site';
import { DATE_LOCALES, type SiteLang } from '../locales';
import {
  COMMUNITY_CATEGORIES,
  communityHref,
  communityRssHref,
  parseCommunityVideo,
  type CommunityCategory,
} from '../lib/community-core';
import { LANG_LABELS, communityCopies } from '../lib/community-copy';
import Icon from './Icon';

type FilterValue = 'all' | CommunityCategory;
const FILTERS: readonly FilterValue[] = ['all', ...COMMUNITY_CATEGORIES];
const VALID_FILTERS = new Set<string>(FILTERS);

export function CommunityList(props: { lang: SiteLang; posts: CommunityPostSummary[] }): JSX.Element {
  const s = useSite(() => props.lang);
  const copy = createMemo(() => communityCopies[props.lang]);
  const [category, setCategory] = createSignal<FilterValue>('all');
  const [query, setQuery] = createSignal('');

  const externalLinks = createMemo(() => s().community.filter((item) => item.external && !linkedElsewhere(item)));

  const counts = createMemo(() => {
    const res: Record<FilterValue, number> = { all: props.posts.length, article: 0, update: 0, release: 0 };
    for (const p of props.posts) res[p.category] += 1;
    return res;
  });

  const visiblePosts = createMemo(() => {
    const cat = category();
    const q = query().trim().toLowerCase();
    const labels = copy().categories;
    return props.posts.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.description} ${p.version ?? ''} ${p.author} ${p.tags.join(' ')} ${p.category} ${labels[p.category]}`.toLowerCase();
      return haystack.includes(q);
    });
  });

  const rssHref = createMemo(() => communityRssHref(props.lang, `${base}/`));

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(DATE_LOCALES[props.lang], { year: 'numeric', month: 'short', day: 'numeric' });

  const selectCategory = (next: string) => {
    const target = (VALID_FILTERS.has(next) ? next : 'all') as FilterValue;
    setCategory(target);
    const url = new URL(window.location.href);
    if (target === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', target);
    window.history.replaceState(null, '', url);
  };

  onSettled(() => {
    const initial = new URL(window.location.href).searchParams.get('category');
    if (initial && VALID_FILTERS.has(initial)) {
      setCategory(initial as FilterValue);
    }
  });

  return (
    <Page lang={props.lang} title={copy().title} description={copy().description}>
      <div class="comm">
        <section class="comm-feed" data-category={category()}>
          <div class="container">
            <h1 id="_top" class="sr-only">
              {copy().heading}
            </h1>
            <div class="comm-toolbar">
              <div class="comm-filters" role="group" aria-label={copy().heading}>
                <For each={FILTERS}>
                  {(cat) => (
                    <button
                      type="button"
                      class="comm-filter"
                      data-filter={cat}
                      aria-pressed={category() === cat ? 'true' : 'false'}
                      onClick={() => selectCategory(cat !== 'all' && category() === cat ? 'all' : cat)}
                    >
                      <span>{copy().categories[cat]}</span>
                      <span class="comm-filter__count">{counts()[cat]}</span>
                    </button>
                  )}
                </For>
              </div>
              <div class="comm-toolbar__end">
                <label class="comm-search">
                  <KitIcon name="magnifier" size="0.875rem" class="comm-search__icon" />
                  <input
                    type="search"
                    value={query()}
                    onInput={(e) => setQuery(e.currentTarget.value)}
                    placeholder={copy().searchPlaceholder}
                    aria-label={copy().searchPlaceholder}
                  />
                </label>
                <For each={externalLinks()}>
                  {(link) => (
                    <SiteLink class="comm-action" href={link.href} external>
                      <LinkIcon link={link} />
                      <span>{link.label}</span>
                      <KitIcon name="external" size="0.6875rem" class="external" />
                    </SiteLink>
                  )}
                </For>
                <a class="comm-action comm-rss" href={rssHref()} aria-label={copy().rss}>
                  <Icon name="rss" size={14} />
                  <span>{copy().rss}</span>
                </a>
              </div>
            </div>

            <Show
              when={visiblePosts().length > 0}
              fallback={<p class="comm-empty">{query().trim() ? copy().noMatches : copy().empty}</p>}
            >
              <ol class="comm-list">
                <For each={visiblePosts()}>
                  {(post) => {
                    const parsedVideo = () => (post.video ? parseCommunityVideo(post.video) : undefined);
                    const posterUrl = () => {
                      if (post.cover) return post.cover;
                      const v = parsedVideo();
                      return v?.kind === 'embed' ? v.poster : undefined;
                    };
                    const directVideoSrc = () => {
                      const v = parsedVideo();
                      return !posterUrl() && v?.kind === 'file' ? `${v.src}#t=0.001` : undefined;
                    };
                    const hasMedia = () => Boolean(posterUrl() || directVideoSrc());

                    return (
                      <li class="comm-item" data-item-category={post.category}>
                        <article class="comm-card" data-category={post.category} data-has-media={hasMedia() ? '' : undefined}>
                          <SiteLink
                            class="comm-card__link"
                            href={communityHref(props.lang, post.slug, `${base}/`)}
                          >
                            <Show when={hasMedia()}>
                              <div class="comm-card__media" aria-hidden="true">
                                <Show
                                  when={posterUrl()}
                                  fallback={
                                    <Show when={directVideoSrc()}>
                                      {(src) => (
                                        <video
                                          class="comm-card__cover"
                                          src={src()}
                                          muted
                                          playsinline
                                          preload="metadata"
                                        />
                                      )}
                                    </Show>
                                  }
                                >
                                  {(src) => <img class="comm-card__cover" src={src()} alt="" loading="lazy" />}
                                </Show>
                                <Show when={post.video}>
                                  <span class="comm-card__play">
                                    <Icon name="play" size={14} />
                                  </span>
                                </Show>
                              </div>
                            </Show>

                            <div class="comm-card__body">
                              <h2 class="comm-card__title">{post.title}</h2>
                              <p class="comm-card__desc">{post.description}</p>

                              <div class="comm-card__meta">
                                <span class="comm-card__stat">
                                  <span class={`comm-dot comm-dot--${post.category}`} aria-hidden="true" />
                                  {copy().categories[post.category]}
                                </span>
                                <Show
                                  when={post.version}
                                  fallback={
                                    <span class="comm-card__stat comm-card__reading">
                                      {copy().readingTime(post.readingMinutes)}
                                    </span>
                                  }
                                >
                                  {(v) => <span class="comm-card__stat comm-card__version">{v()}</span>}
                                </Show>
                                <Show when={post.isFallback}>
                                  <span class="comm-card__stat comm-card__lang">{LANG_LABELS[post.sourceLang]}</span>
                                </Show>
                                <span class="comm-card__date-go">
                                  <time class="comm-card__date" datetime={post.date.slice(0, 10)}>
                                    {formatDate(post.date)}
                                  </time>
                                  <KitIcon name="right-arrow" size="0.75rem" class="comm-card__go" />
                                </span>
                              </div>
                            </div>
                          </SiteLink>
                        </article>
                      </li>
                    );
                  }}
                </For>
              </ol>
            </Show>
          </div>
        </section>
      </div>
    </Page>
  );
}

export default CommunityList;
