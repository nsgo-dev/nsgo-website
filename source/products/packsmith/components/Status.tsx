// The end of the page: how far Packsmith is, how to get it all the same, and
// whose the addons and the game are.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { SiteLink } from '../../../src/kit/components/Link';
import ActionButton from '../../../src/kit/components/home/ActionButton';
import SectionHead from '../../../src/kit/components/home/SectionHead';
import type { Lang } from '../../../src/kit/locales';
import { hrefIn } from '../../../src/kit/site';

const repo = 'https://github.com/nsgo-dev/packsmith';

const words = {
	en: {
		title: 'Where Packsmith stands today',
		facts: [
			{ title: 'There is no release yet', text: 'You cannot download the app. For now you build it from source, with a terminal and a few commands.' },
			{ title: 'Windows is untested', text: 'Packsmith is developed and tested on macOS. The Windows version builds, but has not been run on Windows.' },
			{ title: 'So are the packs', text: 'They have not been tried in the game yet. If one does not work well, please say so on GitHub.' },
		],
		get: 'How to build it',
		touches: 'What it changes on your computer',
		authors: 'Addons belong to their authors. Packsmith does not host or redistribute them: it downloads them from their authors’ GitHub releases, and ElvUI from tukui.org.',
		fan: 'Packsmith is a fan project. It is not affiliated with or endorsed by Blizzard Entertainment. World of Warcraft is a trademark of Blizzard Entertainment, Inc.',
	},
	zh: {
		title: 'Packsmith 目前的状态',
		facts: [
			{ title: '还没有正式版本', text: '目前没有可下载的安装包，需要用终端和几条命令，从源码自己构建。' },
			{ title: 'Windows 版没有实测', text: 'Packsmith 在 macOS 上开发和测试。Windows 版可以构建，但还没有在 Windows 上运行过。' },
			{ title: '整合包没有进游戏试过', text: '整合包还没有进游戏试用。如果哪个不好用，请到 GitHub 告诉我们。' },
		],
		get: '怎么构建',
		touches: '它会改动电脑上的什么',
		authors: '插件属于各自的作者。Packsmith 不存放也不转发插件，都从作者的 GitHub 发布页下载，ElvUI 从 tukui.org 下载。',
		fan: 'Packsmith 是玩家自制的项目，与暴雪娱乐没有关联，也未获其认可。“魔兽世界”是 Blizzard Entertainment, Inc. 的商标。',
	},
};

export default function Status(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	const lang = () => props.lang as Lang;
	return (
		<section class="section ps-status" id="status">
			<div class="container">
				<SectionHead left title={t().title} />
				<ul class="ps-facts">
					<For each={t().facts}>
						{(f) => (
							<li>
								<h3>{f.title}</h3>
								<p>{f.text}</p>
							</li>
						)}
					</For>
				</ul>
				<div class="ps-get">
					<ActionButton lang={lang()} action={{ label: t().get, href: 'docs/install/' }} index={0} />
					<ActionButton lang={lang()} action={{ label: 'GitHub', href: repo, icon: 'github' }} index={1} />
					<SiteLink href={hrefIn('docs/game-folder/', lang(), 'packsmith').href}>{t().touches}</SiteLink>
				</div>
				<div class="ps-legal">
					<p>{t().authors}</p>
					<p>{t().fan}</p>
				</div>
			</div>
		</section>
	);
}
