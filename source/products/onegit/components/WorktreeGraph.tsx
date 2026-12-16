// The worktree section's picture: a commit graph where branches checked out
// in a worktree carry a folder, as Onegit's graph marks them, and opening one
// switches the window to that worktree instead of running git checkout.
import type { JSX } from '@solidjs/web';
import { For, Show } from 'solid-js';

interface Row {
	lane: number;
	refs: { name: string; worktree?: string; current?: boolean }[];
	message: string;
	hash: string;
}

const rows: Row[] = [
	{ lane: 0, refs: [{ name: 'main', worktree: 'app', current: true }], message: 'feat: sync settings across windows', hash: '18faf83' },
	{ lane: 1, refs: [{ name: 'feature/search', worktree: 'app-search' }], message: 'feat(search): match file paths', hash: 'fadbef2' },
	{ lane: 0, refs: [], message: 'fix: keep the sidebar width', hash: '7dae5d4' },
	{ lane: 2, refs: [{ name: 'fix/crash', worktree: 'app-hotfix' }], message: 'fix: guard an empty history', hash: 'cb8aa47' },
	{ lane: 1, refs: [], message: 'feat(search): index branch names', hash: '7cdb5d5' },
	{ lane: 0, refs: [{ name: 'v0.2.0' }], message: 'chore: release 0.2.0', hash: '11b36a9' },
];

const words = {
	en: {
		label: 'A commit graph where main, feature/search and fix/crash are each checked out in a worktree of their own, marked with a folder; opening feature/search switches the window to its worktree without git checkout',
		open: 'Open Worktree',
		note: 'Switches the window to app-search. No checkout.',
	},
	zh: {
		label: '提交图谱中 main、feature/search 和 fix/crash 各自检出在自己的 worktree 里，以文件夹标记；打开 feature/search 会把窗口切到它的 worktree，不执行 git checkout',
		open: '打开 worktree',
		note: '窗口切到 app-search，不执行 checkout。',
	},
};

// Lane colors, the graph's own, and where its rows and lanes sit; the rows'
// height in the styles matches rowHeight.
const lanes = ['var(--onegit-teal)', 'var(--onegit-coral)', '#8b5cf6'];
const rowHeight = 40;
const x = (lane: number) => 12 + lane * 16;
const y = (row: number) => rowHeight / 2 + row * rowHeight;
// Both branches leave the release commit, the last row.
const fork = (lane: number, from: number) => `M${x(lane)} ${y(from)} V${y(4)} C${x(lane)} ${y(5) - 12} ${x(0)} ${y(5) - 18} ${x(0)} ${y(5)}`;
const paths = [
	{ lane: 1, d: fork(1, 1) },
	{ lane: 2, d: fork(2, 3) },
	{ lane: 0, d: `M${x(0)} ${y(0)} V${y(5)}` },
];

export default function WorktreeGraph(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	return (
		<figure class="onegit-graph" aria-label={t().label}>
			<div class="onegit-graph__rows" aria-hidden="true">
				<svg class="onegit-graph__lanes" width={x(2) + 12} height={rows.length * rowHeight} viewBox={`0 0 ${x(2) + 12} ${rows.length * rowHeight}`}>
					<For each={paths}>{(path) => <path d={path.d} stroke={lanes[path.lane]} />}</For>
					<For each={rows}>{(row, i) => <circle cx={x(row.lane)} cy={y(i())} r={i() === 0 ? 5 : 4} fill={lanes[row.lane]} />}</For>
				</svg>
				<For each={rows}>
					{(row, i) => (
						<div class={{ 'onegit-graph__row': true, 'is-open': i() === 1 }}>
							<span class="onegit-graph__refs">
								<For each={row.refs}>
									{(ref) => (
										<span class={{ 'onegit-graph__ref': true, 'is-tag': !ref.worktree, 'is-current': !!ref.current }}>
											<Show when={ref.worktree}>
												<span class="onegit-graph__folder" />
											</Show>
											{ref.name}
										</span>
									)}
								</For>
							</span>
							<span class="onegit-graph__msg">{row.message}</span>
							<code class="onegit-graph__hash">{row.hash}</code>
						</div>
					)}
				</For>
			</div>
			<div class="onegit-graph__menu" aria-hidden="true">
				<strong>
					<span class="onegit-graph__folder" />
					{t().open}
				</strong>
				<span>{t().note}</span>
			</div>
		</figure>
	);
}
