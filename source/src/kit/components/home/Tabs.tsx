// Interactive tabbed workbench switching between code examples, visuals and points.
import { Dynamic, type JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { components } from 'virtual:nsgo-website/assets';
import { codeBlocks } from 'virtual:nsgo-website/code-blocks';
import { codeBlockKey } from '../../code-key';
import type { Lang } from '../../config';
import type { ResolvedItem } from '../../resolve';
import KIcon from '../KIcon';
import SectionHead from './SectionHead';

const COLORS = ['#ea580c', '#8b5cf6', '#14b8a6', '#3b82f6'];

export interface ResolvedTab {
	label: string;
	title: string;
	text?: string;
	items?: ResolvedItem[];
	code?: { code: string; lang: string };
	component?: string;
}

export interface TabsProps {
	lang: Lang;
	id?: string;
	eyebrow?: string;
	title: string;
	text?: string;
	tabs: ResolvedTab[];
	band?: boolean;
}

export function Tabs(props: TabsProps): JSX.Element {
	const [active, setActive] = createSignal(0);
	const current = createMemo(() => props.tabs[active()] ?? props.tabs[0]);
	const codeHtml = createMemo(() => {
		const code = current()?.code;
		if (!code) return undefined;
		return codeBlocks[codeBlockKey(code.lang, code.code)];
	});
	const comp = createMemo(() => {
		const mod = current()?.component;
		return mod ? components[mod] : undefined;
	});

	return (
		<section class={{ section: true, 'section--band': Boolean(props.band) }} id={props.id}>
			<div class="container">
				<SectionHead eyebrow={props.eyebrow} title={props.title} text={props.text} />
				<div class="home-tabs">
					<div class="home-tabs__nav" role="tablist">
						<For each={props.tabs}>
							{(tab, index) => (
								<button
									type="button"
									role="tab"
									class={{ 'home-tabs__tab': true, 'is-active': active() === index() }}
									aria-selected={active() === index() ? 'true' : 'false'}
									onClick={() => setActive(index())}
								>
									{tab.label}
								</button>
							)}
						</For>
					</div>
					<Show when={current()}>
						{(tab) => (
							<div class="home-tabs__panel" role="tabpanel">
								<div class="home-tabs__copy">
									<h3>{tab().title}</h3>
									<Show when={tab().text}>{(text) => <p class="home-tabs__lead">{text()}</p>}</Show>
									<Show when={(tab().items?.length ?? 0) > 0}>
										<ul class="points">
											<For each={tab().items ?? []}>
												{(f, i) => {
													const tone = () => f.color ?? COLORS[i() % COLORS.length];
													return (
														<li class="point" style={{ '--item-color': tone() }} data-kubai-trigger="">
															<Show when={f.icon}>
																{(icon) => (
																	<span class="point-icon">
																		<KIcon name={icon()} size={20} color={tone()} />
																	</span>
																)}
															</Show>
															<div>
																<h4>{f.title}</h4>
																<p>{f.text}</p>
															</div>
														</li>
													);
												}}
											</For>
										</ul>
									</Show>
								</div>
								<div class="home-tabs__media">
									<Show when={codeHtml()}>
										{(html) => (
											<div class="home-code-window">
												<div class="home-code-bar" aria-hidden="true">
													<span class="home-code-dots">
														<span />
														<span />
														<span />
													</span>
													<Show when={tab().code?.lang}>
														{(lang) => <span class="home-code-lang">{lang()}</span>}
													</Show>
												</div>
												<div innerHTML={html()} />
											</div>
										)}
									</Show>
									<Show when={comp()}>
										{(Comp) => <Dynamic component={Comp()} lang={props.lang} />}
									</Show>
								</div>
							</div>
						)}
					</Show>
				</div>
			</div>
		</section>
	);
}

export default Tabs;
