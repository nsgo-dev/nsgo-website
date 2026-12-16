// The screens tab of macOS.
import type { JSX } from '@solidjs/web';
import Mac from './Mac';

export default function MacShot(props: { lang: string }): JSX.Element {
	return (
		<div class="hando-stage">
			<Mac lang={props.lang} />
		</div>
	);
}
