// Agio's New task, asking which project to work in.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import { shots } from './shots';

export default function NewShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={shots.new}
			alt={{
				en: 'Agio’s New task: the app’s icon over “What should we work on in neorio?” and a centered composer',
				zh: 'Agio 的新建任务：应用图标下是“要在 neorio 中处理什么任务？”和居中的输入框',
			}}
			width={1600}
			height={1058}
			tone="#22a45d"
		/>
	);
}
