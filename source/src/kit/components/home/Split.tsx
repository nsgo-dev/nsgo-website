// Words and points on one side; highlighted code or a component on the other.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { codeBlocks } from 'virtual:nsgo-website/code-blocks';
import { codeBlockKey } from '../../code-key';
import type { SplitVariant } from '../../config';
import type { ResolvedItem } from '../../resolve';
import KIcon from '../KIcon';
import SectionHead from './SectionHead';

const COLORS = ['#6366f1', '#14b8a6', '#d97706', '#ec4899'];

export interface SplitProps {
	id?: string;
	eyebrow?: string;
	title: string;
	text?: string;
	variant?: SplitVariant;
	items?: ResolvedItem[];
	code?: { code: string; lang: string };
	band?: boolean;
	reversed?: boolean;
	children?: JSX.Element;
}

export function Split(props: SplitProps): JSX.Element {
	const variant = () => props.variant ?? 'split';
	const isStacked = () => variant() === 'stacked';
	const isPanel = () => variant() === 'panel';
	const codeHtml = createMemo(() => {
		if (!props.code) return undefined;
		return codeBlocks[codeBlockKey(props.code.lang, props.code.code)];
	});

	const renderPoints = () => (
		<Show when={(props.items?.length ?? 0) > 0}>
			<ul class={{ points: true, 'points--row': isStacked() }}>
				<For each={props.items ?? []}>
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
									<h3>{f.title}</h3>
									<p>{f.text}</p>
								</div>
							</li>
						);
					}}
				</For>
			</ul>
		</Show>
	);

	const renderMedia = () => (
		<div class="usage-code">
			<Show when={codeHtml()}>
				{(html) => (
					<div class="home-code-window">
						<div class="home-code-bar" aria-hidden="true">
							<span class="home-code-dots">
								<span />
								<span />
								<span />
							</span>
							<Show when={props.code?.lang}>
								{(lang) => <span class="home-code-lang">{lang()}</span>}
							</Show>
						</div>
						<div innerHTML={html()} />
					</div>
				)}
			</Show>
			{props.children}
		</div>
	);

	return (
		<section
			class={{ section: true, 'section--band': Boolean(props.band) }}
			id={props.id}
			data-variant={variant()}
		>
			<div class="container">
				<Show
					when={!isStacked()}
					fallback={
						<div class="usage-stacked">
							<SectionHead eyebrow={props.eyebrow} title={props.title} text={props.text} />
							<div class="usage-stacked__stage">{renderMedia()}</div>
							{renderPoints()}
						</div>
					}
				>
					<div class={{ 'usage-row': true, 'usage-row--panel': isPanel(), 'is-reversed': Boolean(props.reversed) }}>
						<div class="usage-copy">
							<SectionHead eyebrow={props.eyebrow} title={props.title} text={props.text} left />
							{renderPoints()}
						</div>
						{renderMedia()}
					</div>
				</Show>
			</div>
		</section>
	);
}

export default Split;
