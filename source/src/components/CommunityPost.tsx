// Single community post reading view with sticky scroll-spied TOC and pager.
import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createSignal, For, Show } from 'solid-js';
import type { CommunityPostData } from 'virtual:nsgo-website/content';
import type { WithPageHtml } from '../kit/page-html';
import { linkedElsewhere, LinkIcon, Page, SiteLink } from '../kit/components';
import { KitIcon } from '../kit/icons';
import { base, useSite } from '../kit/site';
import { DATE_LOCALES, type SiteLang } from '../locales';
import { communityHref, communityRssHref, parseCommunityVideo } from '../lib/community-core';
import { LANG_LABELS, communityCopies } from '../lib/community-copy';
import Icon from './Icon';

const REPO = 'https://github.com/nsgo-dev/nsgo-website';

export function CommunityPostView(props: { lang: SiteLang; post: WithPageHtml<CommunityPostData> }): JSX.Element {
  const s = useSite(() => props.lang);
  const copy = createMemo(() => communityCopies[props.lang]);
  const tocHeadings = createMemo(() => props.post.headings.filter((h) => h.depth === 2 || h.depth === 3));
  const editHref = createMemo(() => `${REPO}/edit/main/${props.post.repoPath}`);
  const listHref = createMemo(() => communityHref(props.lang, undefined, `${base}/`));
  const rssHref = createMemo(() => communityRssHref(props.lang, `${base}/`));
  const externalLinks = createMemo(() => s().community.filter((item) => item.external && !linkedElsewhere(item)));
  const video = createMemo(() => (props.post.video ? parseCommunityVideo(props.post.video) : undefined));
  const formattedDate = createMemo(() =>
    new Date(props.post.date).toLocaleDateString(DATE_LOCALES[props.lang], {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
  );

  const [activeId, setActiveId] = createSignal('');

  createEffect(
    () => tocHeadings().map((h) => h.slug),
    (slugs) => {
      if (!slugs.length) return;
      setActiveId(slugs[0]);
      const targets = slugs
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      if (!targets.length) return;
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting);
          if (visible.length > 0) setActiveId(visible[0].target.id);
        },
        { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
      );
      for (const el of targets) observer.observe(el);
      return () => observer.disconnect();
    },
  );

  return (
    <Page lang={props.lang} title={props.post.title} description={props.post.description} search>
      <article class="comm-post">
        <div class="container">
          <div class="comm-toolbar comm-post__toolbar">
            <SiteLink class="comm-action" href={listHref()}>
              <Icon name="arrow-left" size={14} />
              <span>{copy().back}</span>
            </SiteLink>
            <div class="comm-toolbar__end">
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

          <div class={{ 'comm-post__grid': true, 'comm-post__grid--single': tocHeadings().length === 0 }}>
            <div class="comm-post__main">
              <Show when={props.post.isFallback}>
                <p class="comm-notice" role="note">
                  {copy().fallbackNotice(LANG_LABELS[props.post.sourceLang])}
                </p>
              </Show>

              <header class="comm-post__head">
                <h1>{props.post.title}</h1>
                <div class="comm-post__meta-bar">
                  <div class="comm-post__byline">
                    <span class="comm-post__category">
                      <span class={`comm-dot comm-dot--${props.post.category}`} aria-hidden="true" />
                      {copy().categories[props.post.category]}
                    </span>
                    <Show when={props.post.version}>
                      {(v) => (
                        <>
                          <span aria-hidden="true">·</span>
                          <span class="comm-post__version">{v()}</span>
                        </>
                      )}
                    </Show>
                    <span aria-hidden="true">·</span>
                    <Show
                      when={props.post.authorUrl}
                      fallback={<span class="comm-post__author">{props.post.author}</span>}
                    >
                      {(authorUrl) => (
                        <a class="comm-post__author" href={authorUrl()} target="_blank" rel="noopener noreferrer">
                          {props.post.author}
                        </a>
                      )}
                    </Show>
                    <span aria-hidden="true">·</span>
                    <time datetime={props.post.date.slice(0, 10)}>{formattedDate()}</time>
                    <span aria-hidden="true">·</span>
                    <span class="comm-post__reading">{copy().readingTime(props.post.readingMinutes)}</span>
                  </div>
                </div>
              </header>

              <Show when={video()}>
                {(v) => (
                  <div class="comm-post__media">
                    <Show
                      when={v().kind === 'embed'}
                      fallback={
                        <video
                          class="comm-post__video"
                          src={(v() as { kind: 'file'; src: string }).src}
                          poster={props.post.cover}
                          controls
                          playsinline
                          preload="metadata"
                        />
                      }
                    >
                      <div class="comm-post__embed">
                        <iframe
                          src={(v() as { kind: 'embed'; embedUrl: string }).embedUrl}
                          title={props.post.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowfullscreen
                          loading="lazy"
                        />
                      </div>
                    </Show>
                  </div>
                )}
              </Show>

              <div
                class="sl-markdown-content comm-prose"
                lang={DATE_LOCALES[props.post.sourceLang]}
                data-page-html
                innerHTML={props.post.html.html}
              />

              <footer class="comm-post__foot">
                <a class="comm-post__edit" href={editHref()} target="_blank" rel="noopener noreferrer">
                  <span>{copy().editOnGitHub}</span>
                  <Icon name="external" size={13} />
                </a>

                <Show when={props.post.newer || props.post.older}>
                  <nav class="comm-pager" aria-label={copy().heading}>
                    <Show when={props.post.newer}>
                      {(newer) => (
                        <SiteLink class="comm-pager__link" href={communityHref(props.lang, newer().slug, `${base}/`)} rel="prev">
                          <span>{copy().newer}</span>
                          <span class="comm-pager__title">{newer().title}</span>
                        </SiteLink>
                      )}
                    </Show>
                    <Show when={props.post.older}>
                      {(older) => (
                        <SiteLink
                          class="comm-pager__link comm-pager__link--next"
                          href={communityHref(props.lang, older().slug, `${base}/`)}
                          rel="next"
                        >
                          <span>{copy().older}</span>
                          <span class="comm-pager__title">{older().title}</span>
                        </SiteLink>
                      )}
                    </Show>
                  </nav>
                </Show>
              </footer>
            </div>

            <Show when={tocHeadings().length > 0}>
              <aside class="comm-toc" aria-label={copy().onThisPage}>
                <h2>{copy().onThisPage}</h2>
                <nav>
                  <ul>
                    <For each={tocHeadings()}>
                      {(h) => (
                        <li data-depth={h.depth}>
                          <a href={`#${h.slug}`} aria-current={activeId() === h.slug ? 'true' : undefined}>
                            {h.text}
                          </a>
                        </li>
                      )}
                    </For>
                  </ul>
                </nav>
              </aside>
            </Show>
          </div>
        </div>
      </article>
    </Page>
  );
}

export default CommunityPostView;
