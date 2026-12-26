// The hero of Weft: one running session as a yellow thread, woven over and
// under the windows that look at it, as the logo and the README's banner draw
// it. The reader closes windows and opens them again; the thread runs on, and a
// window that comes back has the lines printed while it was closed. The command
// line reads the session once each time, as `weft capture` does.
import type { JSX } from '@solidjs/web';
import { createSignal, For, onCleanup, onSettled, Show } from 'solid-js';

type WindowId = 'desktop' | 'phone' | 'web';
const windows: WindowId[] = ['desktop', 'phone', 'web'];

/** How many lines a window shows, and how many the command line asks for. */
const ROWS = 6;
const CAPTURED = 4;
/** The line the page starts at, so that every window is full. */
const START = 9;
/** Lines that pass while a window is closed or opened with the clock paused. */
const SKIP = 3;

const requests: [method: string, path: string, status: number, ms: number][] = [
	['GET', '/orders', 200, 12],
	['GET', '/orders/81', 200, 9],
	['POST', '/orders', 201, 34],
	['GET', '/health', 200, 1],
	['GET', '/stock', 200, 17],
	['PUT', '/stock/7', 200, 21],
	['GET', '/orders/99', 404, 6],
];

interface Line {
	n: number;
	time: string;
	what: string;
	status: number;
	ms: number;
}

function lineAt(n: number): Line {
	const [method, path, status, ms] = requests[n % requests.length];
	const seconds = 9 * 3600 + 41 * 60 + n * 2;
	const two = (x: number) => String(x).padStart(2, '0');
	return {
		n,
		time: `${two(Math.floor(seconds / 3600) % 24)}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`,
		what: `${method} ${path}`,
		status,
		ms,
	};
}

const linesTo = (last: number, count: number) => Array.from({ length: count }, (_, i) => lineAt(last - count + 1 + i));

const words = {
	en: {
		aria: 'One session shown by a desktop app, a phone, a web page and the command line. Close the windows and the session keeps running.',
		name: { desktop: 'Desktop', phone: 'Phone', web: 'Web', cli: 'Command line' },
		close: (name: string) => `Close ${name}`,
		open: 'Open again',
		openNamed: (name: string) => `Open ${name} again`,
		closed: 'Closed',
		again: 'Run again',
		runs: 'is running',
		looking: (n: number) => (n === 0 ? 'no window open' : n === 1 ? '1 window open' : `${n} windows open`),
		pause: 'Pause',
		resume: 'Resume',
		closeAll: 'Close every window',
		openAll: 'Open them again',
	},
	zh: {
		aria: '桌面应用、手机、网页和命令行显示同一个会话。关掉窗口，会话仍在运行。',
		name: { desktop: '桌面', phone: '手机', web: '网页', cli: '命令行' },
		close: (name: string) => `关闭${name}窗口`,
		open: '重新打开',
		openNamed: (name: string) => `重新打开${name}窗口`,
		closed: '已关闭',
		again: '再次运行',
		runs: '正在运行',
		looking: (n: number) => (n === 0 ? '没有打开的窗口' : `${n} 个窗口打开`),
		pause: '暂停',
		resume: '继续',
		closeAll: '关掉所有窗口',
		openAll: '重新打开',
	},
};

/** Where the thread comes from: the programs of the session, spun into one. */
const strands = [4, 24, 47, 72, 96];
function Strands(): JSX.Element {
	return (
		<svg class="weft-strands" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
			<For each={strands}>{(y, i) => <path d={`M0,${y} C 34,${i() % 2 ? y - 16 : y + 14} 52,${44 + i() * 3} 101,${46 + i() * 2}`} />}</For>
		</svg>
	);
}

/** One bend of the thread, down or up, drawn as wide as its cell. */
function Thread(props: { up?: boolean }): JSX.Element {
	const bend = () => (props.up ? 'M-1,50 C 30,50 18,13 50,13 S 70,50 101,50' : 'M-1,50 C 30,50 18,87 50,87 S 70,50 101,50');
	return (
		<svg class="weft-thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
			<path class="weft-thread__edge" d={bend()} />
			<path class="weft-thread__body" d={bend()} />
			<path class="weft-thread__shine" d={bend()} />
			<path class="weft-thread__run" d={bend()} />
		</svg>
	);
}

