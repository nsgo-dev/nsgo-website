// The agents Agio runs, from its README.
import type { JSX } from '@solidjs/web';
import NameStrip from '../../../src/components/NameStrip';

const names = ['pi', 'Codex', 'Claude Code', 'OpenCode', 'Grok Build', 'Antigravity', 'Kiro', 'Muse Code', 'fx', 'CodeBuddy Code'];

export default function Agents(props: { lang: string }): JSX.Element {
	return (
		<NameStrip
			lang={props.lang}
			words={{
				en: { title: 'Works with the agents you already use', names, note: 'and any Agent Client Protocol CLI' },
				zh: { title: '接上你已经在用的智能体', names, note: '以及任何 Agent Client Protocol CLI' },
			}}
		/>
	);
}
