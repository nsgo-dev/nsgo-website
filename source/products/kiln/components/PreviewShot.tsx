// kiln-preview showing the pelican example, from the modelview example's screenshots.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import picture from '../assets/preview-pelican.webp';

export default function PreviewShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={{ en: { light: picture, dark: picture } }}
			alt={{
				en: 'The kiln-preview window showing the pelican on its bicycle in 3/4 view, lit, over a grid',
				zh: 'kiln-preview 窗口以 3/4 视角显示骑自行车的鹈鹕，打光并铺着网格',
			}}
			width={1600}
			height={1115}
			tone="#f97316"
		/>
	);
}
