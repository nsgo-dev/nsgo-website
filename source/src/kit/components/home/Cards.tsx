// Cards in one strip, each icon beside its title.
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';
import type { CardsVariant } from '../../config';
import type { ResolvedItem } from '../../resolve';
import KIcon from '../KIcon';
import SectionHead from './SectionHead';

const COLORS = ['#3b82f6', '#0ea5e9', '#d97706', '#8b5cf6'];

export interface CardsProps {
	id?: string;
	eyebrow?: string;
	title: string;
	text?: string;
	variant?: CardsVariant;
	items: ResolvedItem[];
	columns?: number;
	band?: boolean;
}

export function Cards(props: CardsProps): JSX.Element {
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
					class={{ platforms: true, [`platforms--${variant()}`]: variant() !== 'grid' }}
					data-count={props.items.length}
					data-columns={props.columns ?? 4}
					style={props.columns ? { '--columns': String(props.columns) } : undefined}
				>
					<For each={props.items}>
						{(p, i) => {
							const tone = () => p.color ?? COLORS[i() % COLORS.length];
							return (
								<li class="platform" style={{ '--item-color': tone() }} data-kubai-trigger="">
									<Show when={p.icon}>
										{(icon) => (
											<span class="platform-icon">
												<KIcon name={icon()} size={24} color={tone()} />
											</span>
										)}
									</Show>
									<div>
										<h3>{p.title}</h3>
										<p>{p.text}</p>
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

export default Cards;
