// Visualizes NSGo Remote's four-lane priority send queue over a single byte
// stream (input & cursor first, sound second, picture drop-to-newest third,
// clipboard & chunked files last), straight from docs/architecture/protocol.md.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';

interface Lane {
	rank: string;
	tone: 'orange' | 'amber' | 'sky' | 'slate';
	width: string;
	en: { name: string; rule: string; tag: string };
	zh: { name: string; rule: string; tag: string };
}

const LANES: Lane[] = [
	{
		rank: 'P1',
		tone: 'orange',
		width: '100%',
		en: { name: 'Input, cursor & control', rule: 'State replaces older state; local cursor draws immediately', tag: 'First' },
		zh: { name: '输入、光标与控制', rule: '新状态覆盖旧状态；光标在客户端本地立即绘制', tag: '最高优先' },
	},
	{
		rank: 'P2',
		tone: 'amber',
		width: '82%',
		en: { name: 'Sound', rule: 'Oldest packets drop on congestion; clock drift adjusts playback rate', tag: 'Real-time' },
		zh: { name: '声音', rule: '拥塞时丢弃最旧音频包；以微调播放速率校正时钟漂移', tag: '实时同步' },
	},
	{
		rank: 'P3',
		tone: 'sky',
		width: '64%',
		en: { name: 'Picture', rule: 'One frame waits; newer frame replaces it and adapts bit rate & FPS', tag: 'Drop-to-newest' },
		zh: { name: '画面', rule: '仅缓存一帧等待发送，新帧直接替换旧帧并自适应码率与帧率', tag: '只留最新帧' },
	},
	{
		rank: 'P4',
		tone: 'slate',
		width: '44%',
		en: { name: 'Clipboard & files', rule: 'Chunked beside video so large transfers never stall clicks or audio', tag: 'Chunked' },
		zh: { name: '剪贴板与文件', rule: '分块穿插在视频帧之间，大文件传输绝不阻塞点击与声音', tag: '后台分块' },
	},
];

const words = {
	en: {
		aria: 'Four-lane priority send queue over a single reliable byte stream',
		head: 'Single stream send queue',
		proto: 'TCP · Tailscale · WireGuard · SSH · frp',
		foot: 'One chunk per turn — a gigabyte transfer waits behind every click.',
	},
	zh: {
		aria: '单条可靠字节流上的四级优先发送队列',
		head: '单流优先发送队列',
		proto: 'TCP · Tailscale · WireGuard · SSH · frp',
		foot: '每帧画面穿插一个文件分块——大文件传输绝不挡住一次点击。',
	},
};

export default function StreamLanes(props: { lang: string }): JSX.Element {
	const zh = () => props.lang === 'zh';
	const t = () => (zh() ? words.zh : words.en);

	return (
		<figure class="remote-lanes" aria-label={t().aria}>
			<div class="remote-lanes__head" aria-hidden="true">
				<span class="remote-lanes__title">{t().head}</span>
				<code class="remote-lanes__proto">{t().proto}</code>
			</div>

			<ol class="remote-lanes__list" aria-hidden="true">
				<For each={LANES}>
					{(lane) => {
						const copy = () => (zh() ? lane.zh : lane.en);
						return (
							<li class={`remote-lanes__item is-${lane.tone}`}>
								<div class="remote-lanes__meta">
									<span class="remote-lanes__rank">{lane.rank}</span>
									<strong class="remote-lanes__name">{copy().name}</strong>
									<span class="remote-lanes__tag">{copy().tag}</span>
								</div>
								<div class="remote-lanes__track">
									<span class="remote-lanes__fill" style={{ width: lane.width }} />
								</div>
								<p class="remote-lanes__rule">{copy().rule}</p>
							</li>
						);
					}}
				</For>
			</ol>

			<p class="remote-lanes__foot" aria-hidden="true">
				{t().foot}
			</p>
		</figure>
	);
}
