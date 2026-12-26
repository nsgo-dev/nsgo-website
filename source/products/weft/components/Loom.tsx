// The hero of Weft: one running session as a single thread, which dips in front
// of one window and rises behind the next. The reader closes windows and opens
// them again; the thread runs on, and a window that comes back has the lines
// printed while it was closed. The command line reads the session once each
// time, as `weft capture` does.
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

/** The windows' widths in a row, as shares of it, for the thread to turn where they end. */
const shares = [1.24, 0.8, 1.1, 1.1];
const GAP = 20;
const ROW = 1088;
/** The middle of the thread and how far it swings from there, in pixels. */
const MIDDLE = 32;
const SWING = 17;

type Point = [x: number, y: number];
const at = ([x, y]: Point) => `${x.toFixed(1)},${y.toFixed(1)}`;

/** A wave through the middle at every x of `turns`, down first, with one slope on both sides of each so that it never bends. */
function wave(turns: number[]): string {
	const length = (i: number) => turns[i + 1] - turns[i];
	const slope = (i: number) => ((i % 2 === 0 ? 1 : -1) * SWING * Math.PI) / ((length(Math.max(i - 1, 0)) + length(Math.min(i, turns.length - 2))) / 2);
	let d = `M${at([turns[0], MIDDLE])}`;
	for (let i = 0; i < turns.length - 1; i++) {
		const [from, to] = [turns[i], turns[i + 1]];
		const peak: Point = [(from + to) / 2, MIDDLE + (i % 2 === 0 ? SWING : -SWING)];
		const reach = (to - from) * 0.18;
		d += ` C${at([from + reach, MIDDLE + reach * slope(i)])} ${at([peak[0] - reach, peak[1]])} ${at(peak)}`;
		d += ` C${at([peak[0] + reach, peak[1]])} ${at([to - reach, MIDDLE - reach * slope(i + 1)])} ${at([to, MIDDLE])}`;
	}
	return d;
}

/** The middles of the gaps between windows side by side, and the same distance beyond the outer ones. */
const joints = shares.reduce((xs, share) => [...xs, xs[xs.length - 1] + GAP + (share / shares.reduce((a, b) => a + b)) * (ROW - GAP * (shares.length - 1))], [-GAP / 2]);
/** Beyond them the wave goes on, to come in from the strands and to fade out. */
const wide = wave([joints[0] - 460, joints[0] - 230, ...joints, joints[4] + 230]);
/** On a narrow page, two windows a row: the thread leaves on the right and comes back on the left. */
const narrow = wave([-200, -100, 0, 100, 200, 300]);

/** Where the thread comes from: the programs of the session, gathering to its width. */
const strands = [-38, -10, 24, 62, 98].map((y, i) => {
	const off = (i - 2) * 2.3;
	return `M-300,${y} C-220,${y + (i % 2 ? -18 : 20)} -170,${(14 + off).toFixed(1)} -112,${(15.5 + off).toFixed(1)} S-40,${(27 + off).toFixed(1)} 0,${(34.6 + off).toFixed(1)}`;
});

/** Spans along the thread, to cut it to. */
const Spans = (props: { id: string; of: Point[] }) => (
	<clipPath id={props.id}>
		<For each={props.of}>{([from, to]) => <rect x={from} y="-60" width={to - from} height="190" />}</For>
	</clipPath>
);

