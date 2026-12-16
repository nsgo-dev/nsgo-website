// The screens tab of iPhone.
import type { JSX } from '@solidjs/web';
import Phone from './Phone';

export default function IphoneShot(props: { lang: string }): JSX.Element {
	return (
		<div class="hando-stage hando-stage--phone">
			<Phone lang={props.lang} device="ios" />
		</div>
	);
}
