// The hero's picture: Agio's window with a task beside the sidebar's tasks.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import { shots } from './shots';

export default function AppShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={shots.app}
			alt={{
				en: 'Agio’s window: a task with two turns beside the sidebar’s tasks, running ones first',
				zh: 'Agio 的窗口：一个有两个轮次的任务，旁边是侧边栏的任务，进行中的排在最前',
			}}
			width={1600}
			height={1058}
			eager
		/>
	);
}
