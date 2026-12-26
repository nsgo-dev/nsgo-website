// How to get Weft: what v0.1.2 has for each system, the command line's install
// script, and what has to be built from source. The table lists the release's
// assets; nsgo-terminal's README already lists those of the next one.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { SiteLink } from '../../../src/kit/components/Link';
import ActionButton from '../../../src/kit/components/home/ActionButton';
import SectionHead from '../../../src/kit/components/home/SectionHead';
import type { Lang } from '../../../src/kit/locales';
import { hrefIn } from '../../../src/kit/site';

const release = 'https://github.com/nsgo-dev/nsgo-terminal/releases/latest';
const script = 'curl -fsSL https://raw.githubusercontent.com/nsgo-dev/nsgo-terminal/main/scripts/install.sh | sh';

const words = {
	en: {
		eyebrow: 'Get Weft',
		title: 'The app, and the command that keeps sessions running',
		app: 'Desktop app',
		downloads: [
			{ name: 'macOS', text: 'Disk image for Apple silicon or Intel' },
			{ name: 'Windows', text: 'Installer for x64 or arm64' },
			{ name: 'Linux', text: 'AppImage, Debian or Arch package for x64 or arm64' },
		],
		open: 'Downloads on GitHub',
		cli: 'Command line',
		why: 'Install this too. With it, the app leaves your sessions to a server in the background. Without it, they end when the app does.',
		platforms: 'For macOS and Linux. The release has a zip of the command for Windows x64.',
		copy: 'Copy the command',
		copied: 'Copied',
		source: 'Phone and web',
		sourceText: 'v0.1.2 has no package for iOS, Android or the web. Their apps are in the same repository. For the web app, start the server with --allow-origin and the address you serve it from.',
		sourceLink: 'Build them from source',
	},
	zh: {
		eyebrow: '安装',
		title: '装上应用，再装上让会话持续运行的命令',
		app: '桌面应用',
		downloads: [
			{ name: 'macOS', text: '磁盘映像，支持 Apple 芯片和 Intel' },
			{ name: 'Windows', text: '安装程序，支持 x64 和 arm64' },
			{ name: 'Linux', text: 'AppImage、Debian 或 Arch 软件包，支持 x64 和 arm64' },
		],
		open: '前往 GitHub 下载',
		cli: '命令行',
		why: '这个也要装。有了它，应用会把会话交给后台的服务端；没有它，会话会随应用一起结束。',
		platforms: '适用于 macOS 和 Linux。Windows x64 可以从发布页下载 zip。',
		copy: '复制命令',
		copied: '已复制',
		source: '手机与网页',
		sourceText: 'v0.1.2 没有 iOS、Android 和网页版的安装包，它们的应用在同一个仓库里。使用网页版时，启动服务端要用 --allow-origin 写明网页所在的地址。',
		sourceLink: '从源码构建',
	},
};

export default function Install(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	return (
		<section class="section" id="get">
			<div class="container">
				<SectionHead eyebrow={t().eyebrow} title={t().title} />
				<div class="weft-get">
					<section>
						<h3>{t().app}</h3>
						<ul>
							<For each={t().downloads}>
								{(d) => (
									<li>
										<strong>{d.name}</strong>
										<span>{d.text}</span>
									</li>
								)}
							</For>
						</ul>
						<ActionButton lang={props.lang as Lang} action={{ label: t().open, href: release }} index={0} />
					</section>
					<section>
						<h3>{t().cli}</h3>
						<p class="weft-get__why">{t().why}</p>
						<div class="weft-get__command">
							<code>{script}</code>
							<button type="button" title={t().copy} aria-label={t().copy} data-copy-code={script} data-copied-label={t().copied}>
								<svg viewBox="0 0 16 16" aria-hidden="true">
									<rect x="5.5" y="5.5" width="8" height="8" rx="2" />
									<path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" />
								</svg>
							</button>
						</div>
						<p>{t().platforms}</p>
					</section>
				</div>
				<p class="weft-get__source">
					<strong>{t().source}</strong>
					<span>
						{t().sourceText} <SiteLink href={hrefIn('docs/quick-start/', props.lang as Lang, 'weft').href}>{t().sourceLink}</SiteLink>
					</span>
				</p>
			</div>
		</section>
	);
}
