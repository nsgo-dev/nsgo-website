// The closing card: logo, title, words, and buttons over AsciiField.
import type { JSX } from '@solidjs/web';
import { createMemo, For, Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import nsgoLogo from '../../assets/nsgo.svg?url';
import type { Lang } from '../../config';
import type { ResolvedAction } from '../../resolve';
import AsciiField from '../AsciiField';
import ActionButton from './ActionButton';

export interface EndProps {
	lang: Lang;
	id?: string;
	eyebrow?: string;
	title: string;
	text?: string;
	logo?: string;
	actions?: ResolvedAction[];
}

export function End(props: EndProps): JSX.Element {
	const src = createMemo(() =>
		props.logo === 'nsgo' ? nsgoLogo : props.logo ? images[props.logo] : undefined,
	);
	const isIcon = createMemo(() => Boolean(props.logo && /\.(png|webp|jpg|jpeg)$/i.test(props.logo)));
	const phrases = createMemo(() => props.title.split(/(?<=[，、])/));

	return (
		<section class="section end" id={props.id}>
			<div class="container">
				<div class="end-card">
					<AsciiField />
					<Show when={src()}>
						{(url) => <img class={isIcon() ? 'end-logo end-logo--icon' : 'end-logo'} src={url()} alt="" width={64} height={64} />}
					</Show>
					<Show when={props.eyebrow}>{(eyebrow) => <p class="eyebrow">{eyebrow()}</p>}</Show>
					<h2>
						<For each={phrases()}>{(p) => <span class="phrase">{p}</span>}</For>
					</h2>
					<Show when={props.text}>{(text) => <p>{text()}</p>}</Show>
					<Show when={(props.actions?.length ?? 0) > 0}>
						<div class="cta center">
							<For each={props.actions ?? []}>
								{(action, index) => <ActionButton lang={props.lang} action={action} index={index()} />}
							</For>
						</div>
					</Show>
				</div>
			</div>
		</section>
	);
}

export default End;
