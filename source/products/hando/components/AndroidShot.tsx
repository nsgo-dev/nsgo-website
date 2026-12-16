// The screens tab of Android.
import type { JSX } from '@solidjs/web';
import Phone from './Phone';

export default function AndroidShot(props: { lang: string }): JSX.Element {
	return (
		<div class="hando-stage hando-stage--phone">
			<Phone lang={props.lang} device="android" />
		</div>
	);
}
