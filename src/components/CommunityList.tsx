// Community index page: category filter built on @ui-sdk/solid/segmented-control
// synced with ?category= search param, RSS link, and editorial post list.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, onSettled, Show } from 'solid-js';
import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/solid/segmented-control';
import type { CommunityPostSummary } from 'virtual:nsgo-website/content';
import { Page, SiteLink } from '../kit/components';
import { base } from '../kit/site';
import { DATE_LOCALES, type SiteLang } from '../locales';
import {
  COMMUNITY_CATEGORIES,
  communityHref,
  communityRssHref,
  type CommunityCategory,
} from '../lib/community-core';
import { LANG_LABELS, communityCopies } from '../lib/community-copy';
import Icon from './Icon';

type FilterValue = 'all' | CommunityCategory;
const FILTERS: readonly FilterValue[] = ['all', ...COMMUNITY_CATEGORIES];
const VALID_FILTERS = new Set<string>(FILTERS);

export function CommunityList(props: { lang: SiteLang; posts: CommunityPostSummary[] }): JSX.Element {
  const copy = createMemo(() => communityCopies[props.lang]);
  const [category, setCategory] = createSignal<FilterValue>('all');

  const counts = createMemo(() => {
    const res: Record<FilterValue, number> = { all: props.posts.length, article: 0, update: 0, release: 0 };
    for (const p of props.posts) res[p.category] += 1;
    return res;
  });

  const visiblePosts = createMemo(() => {
    const cat = category();
    return cat === 'all' ? props.posts : props.posts.filter((p) => p.category === cat);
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
        <section class="comm-hero">
          <div class="container">
            <h1>{copy().heading}</h1>
            <p class="comm-hero__lead">{copy().lead}</p>
          </div>
        </section>

        <section class="comm-feed" data-category={category()}>
          <div class="container">
            <div class="comm-toolbar">
              <SegmentedControl
                class="comm-filters"
                aria-label={copy().heading}
                value={category()}
                onValueChange={(val) => {
                  if (val) selectCategory(val);
                }}
              >
                <For each={FILTERS}>
                  {(cat) => (
                    <SegmentedControlItem value={cat} data-filter={cat}>
                      <span>{copy().categories[cat]}</span>
                      <span class="comm-filters__count">{counts()[cat]}</span>
                    </SegmentedControlItem>
                  )}
                </For>
              </SegmentedControl>
              <a class="comm-rss" href={rssHref()} aria-label={copy().rss}>
                <Icon name="rss" size={14} />
                <span>{copy().rss}</span>
              </a>
            </div>

            <ol class="comm-list">
              <For each={visiblePosts()}>
                {(post) => (
                  <li class="comm-item" data-item-category={post.category}>
                    <SiteLink class="comm-card" href={communityHref(props.lang, post.slug, `${base}/`)}>
                      <div class="comm-card__aside">
                        <time class="comm-card__date" datetime={post.date.slice(0, 10)}>
                          {formatDate(post.date)}
                        </time>
                        <span class={`comm-badge comm-badge--${post.category}`}>
                          {copy().categories[post.category]}
                        </span>
                      </div>
                      <div class="comm-card__body">
                        <div class="comm-card__title-row">
                          <h2 class="comm-card__title">{post.title}</h2>
                          <Show when={post.version}>{(v) => <span class="comm-version">{v()}</span>}</Show>
                          <Show when={post.isFallback}>
                            <span class="comm-lang-pill">{LANG_LABELS[post.sourceLang]}</span>
                          </Show>
                        </div>
                        <p class="comm-card__desc">{post.description}</p>
                        <div class="comm-card__foot">
                          <span>{post.author}</span>
                          <span class="comm-card__sep" aria-hidden="true">
                            ·
                          </span>
                          <span>{copy().readingTime(post.readingMinutes)}</span>
                        </div>
                      </div>
                    </SiteLink>
                  </li>
                )}
              </For>
            </ol>

            <Show when={visiblePosts().length === 0}>
              <p class="comm-empty">{copy().empty}</p>
            </Show>
          </div>
        </section>
      </div>
    </Page>
  );
}

export default CommunityList;
