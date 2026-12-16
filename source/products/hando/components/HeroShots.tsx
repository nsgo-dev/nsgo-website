// The hero's picture: Hando's window on macOS with the iPhone app over its
// corner, the same nearby devices on both.
import type { JSX } from '@solidjs/web';
import Mac from './Mac';
import Phone from './Phone';

export default function HeroShots(props: { lang: string }): JSX.Element {
	return (
		<div class="hando-hero">
			<Mac lang={props.lang} eager class="hando-hero__mac" />
			<Phone lang={props.lang} device="ios" eager class="hando-hero__phone" />
		</div>
	);
}