/** The thread behind the windows, and again before those it crosses in front, on whose glass it casts a shadow. */
function Thread(props: { front?: boolean }): JSX.Element {
	const id = () => (props.front ? 'weft-front' : 'weft-back');
	const half = GAP / 2;
	return (
		<svg class={props.front ? 'weft-thread is-wide is-front' : 'weft-thread is-wide'} viewBox={`0 0 ${ROW} 64`} preserveAspectRatio="none" aria-hidden="true">
			<defs>
				<linearGradient id={id()} gradientUnits="userSpaceOnUse" x1="-110" x2={ROW + 110} y1="0" y2="0">
					<stop class="weft-mint" offset="0" stop-opacity="0" />
					<stop class="weft-mint" offset="0.09" />
					<stop class="weft-teal" offset="0.92" />
					<stop class="weft-teal" offset="1" stop-opacity="0" />
				</linearGradient>
				<linearGradient id={`${id()}-light`} gradientUnits="userSpaceOnUse" x1="0" x2={ROW + 60} y1="0" y2="0">
					<stop offset="0" stop-color="#ffffff" stop-opacity="0" />
					<stop offset="0.06" stop-color="#ffffff" />
					<stop offset="0.94" stop-color="#ffffff" />
					<stop offset="1" stop-color="#ffffff" stop-opacity="0" />
				</linearGradient>
				<linearGradient id="weft-strand" gradientUnits="userSpaceOnUse" x1="-300" x2="0" y1="0" y2="0">
					<stop class="weft-mint" offset="0" stop-opacity="0" />
					<stop class="weft-mint" offset="0.55" stop-opacity="0.75" />
					<stop class="weft-mint" offset="1" stop-opacity="0" />
				</linearGradient>
				<Show when={props.front} fallback={<Spans id="weft-under" of={[[joints[1], joints[2]], [joints[3], joints[4]]]} />}>
					<Spans id="weft-over" of={[[-200, joints[1] + half], [joints[2] - half, joints[3] + half], [ROW, ROW + 200]]} />
					<Spans id="weft-glass" of={[[0, joints[1] - half], [joints[2] + half, joints[3] - half]]} />
				</Show>
			</defs>
			<Show when={props.front} fallback={<For each={strands}>{(d) => <path class="weft-thread__strand" d={d} stroke="url(#weft-strand)" />}</For>}>
				<g clip-path="url(#weft-glass)">
					<path class="weft-thread__shadow" d={wide} />
				</g>
			</Show>
			<g clip-path={props.front ? 'url(#weft-over)' : 'url(#weft-under)'}>
				<path class="weft-thread__body" d={wide} stroke={`url(#${id()})`} />
				<path class="weft-thread__run" d={wide} stroke={`url(#${id()}-light)`} />
			</g>
		</svg>
	);
}
/** The same for a row of two on a narrow page, drawn from its first window: the first half before it, the second behind the other. */
function ThreadRow(props: { second?: boolean; front?: boolean }): JSX.Element {
	const id = () => `weft-row-${props.second ? 2 : 1}${props.front ? '-front' : ''}`;
	return (
		<svg class={props.front ? 'weft-thread is-narrow is-front' : 'weft-thread is-narrow'} viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true">
			<defs>
				<linearGradient id={id()} gradientUnits="userSpaceOnUse" x1={props.second ? -200 : 0} x2={props.second ? 200 : 400} y1="0" y2="0">
					<stop class="weft-mint" offset="0" />
					<stop class="weft-teal" offset="1" />
				</linearGradient>
				<Spans id={`${id()}-glass`} of={[[3.5, 96.5]]} />
			</defs>
			<Show when={props.front}>
				<g clip-path={`url(#${id()}-glass)`}>
					<path class="weft-thread__shadow" d={narrow} />
				</g>
			</Show>
			<path class="weft-thread__body" d={narrow} stroke={`url(#${id()})`} />
			<path class="weft-thread__run" d={narrow} stroke="#ffffff" />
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
			<div class="weft-loom__cells" style={{ '--columns': shares.map((n) => `${n}fr`).join(' ') }}>
				<Thread />
				<Thread front />
				<For each={windows}>
					{(id) => (
						<div class={{ 'weft-cell': true, 'is-closed': isClosed(id) }} data-window={id}>
							<Show when={id !== 'phone'}>
								<ThreadRow second={id === 'web'} />
								<ThreadRow second={id === 'web'} front />
							</Show>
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
										<i class="weft-cursor" aria-hidden="true" />
									</div>
								</Show>
							</section>
						</div>
					)}
				</For>
				<div class="weft-cell" data-window="cli">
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
