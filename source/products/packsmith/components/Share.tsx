// A pack as a code to send, and the game's font. The codes are what the app's
// Copy Share Code gives for its Healer pack, made with internal/packs of
// nsgo-dev/packsmith; the fonts are those of its internal/catalog/fonts.go.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { packs } from '../packs';
import Book from './Book';

const healer = packs.find((p) => p.id === 'healer')!;

const words = {
	en: {
		title: 'Send your setup in a chat message',
		text: 'Save your own addons as a pack and copy it as a code. Whoever pastes it sees the list, unticks what they do not want, and gets the newest version of each addon from its author.',
		code: 'PSM1:aJlRErDAZvtMyDESwiAUBNC7bJ1GS07gHRwL5G9wR6D4EC0yubuFzmD53o6eHqwR4bSgxUoEXBgLHQvYhosd4bpDhoDssjOO5cdUlJ60Gca0edeLs-7bujqrmtH_Vvmt3GcUjVH4vdvxGQA',
		from: 'The Healer pack, as a code',
		copy: 'Copy',
		copied: 'Copied',
		safe: 'A code only names addons. It holds no files, no settings and nothing about your computer.',
		font: 'A new font for the whole game',
		fontText: 'Pick one of five free fonts drawn for Chinese, with Latin letters too, or use a .ttf or .otf file of your own. Restart the game to see it, and go back to the built-in font whenever you like.',
		fonts: ['LXGW WenKai', 'LXGW Neo XiHei', 'LXGW ZhenKai', 'Yozai', 'Xiaolai'],
	},
	zh: {
		title: '一条消息，发给朋友',
		text: '把自己的插件存成整合包，复制成一段分享码。对方粘贴后会看到插件列表，去掉不想要的，再从作者那里装上每个插件的最新版本。',
		code: 'PSM1:wBKj1CRUx29MyLERAiEQBdBefkyiIa04Bif7D3cEgoXT4IY2tA9T-9E2DHSGC99bUcOZeYLfOZQpEx7v5-tzf8CBpZmywh9WqMAjmsoe3f0ZkoYLZYQwLFb1ylGnZZ6NWYvQNqvxprGOSNpa4u-O_TsA',
		from: '“治疗”整合包的分享码',
		copy: '复制',
		copied: '已复制',
		safe: '分享码只写明有哪些插件，不含文件和设置，也没有你电脑上的任何信息。',
		font: '给整个游戏换字体',
		fontText: '五款免费中文字体任选，也可以用自己的 .ttf 或 .otf 文件。重启游戏后生效，想换回游戏自带的字体随时都行。',
		fonts: ['霞鹜文楷', '霞鹜新晰黑', '霞鹜臻楷', '悠哉字体', '小赖字体'],
	},
};

export default function Share(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];
	return (
		<section class="section" id="share">
			<div class="container ps-extras">
				<div class="ps-share">
					<h2>{t().title}</h2>
					<p>{t().text}</p>
					<div class="ps-code">
						<Book pack={healer} lang={lang()} />
						<div>
							<span>{t().from}</span>
							<code>{t().code}</code>
						</div>
						<button type="button" data-copy-code={t().code} data-copied-label={t().copied}>
							{t().copy}
						</button>
					</div>
					<p class="ps-note">{t().safe}</p>
				</div>
				<div class="ps-font">
					<h2>{t().font}</h2>
					<p>{t().fontText}</p>
					<ul>
						<For each={t().fonts}>{(f) => <li>{f}</li>}</For>
					</ul>
				</div>
			</div>
		</section>
	);
}
