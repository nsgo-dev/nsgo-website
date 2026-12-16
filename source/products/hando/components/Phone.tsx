// A phone's screenshot in a plain bezel, so a screen without its device reads
// as a phone.
import type { JSX } from '@solidjs/web';
import { altOf, type Device, shotOf } from './shots';

export function Phone(props: { lang: string; device: Exclude<Device, 'macos'>; eager?: boolean; class?: string }): JSX.Element {
	const size = () => (props.device === 'ios' ? { width: 720, height: 1565 } : { width: 720, height: 1600 });
	return (
		<figure class={`hando-phone hando-phone--${props.device} ${props.class ?? ''}`}>
			<img
				src={shotOf(props.device, props.lang)}
				alt={altOf(props.device, props.lang)}
				width={size().width}
				height={size().height}
				loading={props.eager ? 'eager' : 'lazy'}
				decoding="async"
			/>
		</figure>
	);
}

export default Phone;
