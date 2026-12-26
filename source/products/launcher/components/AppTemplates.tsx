// The templates tab of apps.
import type { JSX } from '@solidjs/web';
import { Shot } from './Shot';

const alts = {
	en: 'The app templates of NSGo Launcher, from a blank app to a desktop workspace.',
	zh: 'NSGo 启动器的应用模板，从空白应用到桌面工作台。',
};

export default function AppTemplates(props: { lang: string }): JSX.Element {
	return (
		<div class="app-shot__frame lnch-crop">
			<Shot lang={props.lang} name="templates-app" alt={props.lang === 'zh' ? alts.zh : alts.en} />
		</div>
	);
}
