// Weft's prompt queue to try: the reader sets what a coding agent is doing and
// sends it prompts both ways. What each does follows QueuePrompt in
// nsgo-terminal's pkg/server/terminal_block.go, and the refusal is the words
// the command line prints. Below it, what else Weft does for agents.
import type { JSX } from '@solidjs/web';
import { createSignal, For, Show } from 'solid-js';
import SectionHead from '../../../src/kit/components/home/SectionHead';

type State = 'working' | 'blocked' | 'idle';
const states: State[] = ['working', 'blocked', 'idle'];

const words = {
	en: {
		eyebrow: 'Coding agents',
		title: 'Line up the next prompt while the agent works',
		text: 'Weft knows what the agent in each pane is doing. A prompt you send now waits for the right moment, and never answers a question meant for you.',
		aria: 'Try the prompt queue',
		agent: 'The agent',
		state: { working: 'Working', blocked: 'Needs you', idle: 'Idle' },
		doing: { working: 'Editing api/orders.go', blocked: 'Run go test ./...?', idle: 'Waiting for a prompt' },
		approve: 'Approve (y)',
		deny: 'Deny (n)',
		queue: 'Queue',
		empty: 'Nothing is waiting',
		send: 'Send a prompt',
		began: 'fix the failing order test',
		prompts: ['run the full test suite', 'update the changelog', 'summarize the diff'],
		first: 'Send one, then change what the agent is doing.',
		sent: 'Sent at once.',
		queued: 'Added to the queue. It goes out when the agent is done.',
		flushed: 'The agent was done, so the next prompt went out.',
		refused: 'pane is awaiting approval (blocked); refusing immediate submit',
		facts: [
			{ title: 'Eight agents, no setup', text: 'Claude Code, Codex, Gemini CLI, OpenCode, Aider, Goose, Amp and Cursor Agent are recognized as they run.' },
			{ title: 'Exact status from hooks', text: 'weft agent hooks install all adds them to Claude Code, Codex and Gemini CLI, and leaves your own hooks alone.' },
			{ title: 'Straight to the one that needs you', text: 'Its pane gets a ring, and Cmd+Shift+U or Ctrl+Shift+U takes you there. On the phone, approve with one tap.' },
			{ title: 'Agents write to each other', text: 'weft agent message leaves a note in another pane’s inbox, and can put it in that agent’s queue.' },
		],
	},
	zh: {
		eyebrow: '编程智能体',
		title: '智能体还在忙，下一条提示词先排上',
		text: 'Weft 知道每个窗格里的智能体在做什么。现在发出的提示词会等到合适的时候再送达，绝不会替你回答它的提问。',
		aria: '试试提示词队列',
		agent: '智能体',
		state: { working: '工作中', blocked: '等你确认', idle: '空闲' },
		doing: { working: '正在编辑 api/orders.go', blocked: '要运行 go test ./... 吗？', idle: '等待提示词' },
		approve: '允许 (y)',
		deny: '拒绝 (n)',
		queue: '队列',
		empty: '没有排队的提示词',
		send: '发送提示词',
		began: '修好失败的订单测试',
		prompts: ['运行全部测试', '更新 changelog', '总结这次改动'],
		first: '先发一条，再切换智能体的状态看看。',
		sent: '已立即发送。',
		queued: '已加入队列，等智能体做完就会发出。',
		flushed: '智能体做完了，下一条提示词随即发出。',
		refused: 'pane is awaiting approval (blocked); refusing immediate submit',
		facts: [
			{ title: '八种智能体，无需设置', text: 'Claude Code、Codex、Gemini CLI、OpenCode、Aider、Goose、Amp 和 Cursor Agent 一运行就能识别。' },
			{ title: '用钩子获取准确状态', text: 'weft agent hooks install all 会为 Claude Code、Codex 和 Gemini CLI 装上钩子，不动你自己的。' },
			{ title: '直接跳到等你的那个', text: '等你确认的窗格会亮起边框，按 Cmd+Shift+U 或 Ctrl+Shift+U 就能跳过去。在手机上点一下即可批准。' },
			{ title: '智能体之间可以留言', text: 'weft agent message 把消息放进另一个窗格的收件箱，也可以同时排进那个智能体的队列。' },
		],
	},
};

