// Interactive hero preview of an NSGo Remote desktop session: switches window
// sizes to show virtual display matching, toggles the statistics HUD overlay,
// and switches between control and read-only viewing modes.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';

type PresetId = 'laptop' | 'ultrawide' | 'ipad';

interface DisplayPreset {
	id: PresetId;
	res: string;
	scale: string;
	codec: string;
	bitrate: string;
	latency: string;
	rtt: string;
	fps: string;
	en: { label: string; fit: string; device: string };
	zh: { label: string; fit: string; device: string };
}

const PRESETS: DisplayPreset[] = [
	{
		id: 'laptop',
		res: '1920×1080',
		scale: '2× HiDPI',
		codec: 'HEVC · VideoToolbox',
		bitrate: '2.7 Mbps',
		latency: '11.8 ms',
		rtt: '1.9 ms',
		fps: '60 fps',
		en: { label: 'MacBook', fit: 'Virtual display · exact fit', device: 'Mac Studio' },
		zh: { label: 'MacBook', fit: '虚拟显示器 · 精确适配', device: 'Mac Studio' },
	},
	{
		id: 'ultrawide',
		res: '2560×1080',
		scale: '1× Native',
		codec: 'AV1 · Hardware',
		bitrate: '4.1 Mbps',
		latency: '12.4 ms',
		rtt: '2.1 ms',
		fps: '60 fps',
		en: { label: 'Ultrawide', fit: 'Virtual display · zero bars', device: 'Mac Studio' },
		zh: { label: '带鱼屏', fit: '虚拟显示器 · 无黑边', device: 'Mac Studio' },
	},
	{
		id: 'ipad',
		res: '1194×834',
		scale: '2× Retina',
		codec: 'HEVC · VideoToolbox',
		bitrate: '1.8 Mbps',
		latency: '11.2 ms',
		rtt: '2.4 ms',
		fps: '60 fps',
		en: { label: 'iPad Pro', fit: 'Virtual display · Retina', device: 'Mac Studio' },
		zh: { label: 'iPad Pro', fit: '虚拟显示器 · 视网膜', device: 'Mac Studio' },
	},
];

const words = {
	en: {
		aria: 'Interactive NSGo Remote session preview showing virtual display sizing, statistics HUD and read-only mode',
		host: 'Mac Studio',
		addr: '10.0.0.2:47100',
		statsBtn: 'Stats',
		readOnlyBtn: 'Read-only',
		controlBtn: 'Control',
		soundLabel: 'Sound',
		stats: {
			rtt: 'Round trip',
			latency: 'Latency',
			fps: 'Frame rate',
			bitrate: 'Bit rate',
			codec: 'Codec',
			dropped: 'Dropped',
		},
		readOnlyBanner: 'Read-only · input & clipboard paused',
		editorTab: 'host.go',
		terminalTitle: 'zsh — ~/src/nsgo-remote',
		terminalLine1: '$ go tool nsgo test ./server ./client',
		terminalLine2: 'ok  ./server  0.42s',
		terminalLine3: 'ok  ./client  0.61s',
		footerTunnel: 'Direct over VPN',
		footerRelays: 'No relays',
		footerClipboard: 'Clipboard: Both ways',
		footerAudioOn: 'Sound: Synced',
		footerAudioOff: 'Sound: Muted',
	},
	zh: {
		aria: 'NSGo Remote 交互式会话预览，展示虚拟显示器匹配、统计 HUD 与只读模式',
		host: 'Mac Studio',
		addr: '10.0.0.2:47100',
		statsBtn: '统计信息',
		readOnlyBtn: '只读',
		controlBtn: '控制中',
		soundLabel: '声音',
		stats: {
			rtt: '往返时间',
			latency: '延迟',
			fps: '帧率',
			bitrate: '码率',
			codec: '编码',
			dropped: '丢帧',
		},
		readOnlyBanner: '只读模式 · 已暂停输入与剪贴板写入',
		editorTab: 'host.go',
		terminalTitle: 'zsh — ~/src/nsgo-remote',
		terminalLine1: '$ go tool nsgo test ./server ./client',
		terminalLine2: 'ok  ./server  0.42s',
		terminalLine3: 'ok  ./client  0.61s',
		footerTunnel: 'VPN 直连',
		footerRelays: '无中继',
		footerClipboard: '剪贴板：双向',
		footerAudioOn: '声音：已同步',
		footerAudioOff: '声音：已静音',
	},
};

