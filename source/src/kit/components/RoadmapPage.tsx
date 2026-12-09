// The roadmap page: stages, areas, tasks, subtasks, PRs, and blockers from build-time GitHub data.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import type { Lang } from '../config';
import { KitIcon } from '../icons';
import type { Progress, Roadmap } from '../roadmap';
import { roadmap as buildRoadmap, site } from '../site';
import { SiteLink } from './Link';
import Page from './Page';

const percent = (p: Progress) => (p.total ? Math.round((p.done / p.total) * 100) : 0);

export function RoadmapPage(props: { lang: Lang; data?: Roadmap }): JSX.Element {
	const s = createMemo(() => site[props.lang]);
	const rmConfig = createMemo(() => {
		const res = s().roadmap;
		if (!res) throw new Error('nsgo-website: RoadmapPage needs the roadmap setting');
		return res;
	});
	const data = createMemo<Roadmap>(() => props.data ?? buildRoadmap ?? { status: 'unavailable', reason: 'no roadmap data' });
	const r = () => s().t.roadmap;

	const formattedDate = createMemo(() => {
		const d = data();
		return d.status === 'ok'
			? new Date(d.fetchedAt).toLocaleDateString(s().locale.tag, {
					year: 'numeric',
					month: 'short',
					day: 'numeric',
					timeZone: 'UTC',
				})
			: '';
	});

	return (
		<Page lang={props.lang} title={r().title} description={rmConfig().description}>
			<div class="roadmap container">
				<h1 id="_top" class="sr-only">
					{r().title}
				</h1>
				<Show
					when={data().status === 'ok'}
					fallback={
						<p class="rm-notice" role="status">
							{r().unavailable[0]}
							{data().status !== 'ok' ? (data() as { reason: string }).reason : ''}
							{r().unavailable[1]}
							<SiteLink href={rmConfig().url} external>
								{rmConfig().ref}
							</SiteLink>
							{r().unavailable[2]}
						</p>
					}
				>
					{(() => {
						const ok = () => data() as Extract<Roadmap, { status: 'ok' }>;
						return (
							<>
								<For each={ok().stages}>
									{(stage, i) => (
										<section class="rm-stage" aria-labelledby={`stage-${i() + 1}`}>
											<header class="rm-stage-head">
												<h2 id={`stage-${i() + 1}`}>
													<span class="rm-eyebrow">{r().stage(i() + 1)}</span>
													<span lang="en">{stage.title}</span>
													<SiteLink class="rm-ref" href={stage.url} external>
														{stage.ref}
													</SiteLink>
												</h2>
												<p
													class="rm-ring"
													style={{ '--p': String(percent(stage.progress)) }}
													data-full={percent(stage.progress) === 100 ? '' : undefined}
												>
													<span class="sr-only">{r().progress(stage.progress.done, stage.progress.total)}</span>
													<span aria-hidden="true">{percent(stage.progress)}%</span>
												</p>
											</header>
											<div class="rm-areas">
												<For each={stage.areas}>
													{(area) => (
														<section class="rm-area" aria-label={area.name || s().t.other}>
															<h3>
																<span lang={area.name ? 'en' : undefined}>{area.name || s().t.other}</span>
																<span class="rm-area-count">
																	<span class="sr-only">{r().progress(area.progress.done, area.progress.total)}</span>
																	<span aria-hidden="true">
																		{area.progress.done}/{area.progress.total}
																	</span>
																</span>
															</h3>
															<ul class="rm-tree">
																<For each={area.tasks}>
																	{(task) => {
																		const subDone = () => task.subtasks.filter((sub) => sub.state === 'closed').length;
																		return (
																			<li class="rm-task" data-status={task.status}>
																				<div class="rm-row">
																					<span class="rm-icon" role="img" aria-label={r().status[task.status]}>
																						<Show when={task.status === 'done'}>
																							<KitIcon name="approve-check" size="0.625rem" />
																						</Show>
																					</span>
																					<SiteLink class="rm-title" href={task.url} external lang="en">
																						<span class="rm-ref">{task.ref}</span> {task.name}
																					</SiteLink>
																					<Show
																						when={
																							task.subtasks.length > 0 ||
																							task.pulls.length > 0 ||
																							task.status === 'review' ||
																							task.status === 'progress'
																						}
																					>
																						<span class="rm-tags">
																							<Show when={task.subtasks.length > 0}>
																								<span class="rm-sub-count">
																									<span class="sr-only">{r().subtasks(subDone(), task.subtasks.length)}</span>
																									<span aria-hidden="true">
																										{subDone()}/{task.subtasks.length}
																									</span>
																								</span>
																							</Show>
																							<For each={task.pulls}>
																								{(p) => (
																									<SiteLink
																										class="rm-pull"
																										data-state={p.state}
																										href={p.url}
																										external
																										title={r().pull[p.state]}
																										aria-label={`#${p.number} ${r().pull[p.state]}`}
																									>
																										<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
																											<circle cx="4" cy="3.5" r="1.75" />
																											<circle cx="4" cy="12.5" r="1.75" />
																											<circle cx="12" cy="12.5" r="1.75" />
																											<path d="M4 5.25v5.5M12 10.75V6.5a2 2 0 0 0-2-2H7.5m1.5-1.75L7.25 4.5 9 6.25" />
																										</svg>
																										#{p.number}
																									</SiteLink>
																								)}
																							</For>
																							<Show when={task.status === 'review' || task.status === 'progress'}>
																								<span class="rm-status">{r().status[task.status]}</span>
																							</Show>
																						</span>
																					</Show>
																				</div>
																				<Show when={task.waitsFor.length > 0}>
																					<ul class="rm-waits" aria-label={r().waitsFor}>
																						<For each={task.waitsFor}>
																							{(w) => (
																								<li>
																									<span
																										class="rm-dot"
																										data-state={w.state}
																										role="img"
																										aria-label={`${r().waitsFor}: ${w.state === 'closed' ? r().closed : r().open}`}
																									/>
																									<SiteLink href={w.url} external lang="en" title={w.title}>
																										<span class="rm-ref">{w.ref}</span> {w.title}
																									</SiteLink>
																								</li>
																							)}
																						</For>
																					</ul>
																				</Show>
																				<Show when={task.subtasks.length > 0}>
																					<ul class="rm-subtasks">
																						<For each={task.subtasks}>
																							{(sub) => (
																								<li data-state={sub.state}>
																									<span
																										class="rm-sub-icon"
																										role="img"
																										aria-label={sub.state === 'closed' ? r().closed : r().open}
																									>
																										<Show when={sub.state === 'closed'}>
																											<KitIcon name="approve-check" size="0.5rem" />
																										</Show>
																									</span>
																									<SiteLink href={sub.url} external lang="en">
																										<span class="rm-ref">{sub.ref}</span> {sub.title}
																									</SiteLink>
																								</li>
																							)}
																						</For>
																					</ul>
																				</Show>
																			</li>
																		);
																	}}
																</For>
															</ul>
														</section>
													)}
												</For>
											</div>
										</section>
									)}
								</For>
								<p class="rm-source">
									{r().asOf}
									<time datetime={ok().fetchedAt}>{formattedDate()}</time>
									<span aria-hidden="true">·</span>
									<SiteLink href={rmConfig().url} external>
										{rmConfig().ref}
										<KitIcon name="external" size="0.7rem" class="external" />
									</SiteLink>
								</p>
							</>
						);
					})()}
				</Show>
			</div>
		</Page>
	);
}

export default RoadmapPage;
