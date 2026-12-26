// The app itself: one window whose picture the reader changes with the three
// captions below it, from the shelf to a pack's page to the library.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';
import Screenshot from '../../../src/components/Screenshot';
import SectionHead from '../../../src/kit/components/home/SectionHead';
import { shots } from './shots';

const ids = ['home', 'pack', 'library'] as const;

const words = {
	en: {
		title: 'One button, and the whole set goes in',
		text: 'Open a pack and press Install Pack. Packsmith gets every addon from its author, along with anything it needs to run. Is the game open? Type /reload, and it says so if a restart is needed instead.',
		tabs: 'Pages of the app',
		home: { title: 'Choose a pack', text: 'The ready-made packs share a shelf with the ones you save or import.', alt: 'The Packs page of Packsmith, with the pack in use above the shelf of packs' },
		pack: { title: 'See what changes first', text: 'Its page lists every addon in the pack, and which of yours a switch would turn off.', alt: 'The page of the Damage pack, listing its addons and what switching to it turns off' },
		library: { title: 'Or take just one addon', text: 'The library has 223 of them in 16 categories. Add others from GitHub or a zip file.', alt: 'The library of Packsmith, showing addons for action bars' },
	},
	zh: {
		title: '点一下，整套装好',
		text: '打开一个整合包，点“安装整套”。Packsmith 会从作者那里下载每个插件，连同它们依赖的插件一起装上。游戏正开着？输入 /reload 就行，需要重启时它会告诉你。',
		tabs: '应用的页面',
		home: { title: '挑一套', text: '现成的整合包，和你自己保存、导入的，都摆在同一个书架上。', alt: 'Packsmith 的整合包页，上方是正在使用的整合包，下方是书架' },
		pack: { title: '先看清会改什么', text: '整合包的页面列出每个插件，也列出换过去会关闭你的哪些插件。', alt: '“输出”整合包的页面，列出其中的插件和换成这套会关闭的插件' },
		library: { title: '也可以只装一个', text: '插件库里有 223 个插件，分成 16 类。没有的，可以从 GitHub 或 zip 文件添加。', alt: 'Packsmith 的插件库，正在显示动作条插件' },
	},
};

export default function Tour(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	const [shown, setShown] = createSignal<(typeof ids)[number]>('home');

	let root: HTMLElement | undefined;
	const onKeyDown = (e: KeyboardEvent) => {
		const at = ids.indexOf(shown());
		const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at + 2, ArrowUp: at + 2, Home: 0, End: 2 }[e.key];
		if (to === undefined || e.metaKey || e.ctrlKey || e.altKey) return;
		e.preventDefault();
		const next = ids[to % ids.length];
		setShown(next);
		root?.querySelector<HTMLElement>(`#ps-tab-${next}`)?.focus({ preventScroll: true });
	};

	return (
		<section class="section" id="app" ref={(el) => (root = el)}>
			<div class="container">
				<SectionHead left title={t().title} text={t().text} />
				<div class="ps-tour">
					<For each={ids}>
						{(id) => (
							<div class={{ 'ps-tour__shot': true, 'is-shown': id === shown() }} id={`ps-shot-${id}`} role="tabpanel" aria-labelledby={`ps-tab-${id}`}>
								<Screenshot lang={props.lang} pictures={shots[id]} alt={{ en: words.en[id].alt, zh: words.zh[id].alt }} width={1600} height={1031} tone="#ff9e3d" />
							</div>
						)}
					</For>
					<div class="ps-tour__tabs" role="tablist" aria-label={t().tabs} onKeyDown={onKeyDown}>
						<For each={ids}>
							{(id) => (
								<button
									type="button"
									role="tab"
									id={`ps-tab-${id}`}
									aria-selected={id === shown() ? 'true' : 'false'}
									aria-controls={`ps-shot-${id}`}
									tabindex={id === shown() ? 0 : -1}
									onClick={() => setShown(id)}
								>
									<strong>{t()[id].title}</strong>
									<span>{t()[id].text}</span>
								</button>
							)}
						</For>
					</div>
				</div>
			</div>
		</section>
	);
}
