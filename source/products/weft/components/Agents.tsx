// Which agent is busy and which one waits, on two phones.
import type { JSX } from '@solidjs/web';
import { Phone } from './Picture';
import { shots } from './shots';

const words = {
	en: {
		title: 'See who’s busy and who’s waiting for you',
		sessions: 'The session list on a phone: one session is blocked, two are working and two are done.',
		terminal: 'One of those sessions, open: an agent has written a migration and waits for Approve or Deny.',
	},
	zh: {
		title: '谁在忙，谁在等你，一眼就知道',
		sessions: '手机上的会话列表：一个在等待，两个运行中，两个已完成。',
		terminal: '打开其中一个会话：智能体写好了迁移，在等你点允许或拒绝。',
	},
};

const En = () => (
	<>
		<section>
			<h3>Answer from wherever you are</h3>
			<p>
				When an agent needs a yes or a no, its session is marked. Tap Approve or Deny on the phone, or press <kbd>⌘⇧U</kbd> on a Mac, <kbd>Ctrl+Shift+U</kbd> elsewhere, to jump to it.
			</p>
		</section>
		<section>
			<h3>Eight agents, recognized as they start</h3>
			<p>Claude Code, Codex, Gemini CLI, OpenCode, Aider, Goose, Amp and Cursor Agent need no setup. The first three also take hooks, for a more exact status.</p>
		</section>
		<section>
			<h3>Line up the next thing</h3>
			<p>
				<code>
					weft send <b>--submit</b> "run all the tests"
				</code>
				Sent at once if the agent is idle, or as soon as it finishes.
			</p>
			<p>
				<code>
					weft send <b>--submit-now</b> "hold on"
				</code>
				Doesn’t wait for it to finish. While it’s asking you something, Weft refuses, so nothing answers for you.
			</p>
		</section>
	</>
);

const Zh = () => (
	<>
		<section>
			<h3>在哪都能点头</h3>
			<p>
				智能体要你决定时，它的会话会标出来。在手机上点允许或拒绝；在电脑上按 <kbd>⌘⇧U</kbd>（Windows 和 Linux 是 <kbd>Ctrl+Shift+U</kbd>）直接跳过去。
			</p>
		</section>
		<section>
			<h3>八种智能体，一运行就认得</h3>
			<p>Claude Code、Codex、Gemini CLI、OpenCode、Aider、Goose、Amp 和 Cursor Agent 都不用设置。前三种还可以装上钩子，状态更准确。</p>
		</section>
		<section>
			<h3>还没做完，下一条先排上</h3>
			<p>
				<code>
					weft send <b>--submit</b> "运行全部测试"
				</code>
				空闲就立即送出，忙着就排队，做完自动送达。
			</p>
			<p>
				<code>
					weft send <b>--submit-now</b> "先停一下"
				</code>
				不等它做完。但它在等你确认时会拒绝，绝不替你回答。
			</p>
		</section>
	</>
);

export default function Agents(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	return (
		<section class="weft-agents" id="agents">
			<div class="container weft-agents__row">
				<div class="weft-agents__copy">
					<h2>{t().title}</h2>
					{props.lang === 'zh' ? <Zh /> : <En />}
				</div>
				<div class="weft-agents__phones">
					<Phone lang={props.lang} shot={shots.sessions} alt={t().sessions} />
					<Phone lang={props.lang} shot={shots.terminal} alt={t().terminal} />
				</div>
			</div>
		</section>
	);
}