export default function RemoteSession(props: { lang: string }): JSX.Element {
	const zh = () => props.lang === 'zh';
	const t = () => (zh() ? words.zh : words.en);

	const [presetId, setPresetId] = createSignal<PresetId>('laptop');
	const [showStats, setShowStats] = createSignal(true);
	const [readOnly, setReadOnly] = createSignal(false);
	const [soundOn, setSoundOn] = createSignal(true);

	const preset = () => PRESETS.find((p) => p.id === presetId()) ?? PRESETS[0];
	const presetCopy = () => (zh() ? preset().zh : preset().en);

	return (
		<figure class="remote-session" aria-label={t().aria}>
			<div class="remote-session__bar">
				<div class="remote-session__brand">
					<span class="remote-session__dots" aria-hidden="true">
						<span />
						<span />
						<span />
					</span>
					<span class="remote-session__title">{t().host}</span>
					<span class="remote-session__addr">{t().addr}</span>
				</div>

				<div class="remote-session__controls">
					<div class="remote-session__presets" role="group" aria-label="Display size">
						<For each={PRESETS}>
							{(item) => (
								<button
									type="button"
									class={{ 'remote-session__pill': true, 'is-active': presetId() === item.id }}
									onClick={() => setPresetId(item.id)}
								>
									{zh() ? item.zh.label : item.en.label}
								</button>
							)}
						</For>
					</div>

					<div class="remote-session__toggles">
						<button
							type="button"
							class={{ 'remote-session__btn': true, 'is-on': soundOn() }}
							aria-pressed={soundOn() ? 'true' : 'false'}
							onClick={() => setSoundOn((v) => !v)}
							title={t().soundLabel}
						>
							<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
								{soundOn() ? (
									<path d="M11 5L6 9H2v6h4l5 4V5zm4.5 3.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13" />
								) : (
									<path d="M11 5L6 9H2v6h4l5 4V5zm11 4-6 6m0-6 6 6" />
								)}
							</svg>
						</button>
						<button
							type="button"
							class={{ 'remote-session__btn': true, 'is-warn': readOnly() }}
							aria-pressed={readOnly() ? 'true' : 'false'}
							onClick={() => setReadOnly((v) => !v)}
						>
							<span class="remote-session__btn-dot" />
							{readOnly() ? t().readOnlyBtn : t().controlBtn}
						</button>
						<button
							type="button"
							class={{ 'remote-session__btn': true, 'is-on': showStats() }}
							aria-pressed={showStats() ? 'true' : 'false'}
							onClick={() => setShowStats((v) => !v)}
						>
							{t().statsBtn}
						</button>
					</div>
				</div>
			</div>

			<div class={`remote-session__stage is-${presetId()}`}>
				<div class="remote-session__desktop" aria-hidden="true">
					<div class="remote-session__menubar">
						<span class="remote-session__menu-left">
							<strong>NSGo</strong>
							<span>File</span>
							<span>Edit</span>
							<span>View</span>
						</span>
						<span class="remote-session__menu-right">
							<span>{preset().res}</span>
							<span>{preset().scale}</span>
						</span>
					</div>

					<div class="remote-session__workspace">
						<div class="remote-session__pane remote-session__pane--code">
							<div class="remote-session__pane-head">
								<span class="remote-session__tab">{t().editorTab}</span>
								<span class="remote-session__fit-badge">{presetCopy().fit}</span>
							</div>
							<pre class="remote-session__code">
								<code>
									<span class="rc-k">h</span> := &amp;<span class="rc-t">host.Host</span>{'{'}
									{'\n'}
									{'  '}MaxSessions: <span class="rc-n">4</span>,{'\n'}
									{'}'}
									{'\n'}
									<span class="rc-k">_</span> = h.<span class="rc-f">Start</span>(
									<span class="rc-s">&quot;10.0.0.2:47100&quot;</span>)
								</code>
							</pre>
						</div>

						<div class="remote-session__pane remote-session__pane--term">
							<div class="remote-session__pane-head">
								<span class="remote-session__tab">{t().terminalTitle}</span>
							</div>
							<div class="remote-session__term-lines">
								<span class="is-cmd">{t().terminalLine1}</span>
								<span class="is-ok">{t().terminalLine2}</span>
								<span class="is-ok">{t().terminalLine3}</span>
							</div>
						</div>
					</div>

					<div class={{ 'remote-session__cursor': true, 'is-muted': readOnly() }}>
						<svg viewBox="0 0 18 22" width="15" height="19">
							<path
								d="M1.5 1.5L15 11.2l-6.1 1.1-3.3 5.7-4.1-16.5z"
								fill="#ffffff"
								stroke="#0c0a09"
								stroke-width="1.5"
								stroke-linejoin="round"
							/>
						</svg>
					</div>

					{readOnly() && <div class="remote-session__ro-banner">{t().readOnlyBanner}</div>}

					{showStats() && (
						<aside class="remote-session__hud">
							<div class="remote-session__hud-row">
								<span>{t().stats.rtt}</span>
								<strong>{preset().rtt}</strong>
							</div>
							<div class="remote-session__hud-row">
								<span>{t().stats.latency}</span>
								<strong class="is-accent">{preset().latency}</strong>
							</div>
							<div class="remote-session__hud-row">
								<span>{t().stats.fps}</span>
								<strong>{preset().fps}</strong>
							</div>
							<div class="remote-session__hud-row">
								<span>{t().stats.bitrate}</span>
								<strong>{preset().bitrate}</strong>
							</div>
							<div class="remote-session__hud-row">
								<span>{t().stats.codec}</span>
								<strong>{preset().codec}</strong>
							</div>
							<div class="remote-session__hud-row">
								<span>{t().stats.dropped}</span>
								<strong>0</strong>
							</div>
						</aside>
					)}
				</div>
			</div>

			<div class="remote-session__foot" aria-hidden="true">
				<span>
					<i class="remote-session__live-dot" />
					{t().footerTunnel}
				</span>
				<span>{t().footerRelays}</span>
				<span>{t().footerClipboard}</span>
				<span>{soundOn() ? t().footerAudioOn : t().footerAudioOff}</span>
			</div>
		</figure>
	);
}
