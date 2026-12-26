// The templates tab of games.
import type { JSX } from '@solidjs/web';
import { Shot } from './Shot';

const alts = {
	en: 'The game templates of NSGo Launcher, among them a platformer and a dungeon crawler.',
	zh: 'NSGo 启动器的游戏模板，有平台跳跃，也有地牢探险。',
};

export default function GameTemplates(props: { lang: string }): JSX.Element {
	return (
		<div class="app-shot__frame lnch-crop">
			<Shot lang={props.lang} name="templates" alt={props.lang === 'zh' ? alts.zh : alts.en} />
		</div>
	);
}
