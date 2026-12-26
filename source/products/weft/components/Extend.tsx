// Two ways to make it one's own: the Lua configuration and the Go packages.
import type { JSX } from '@solidjs/web';
import { SiteLink } from '../../../src/kit/components/Link';
import type { Lang } from '../../../src/kit/locales';
import { hrefIn } from '../../../src/kit/site';
import * as app from '../code/app.go?highlight';
import * as luaEn from '../code/init.en.lua?highlight';
import * as luaZh from '../code/init.zh.lua?highlight';
import { Code } from './Code';

const words = {
	en: {
		lua: 'Change it in Lua',
		luaText: 'Settings, keys and commands live in one init.lua. Reload it and they apply, with every session left running. Settings from Ghostty, Kitty and Alacritty can be imported.',
		luaLink: 'Configuration',
		go: 'Build your own in Go',
		goText: 'A few lines make a complete terminal under your name, without cgo. Or put only the workspace in your NSGo app. These packages are on the main branch, not in v0.1.2.',
		goLink: 'Embedding guide',
	},
	zh: {
		lua: '用 Lua 改它',
		luaText: '设置、按键和命令都在一个 init.lua 里，重新加载就生效，会话照常运行。Ghostty、Kitty 和 Alacritty 的设置可以直接导入。',
		luaLink: '配置指南',
		go: '用 Go 做一个自己的',
		goText: '几行代码就是一个署你名字的完整终端，不依赖 cgo。也可以只把工作区嵌进你的 NSGo 应用。这些包目前只在 main 分支上，v0.1.2 还没有。',
		goLink: '嵌入指南',
	},
};

export default function Extend(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	const lua = () => (props.lang === 'zh' ? luaZh : luaEn);
	const href = (page: string) => hrefIn(page, props.lang as Lang, 'weft').href;
	return (
		<section class="weft-extend" id="extend">
			<div class="container weft-extend__row">
				<section>
					<h2>{t().lua}</h2>
					<p>{t().luaText}</p>
					<Code lang={props.lang} code={lua().code} html={lua().html} />
					<SiteLink href={href('docs/config/')}>{t().luaLink}</SiteLink>
				</section>
				<section>
					<h2>{t().go}</h2>
					<p>{t().goText}</p>
					<Code lang={props.lang} code={app.code} html={app.html} />
					<SiteLink href={href('docs/embed/')}>{t().goLink}</SiteLink>
				</section>
			</div>
		</section>
	);
}
