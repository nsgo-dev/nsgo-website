// Words and points on one side; highlighted code or a component on the other.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { codeBlocks } from 'virtual:nsgo-website/code-blocks';
import { codeBlockKey } from '../../code-key';
import type { ResolvedItem } from '../../resolve';
import KIcon from '../KIcon';
import SectionHead from './SectionHead';

const COLORS = ['#6366f1', '#14b8a6', '#d97706', '#ec4899'];

export interface SplitProps {
	id?: string;
	eyebrow?: string;
	title: string;
	text?: string;
	items?: ResolvedItem[];
	code?: { code: string; lang: string };
	children?: JSX.Element;
}

export function Split(props: SplitProps): JSX.Element {
	const codeHtml = createMemo(() => {
		if (!props.code) return undefined;
		return codeBlocks[codeBlockKey(props.code.lang, props.code.code)];
	});

	return (
		<section class="section" id={props.id}>
			<div class="container usage-row">
				<div class="usage-copy">
					<SectionHead eyebrow={props.eyebrow} title={props.title} text={props.text} left />
					<Show when={(props.items?.length ?? 0) > 0}>
						<ul class="points">
							<For each={props.items ?? []}>
								{(f, i) => (
									<li class="point" data-kubai-trigger="">
										<Show when={f.icon}>
											{(icon) => (
												<span class="point-icon">
													<KIcon name={icon()} size={22} color={f.color ?? COLORS[i() % COLORS.length]} />
												</span>
											)}
										</Show>
										<div>
											<h3>{f.title}</h3>
											<p>{f.text}</p>
										</div>
									</li>
								)}
							</For>
						</ul>
					</Show>
				</div>
				<div class="usage-code">
					<Show when={codeHtml()}>{(html) => <div innerHTML={html()} />}</Show>
					{props.children}
				</div>
			</div>
		</section>
	);
}

export default Split;
