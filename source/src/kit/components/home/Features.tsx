// Highlights in a grid, each icon above its title.
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import type { FeaturesVariant } from '../../config';
import type { ResolvedItem } from '../../resolve';
import KIcon from '../KIcon';
import SectionHead from './SectionHead';

const COLORS = ['#3b82f6', '#8b5cf6', '#22a45d', '#f59e0b', '#0ea5e9', '#ec4899'];

export interface FeaturesProps {
	id?: string;
	eyebrow?: string;
	title: string;
	text?: string;
	variant?: FeaturesVariant;
	items: ResolvedItem[];
	columns?: number;
	band?: boolean;
}

export function Features(props: FeaturesProps): JSX.Element {
	const variant = () => props.variant ?? 'grid';

	return (
		<section
			class={{ section: true, 'section--band': Boolean(props.band) }}
			id={props.id}
			data-variant={variant()}
		>
			<div class="container">
				<SectionHead eyebrow={props.eyebrow} title={props.title} text={props.text} />
				<ul
					class={{ features: true, [`features--${variant()}`]: variant() !== 'grid' }}
					data-count={props.items.length}
					style={props.columns ? { '--columns': String(props.columns) } : undefined}
				>
					<For each={props.items}>
						{(f, i) => {
							const tone = () => f.color ?? COLORS[i() % COLORS.length];
							return (
								<li class="feature" style={{ '--item-color': tone() }} data-kubai-trigger="">
									<Show when={f.icon}>
										{(icon) => (
											<span class="feature-icon">
												<KIcon name={icon()} size={24} color={tone()} />
											</span>
										)}
									</Show>
									<div class="feature-copy">
										<h3>{f.title}</h3>
										<p>{f.text}</p>
									</div>
								</li>
							);
						}}
					</For>
				</ul>
			</div>
		</section>
	);
}

export default Features;
