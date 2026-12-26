// The download button under the command. Until the launcher has a stable
// release, GitHub's releases/latest is a 404, so the button opens the list of
// releases instead; the next build of the site after a stable one links to it.
import type { JSX } from '@solidjs/web';
import { Show } from 'solid-js';
import ActionButton from '../../../src/kit/components/home/ActionButton';
import type { Lang } from '../../../src/kit/locales';
import { releases } from '../../../src/kit/site';

const page = 'https://github.com/nsgo-dev/nsgo-launcher/releases';
const stable = Boolean(releases.launcher);

const words = {
	en: { open: 'Download from GitHub', beta: 'Only a beta is out so far. Take the newest version on that page.' },
	zh: { open: '前往 GitHub 下载', beta: '目前只有测试版，选那一页上最新的版本就好。' },
};

export default function Download(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	return (
		<div class="lnch-download">
			<ActionButton lang={props.lang as Lang} action={{ label: t().open, href: stable ? `${page}/latest` : page }} index={0} />
			<Show when={!stable}>
				<p>{t().beta}</p>
			</Show>
		</div>
	);
}
