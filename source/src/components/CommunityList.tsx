// Community index page: hero with external community links, category filter
// built on @ui-sdk/solid/segmented-control synced with ?category= search param,
// RSS link, and responsive card grid.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, onSettled, Show } from 'solid-js';
import { SegmentedControl, SegmentedControlItem } from '@ui-sdk/solid/segmented-control';
import type { CommunityPostSummary } from 'virtual:nsgo-website/content';
import { LinkIcon, Page, SiteLink } from '../kit/components';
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

const PLACEHOLDER_THEMES = ['sky', 'indigo', 'teal', 'violet', 'amber', 'rose'] as const;

function placeholderTheme(slug: string, category: CommunityCategory): (typeof PLACEHOLDER_THEMES)[number] {
  if (category === 'release') return 'sky';
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  return PLACEHOLDER_THEMES[(hash % (PLACEHOLDER_THEMES.length - 1)) + 1];
}

export function CommunityList(props: { lang: SiteLang; posts: CommunityPostSummary[] }): JSX.Element {
  const s = useSite(() => props.lang);
  const copy = createMemo(() => communityCopies[props.lang]);
  const [category, setCategory] = createSignal<FilterValue>('all');

  const externalLinks = createMemo(() => s().community.filter((item) => item.external));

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
        <section class="comm-feed" data-category={category()}>
          <div class="container">
            <h1 class="sr-only">{copy().heading}</h1>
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
              <div class="comm-actions">
                <For each={externalLinks()}>
                  {(link) => (
                    <SiteLink class="comm-action" href={link.href} external>
                      <LinkIcon link={link} />
                      <span>{link.label}</span>
                      <KitIcon name="external" size="0.72rem" class="comm-action__ext" />
                    </SiteLink>
                  )}
                </For>
                <a class="comm-action comm-rss" href={rssHref()} aria-label={copy().rss}>
                  <Icon name="rss" size={14} />
                  <span>{copy().rss}</span>
                </a>
              </div>
            </div>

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
                      <SiteLink
                        class="comm-card"
                        href={communityHref(props.lang, post.slug, `${base}/`)}
                        data-has-media={hasMedia() ? '' : undefined}
                        data-category={post.category}
                      >
                        <div class="comm-card__bg" aria-hidden="true">
                          <Show
                            when={posterUrl()}
                            fallback={
                              <Show
                                when={directVideoSrc()}
                                fallback={
                                  <div
                                    class={`comm-card__placeholder comm-card__placeholder--${post.category}`}
                                    data-tone={placeholderTheme(post.slug, post.category)}
                                  >
                                    <span class="comm-ph__grid" />
                                    <span class="comm-ph__orb comm-ph__orb--a" />
                                    <span class="comm-ph__orb comm-ph__orb--b" />
                                    <span class="comm-ph__rings" />
                                  </div>
                                }
                              >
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
                          <div class="comm-card__scrim" />
                        </div>

                        <div class="comm-card__content">
                          <div class="comm-card__top">
                            <div class="comm-card__badges">
                              <span class={`comm-badge comm-badge--${post.category}`}>
                                {copy().categories[post.category]}
                              </span>
                              <Show when={post.isFallback}>
                                <span class="comm-lang-pill">{LANG_LABELS[post.sourceLang]}</span>
                              </Show>
                            </div>
                            <Show
                              when={post.video}
                              fallback={
                                <time class="comm-card__date" datetime={post.date.slice(0, 10)}>
                                  {formatDate(post.date)}
                                </time>
                              }
                            >
                              <span class="comm-card__play" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                  <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                                </svg>
                              </span>
                            </Show>
                          </div>

                          <div class="comm-card__bottom">
                            <h2 class="comm-card__title">{post.title}</h2>
                            <p class="comm-card__desc">{post.description}</p>
                            <div class="comm-card__foot">
                              <span>{post.author}</span>
                              <span class="comm-card__sep" aria-hidden="true">
                                ·
                              </span>
                              <span>{copy().readingTime(post.readingMinutes)}</span>
                              <Show when={post.video}>
                                <span class="comm-card__sep" aria-hidden="true">
                                  ·
                                </span>
                                <time datetime={post.date.slice(0, 10)}>{formatDate(post.date)}</time>
                              </Show>
                            </div>
                          </div>
                        </div>
                      </SiteLink>
                    </li>
                  );
                }}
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
