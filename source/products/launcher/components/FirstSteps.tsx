// The hero: the launcher's own first steps, which the reader takes by pressing
// the buttons in its pictures.
import type { JSX } from '@solidjs/web';
import { createSignal, For, Show } from 'solid-js';
import { FirstApp } from './FirstApp';
import { Shot } from './Shot';

const words = {
	en: {
		steps: [
			{ title: 'Install Go', text: 'The only thing to install. The launcher looks for it, and links the download when it is missing.' },
			{ title: 'Name it', text: 'Pick a template, a name and a folder. The project you get runs as it is.' },
			{ title: 'Run it', text: 'Press Run, and the launcher builds your app and opens its window.' },
			{ title: 'Change it', text: 'Edit the code and save, and the app rebuilds and restarts.' },
		],
		label: 'The first steps in NSGo Launcher',
		hint: 'Try it: press the glowing button in the window.',
		done: 'That is your app running. Press its button.',
		press: ['Download Go', 'New App', 'Create Project', 'Run Dev'],
		alts: [
			'The welcome page of NSGo Launcher: choose an app or a game, then three steps. Go was not found, and a button downloads it.',
			'The welcome page again: Go is ready, and the next step is to create the first app.',
			'The dialog for a new app, with templates on the left and the name, folder and build targets on the right.',
			'The page of the new project, myapp, with buttons to check, run and build it.',
		],
	},
	zh: {
		steps: [
			{ title: '装好 Go', text: '只需要装这一样。启动器会检查电脑上有没有，没有就给出下载链接。' },
			{ title: '起个名字', text: '选好模板、名字和位置，得到的项目直接就能运行。' },
			{ title: '跑起来', text: '点“运行”，启动器编译你的应用，打开它的窗口。' },
			{ title: '动手改', text: '改完代码一保存，应用就重新编译和启动。' },
		],
		label: '在 NSGo Launcher 里的头几步',
		hint: '试试看：点窗口里发亮的按钮。',
		done: '你的应用跑起来了，按一下它的按钮。',
		press: ['下载 Go', '新建 App', '创建项目', '运行开发'],
		alts: [
			'NSGo 启动器的欢迎页：选择做应用还是做游戏，下面是三个步骤。没有找到 Go，可以点按钮下载。',
			'还是欢迎页：Go 已就绪，下一步是创建第一个 App。',
			'新建应用的对话框：左边选模板，右边填名称、保存位置和构建目标。',
			'新项目 myapp 的页面，可以检查、运行和构建。',
		],
	},
};

/** The step each picture belongs to; the last shows the running app over the project's page. */
const stepOf = [0, 1, 1, 2, 3];
/** The first picture of each step. */
const firstOf = [0, 1, 3, 4];
const pictures = ['guide-1', 'guide-2', 'guide-3', 'guide-4'] as const;

/** Where the next button is in each picture, on the window's 1200 by 750: left, top, right, bottom. */
const buttons = {
	en: [
		[306, 442, 438, 474],
		[610, 442, 694, 474],
		[916, 692, 1035, 728],
		[988, 143, 1159, 179],
	],
	zh: [
		[306, 442, 401, 474],
		[610, 442, 692, 474],
		[955, 692, 1035, 728],
		[988, 143, 1159, 179],
	],
};

export default function FirstSteps(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];
	const [at, setAt] = createSignal(0);
	const step = () => stepOf[at()];
	const picture = () => Math.min(at(), pictures.length - 1);
	const running = () => at() === pictures.length;

	const spot = () => {
		const [left, top, right, bottom] = buttons[lang()][picture()];
		return {
			left: `${left / 12}%`,
			top: `${top / 7.5}%`,
			width: `${(right - left) / 12}%`,
			height: `${(bottom - top) / 7.5}%`,
		};
	};
	/** On a phone the window is magnified, and moves to keep its next button in sight. */
	const focus = () => {
		const [left, top, right, bottom] = buttons[lang()][picture()];
		return { '--x': (left + right) / 2400, '--y': (top + bottom) / 1500 };
	};

	let root: HTMLElement | undefined;
	let app: HTMLButtonElement | undefined;
	const next = () => {
		setAt(at() + 1);
		// The button leaves with the last picture; the focus goes on to the app that opened.
		if (at() + 1 >= pictures.length) requestAnimationFrame(() => app?.focus({ preventScroll: true }));
	};
	const onKeyDown = (e: KeyboardEvent) => {
		const to = { ArrowRight: step() + 1, ArrowLeft: step() + 3, Home: 0, End: 3 }[e.key];
		if (to === undefined || e.metaKey || e.ctrlKey || e.altKey) return;
		e.preventDefault();
		setAt(firstOf[to % 4]);
		root?.querySelector<HTMLElement>(`#lnch-step-${to % 4}`)?.focus({ preventScroll: true });
	};

	return (
		<div class="lnch-steps" ref={(el) => (root = el)}>
			<div class="home-tabs__nav" role="tablist" aria-label={t().label} onKeyDown={onKeyDown}>
				<For each={t().steps}>
					{(s, i) => (
						<button
							type="button"
							role="tab"
							id={`lnch-step-${i()}`}
							class={{ 'home-tabs__tab': true, 'is-active': i() === step() }}
							aria-controls="lnch-window"
							aria-selected={i() === step() ? 'true' : 'false'}
							tabindex={i() === step() ? 0 : -1}
							onClick={() => setAt(firstOf[i()])}
						>
							{s.title}
						</button>
					)}
				</For>
			</div>
			<div class="lnch-window" id="lnch-window" role="tabpanel" aria-labelledby={`lnch-step-${step()}`} style={focus()}>
				<div class="app-shot__frame lnch-window__view">
					<div class="lnch-window__plane">
						<For each={pictures}>
							{(name, i) => (
								<div class={{ 'lnch-window__shot': true, 'is-shown': i() === picture() }} aria-hidden={i() === picture() ? undefined : 'true'}>
									<Shot lang={props.lang} name={name} alt={t().alts[i()]} />
								</div>
							)}
						</For>
						<Show when={!running()}>
							<button type="button" class="lnch-spot" style={spot()} aria-label={t().press[picture()]} onClick={next} />
						</Show>
					</div>
				</div>
				<Show when={running()}>
					<FirstApp title="myapp" button={(el) => (app = el)} />
				</Show>
			</div>
			<p class="lnch-steps__text" role="status">
				{t().steps[step()].text} <span>{running() ? t().done : t().hint}</span>
			</p>
		</div>
	);
}
