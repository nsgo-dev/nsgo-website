// A sponsor's logo or avatar, with its dark-theme logo in its place when it has one.
import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import { images } from 'virtual:nsgo-website/assets';
import type { ResolvedSponsor } from '../../resolve';

export interface SponsorImageProps {
	sponsor: ResolvedSponsor;
	height: number;
	decorative?: boolean;
}

export function SponsorImage(props: SponsorImageProps): JSX.Element {
	const light = () => (props.sponsor.image ? images[props.sponsor.image] : undefined);
	const dark = () => (props.sponsor.imageDark ? images[props.sponsor.imageDark] : undefined);
	const alt = () => (props.decorative ? '' : props.sponsor.name);

	return (
		<>
			<Show when={light()}>
				{(src) => (
					<img
						class={{ 'sponsor-image': true, 'theme-light': Boolean(dark()) }}
						src={src()}
						alt={alt()}
						height={props.height}
					/>
				)}
			</Show>
			<Show when={dark()}>
				{(src) => <img class="sponsor-image theme-dark" src={src()} alt={alt()} height={props.height} />}
			</Show>
		</>
	);
}

export default SponsorImage;