export default function Loom(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	const [now, setNow] = createSignal(START);
	const [paused, setPaused] = createSignal(false);
	const [captured, setCaptured] = createSignal(START - 2);
	const [closed, setClosed] = createSignal<Partial<Record<WindowId, number>>>({});
	/** The lines each window missed, as the last line before and after. */
	const [missed, setMissed] = createSignal<Partial<Record<WindowId, [number, number]>>>({});

	let root: HTMLElement | undefined;
	let timer: ReturnType<typeof setInterval> | undefined;
	let visible = false;
	const stop = () => {
		clearInterval(timer);
		timer = undefined;
	};
	const run = () => {
		stop();
		if (visible && !paused()) timer = setInterval(() => setNow((n) => n + 1), 1600);
	};
	onSettled(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
		const seen = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			run();
		});
		if (root) seen.observe(root);
		return () => seen.disconnect();
	});
	onCleanup(stop);

	const toggle = () => {
		const next = !paused();
		setPaused(next);
		if (next) stop();
		else if (visible) timer = setInterval(() => setNow((n) => n + 1), 1600);
	};
	/** The session goes on between two presses, even with the clock paused. */
	const step = () => {
		const at = now() + (paused() ? SKIP : 0);
		if (paused()) setNow(at);
		return at;
	};
	const close = (ids: WindowId[]) => {
		const at = now();
		step();
		setClosed((was) => ({ ...Object.fromEntries(ids.map((id) => [id, at])), ...was }));
	};
	const open = (ids: WindowId[]) => {
		const at = step();
		const was = closed();
		setMissed((m) => ({ ...m, ...Object.fromEntries(ids.filter((id) => was[id] !== undefined).map((id) => [id, [was[id]!, at]])) }));
		setClosed(Object.fromEntries(Object.entries(was).filter(([id]) => !ids.includes(id as WindowId))));
	};
	/** Closing or opening one window replaces the button pressed, so the keyboard goes on from the new one. */
	const press = (id: WindowId, act: (ids: WindowId[]) => void) => {
		act([id]);
		requestAnimationFrame(() => root?.querySelector<HTMLElement>(`[data-window='${id}'] button`)?.focus({ preventScroll: true }));
	};
	const isClosed = (id: WindowId) => closed()[id] !== undefined;
	const openCount = () => windows.filter((id) => !isClosed(id)).length;
	const isMissed = (id: WindowId, n: number) => {
		const range = missed()[id];
		return range !== undefined && n > range[0] && n <= range[1];
	};

	const Row = (p: { line: Line; missed?: boolean }) => (
		<span class={{ 'weft-line': true, 'is-missed': Boolean(p.missed) }}>
			<i class="weft-line__time">{p.line.time}</i>
			<span class="weft-line__what">{p.line.what}</span>
			<b class={{ 'is-bad': p.line.status >= 400 }}>{p.line.status}</b>
			<i class="weft-line__ms">{p.line.ms}ms</i>
		</span>
	);

	return (
		<figure class="weft-loom" aria-label={t().aria} ref={(el) => (root = el)}>
			<div class="weft-loom__cells">
				<Strands />
				<For each={windows}>
					{(id, i) => (
						<div class={{ 'weft-cell': true, 'is-over': i() % 2 === 0, 'is-closed': isClosed(id) }} data-window={id}>
							<Thread up={i() % 2 === 1} />
							<section class="weft-pane" aria-label={t().name[id]}>
								<header>
									<strong>{t().name[id]}</strong>
									<Show when={!isClosed(id)}>
										<button type="button" class="weft-pane__close" aria-label={t().close(t().name[id])} title={t().close(t().name[id])} onClick={() => press(id, close)}>
											<svg viewBox="0 0 12 12" aria-hidden="true">
												<path d="M2.5 2.5l7 7m0-7l-7 7" />
											</svg>
										</button>
									</Show>
								</header>
								<Show
									when={!isClosed(id)}
									fallback={
										<div class="weft-pane__gone">
											<span>{t().closed}</span>
											<button type="button" aria-label={t().openNamed(t().name[id])} onClick={() => press(id, open)}>
												{t().open}
											</button>
										</div>
									}
								>
									<div class="weft-pane__screen">
										<For each={linesTo(now(), ROWS)}>{(line) => <Row line={line} missed={isMissed(id, line.n)} />}</For>
									</div>
								</Show>
							</section>
						</div>
					)}
				</For>
				<div class="weft-cell" data-window="cli">
					<Thread up />
					<section class="weft-pane" aria-label={t().name.cli}>
						<header>
							<strong>{t().name.cli}</strong>
						</header>
						<div class="weft-pane__screen">
							<span class="weft-line weft-line--command">
								<b>$</b> weft capture <span>--lines {CAPTURED}</span>
							</span>
							<For each={linesTo(captured(), CAPTURED)}>{(line) => <Row line={line} />}</For>
							<button type="button" class="weft-pane__again" onClick={() => setCaptured(step())}>
								{t().again}
							</button>
						</div>
					</section>
				</div>
			</div>

			<figcaption class="weft-loom__bar">
				<span class={{ 'weft-loom__state': true, 'is-paused': paused() }}>
					<code>dev</code> {t().runs}
					<span role="status">{t().looking(openCount())}</span>
				</span>
				<span class="weft-loom__actions">
					<button type="button" onClick={toggle}>
						{paused() ? t().resume : t().pause}
					</button>
					<button type="button" class="is-main" onClick={() => (openCount() === 0 ? open(windows) : close(windows))}>
						{openCount() === 0 ? t().openAll : t().closeAll}
					</button>
				</span>
			</figcaption>
		</figure>
	);
}
