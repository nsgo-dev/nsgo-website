// What the test beside it asks of cftest's account in memory, and what comes
// back: the record it creates is in the next list, and a handler of the test's
// own refuses the one after. The demo zone has eight records to start with.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';

const words = {
	en: {
		aria: 'Requests of a test and the answers of the account in memory',
		title: 'Account in memory',
		calls: [
			{ ask: 'POST', answer: 'new.example.com', note: 'created' },
			{ ask: 'GET', answer: '9 records', note: 'the new one among them' },
			{ ask: 'GET', answer: '403, code 9109', note: 'as your handler said', refused: true },
		],
	},
	zh: {
		aria: '测试发出的请求与内存账户的应答',
		title: '内存里的账户',
		calls: [
			{ ask: 'POST', answer: 'new.example.com', note: '已创建' },
			{ ask: 'GET', answer: '9 条记录', note: '包括刚创建的那条' },
			{ ask: 'GET', answer: '403，代码 9109', note: '由你的处理函数决定', refused: true },
		],
	},
};

export default function MemoryAccount(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);

	return (
		<figure class="cf-memory" aria-label={t().aria}>
			<figcaption>{t().title}</figcaption>
			<ol>
				<For each={t().calls}>
					{(call) => (
						<li class={call.refused ? 'is-refused' : undefined}>
							<code>
								<b>{call.ask}</b> /zones/{'{zone}'}/dns_records
							</code>
							<p>
								<strong>{call.answer}</strong>
								<span>{call.note}</span>
							</p>
						</li>
					)}
				</For>
			</ol>
		</figure>
	);
}
