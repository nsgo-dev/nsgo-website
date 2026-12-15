// A finished turn of Agio opened: its thinking, an edit, a command and the answer.
import type { JSX } from '@solidjs/web';
import Screenshot from '../../../src/components/Screenshot';
import { shots } from './shots';

export default function DetailShot(props: { lang: string }): JSX.Element {
	return (
		<Screenshot
			lang={props.lang}
			pictures={shots.detail}
			alt={{
				en: 'An Agio turn opened: thinking, an edit, a command, and a markdown answer',
				zh: '展开的 Agio 轮次：思考、一次编辑、一条命令，以及 Markdown 回答',
			}}
			width={1600}
			height={1058}
			tone="#8b5cf6"
		/>
	);
}
