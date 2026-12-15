// The hero's picture: a desktop design on the canvas beside the conversation that drew it.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import { shots } from './shots';

export default function AppShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={shots.app}
			alt={{
				en: 'Scenra: a music app’s desktop now playing screen on the canvas, the project’s designs and flows on the left, and the conversation that drew them',
				zh: 'Scenra：画布上是一款音乐应用的桌面端正在播放页，左边是项目的设计和流程，还有画出它们的对话',
			}}
			width={1600}
			height={1000}
			eager
		/>
	);
}
