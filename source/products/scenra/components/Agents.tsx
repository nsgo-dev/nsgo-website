// The coding agents Scenra's assistant runs, from its README.
import type { JSX } from '@solidjs/web';
import NameStrip from '../../../src/components/NameStrip';

const names = ['Claude Code', 'Codex', 'pi', 'CodeBuddy Code'];

export default function Agents(props: { lang: string }): JSX.Element {
	return (
		<NameStrip
			lang={props.lang}
			words={{
				en: { title: 'Drawn by the coding agent you already use', names, note: 'run with your own sign-ins, through Agio' },
				zh: { title: '由你已经在用的编程智能体来画', names, note: '通过 Agio，用你自己的登录状态运行' },
			}}
		/>
	);
}
