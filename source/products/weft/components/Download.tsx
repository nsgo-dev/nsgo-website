// How to get Weft: what v0.1.2 has for each system, the command line's install
// script, and what has to be built from source.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { SiteLink } from '../../../src/kit/components/Link';
import ActionButton from '../../../src/kit/components/home/ActionButton';
import type { Lang } from '../../../src/kit/locales';
import { hrefIn } from '../../../src/kit/site';

const release = 'https://github.com/nsgo-dev/nsgo-terminal/releases/latest';
const script = 'curl -fsSL https://raw.githubusercontent.com/nsgo-dev/nsgo-terminal/main/scripts/install.sh | sh';

const words = {
	en: {
		title: ['Start something long.', 'Then close the window.'],
		app: 'Desktop app',
		systems: [
			['macOS', 'Apple silicon, Intel'],
			['Windows', 'x64, arm64'],
			['Linux', 'AppImage, Debian, Arch · x64, arm64'],
		],
		other: 'Phone and web',
		source: 'Build from source',
		open: 'Download from GitHub',
		cli: 'Command line',
		why: 'With it, the app hands your sessions to a server in the background. Without it, they end when the app does.',
		platforms: 'For macOS and Linux. For Windows x64, the release has a zip.',
		copy: 'Copy the command',
		copied: 'Copied',
	},
	zh: {
		title: ['跑个耗时的任务，', '然后关掉窗口。'],
		app: '桌面应用',
		systems: [
			['macOS', 'Apple 芯片、Intel'],
			['Windows', 'x64、arm64'],
			['Linux', 'AppImage、Debian、Arch · x64、arm64'],
		],
		other: '手机与网页',
		source: '从源码构建',
		open: '前往 GitHub 下载',
		cli: '命令行',
		why: '有了它，会话交给后台的服务端；没有它，会话会随应用一起结束。',
		platforms: '适用于 macOS 和 Linux。Windows x64 从发布页下载 zip。',
		copy: '复制命令',
		copied: '已复制',
	},
};

export default function Download(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	return (
		<section class="weft-get" id="get">
			<div class="container">
				<h2>
					<span>{t().title[0]}</span> <span>{t().title[1]}</span>
				</h2>
				<div class="weft-get__row">
					<section>
						<h3>{t().app}</h3>
						<dl>
							<For each={t().systems}>
								{([name, kinds]) => (
									<div>
										<dt>{name}</dt>
										<dd>{kinds}</dd>
									</div>
								)}
							</For>
							<div>
								<dt>{t().other}</dt>
								<dd>
									<SiteLink href={hrefIn('docs/quick-start/', props.lang as Lang, 'weft').href}>{t().source}</SiteLink>
								</dd>
							</div>
						</dl>
						<ActionButton lang={props.lang as Lang} action={{ label: t().open, href: release }} index={0} />
					</section>
					<section>
						<h3>{t().cli}</h3>
						<p>{t().why}</p>
						<div class="expressive-code weft-command">
							<code>{script}</code>
							<div class="copy">
								<button type="button" title={t().copy} aria-label={t().copy} data-copy-code={script} data-copied-label={t().copied} />
							</div>
						</div>
						<p>{t().platforms}</p>
					</section>
				</div>
			</div>
		</section>
	);
}