type Outcome = 'first' | 'sent' | 'queued' | 'flushed' | 'refused';

export default function PromptQueue(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	const [state, setState] = createSignal<State>('working');
	/** Prompts by their place in the list of words, so that they follow the language. */
	const [queue, setQueue] = createSignal<number[]>([]);
	const [asked, setAsked] = createSignal<number | undefined>(undefined);
	const [next, setNext] = createSignal(0);
	const [outcome, setOutcome] = createSignal<Outcome>('first');

	const prompt = (n: number) => t().prompts[n % t().prompts.length];

	const become = (to: State) => {
		const [head, ...rest] = queue();
		if (to === 'idle' && head !== undefined) {
			setAsked(head);
			setQueue(rest);
			setState('working');
			setOutcome('flushed');
			return;
		}
		setState(to);
	};
	const submit = (atOnce: boolean) => {
		if (state() === 'blocked' && atOnce) {
			setOutcome('refused');
			return;
		}
		const n = next();
		setNext(n + 1);
		if (state() === 'idle' || atOnce) {
			setAsked(n);
			setState('working');
			setOutcome('sent');
		} else {
			setQueue((q) => [...q, n]);
			setOutcome('queued');
		}
	};

	return (
		<section class="section" id="agents">
			<div class="container">
				<SectionHead eyebrow={t().eyebrow} title={t().title} text={t().text} />
				<div class="weft-queue" role="group" aria-label={t().aria}>
					<div class={`weft-agent is-${state()}`}>
						<header>
							<strong>claude</strong>
							<div class="weft-agent__states" role="group" aria-label={t().agent}>
								<For each={states}>
									{(s) => (
										<button type="button" aria-pressed={s === state() ? 'true' : 'false'} onClick={() => become(s)}>
											{t().state[s]}
										</button>
									)}
								</For>
							</div>
						</header>
						<div class="weft-agent__screen">
							<p class="weft-agent__asked">
								<b>&gt;</b> {asked() === undefined ? t().began : prompt(asked()!)}
							</p>
							<p>
								<i class="weft-agent__dot" /> {t().doing[state()]}
							</p>
							<Show when={state() === 'blocked'}>
								<p class="weft-agent__answer">
									<button type="button" onClick={() => become('working')}>
										{t().approve}
									</button>
									<button type="button" onClick={() => become('idle')}>
										{t().deny}
									</button>
								</p>
							</Show>
						</div>
						<div class="weft-agent__queue">
							<strong>
								{t().queue} <span>{queue().length}</span>
							</strong>
							<Show when={queue().length > 0} fallback={<p>{t().empty}</p>}>
								<ol>
									<For each={queue()}>{(n) => <li>{prompt(n)}</li>}</For>
								</ol>
							</Show>
						</div>
					</div>

					<div class="weft-send" role="group" aria-label={t().send}>
						<button type="button" onClick={() => submit(false)}>
							<code>
								weft send <b>--submit</b>
							</code>
							<span>“{prompt(next())}”</span>
						</button>
						<button type="button" onClick={() => submit(true)}>
							<code>
								weft send <b>--submit-now</b>
							</code>
							<span>“{prompt(next())}”</span>
						</button>
						<p class={{ 'weft-send__outcome': true, 'is-refused': outcome() === 'refused' }} role="status">
							{t()[outcome()]}
						</p>
					</div>
				</div>

				<dl class="weft-facts">
					<For each={t().facts}>
						{(fact) => (
							<div>
								<dt>{fact.title}</dt>
								<dd>{fact.text}</dd>
							</div>
						)}
					</For>
				</dl>
			</div>
		</section>
	);
}
