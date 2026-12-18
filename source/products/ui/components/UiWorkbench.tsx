// Interactive NSGo UI hero workbench: real headless primitives (tabs, switch,
// collapsible with mounted inner input) wired to a live WAI-ARIA / data-*
// contract readout and an in-process agent.Bridge snapshot.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';

type TabId = 'general' | 'security' | 'deploy';
type SourceKind = 'mouse' | 'keyboard' | 'agent';
type RefId = 'c1' | 'c2' | 'c3' | 'c4';

interface InspectEvent {
	ref: RefId;
	slot: string;
	role: string;
	reason: string;
	source: SourceKind;
	attrs: string[];
}

const TAB_IDS: TabId[] = ['general', 'security', 'deploy'];

const words = {
	en: {
		label: 'Interactive NSGo UI workbench with live WAI-ARIA contract and agent.Bridge snapshot',
		title: 'NSGo UI',
		bridgePill: 'agent.Bridge',
		runAgent: 'Run agent.Act',
		section: 'Project',
		tabsLabel: 'Settings',
		tabs: { general: 'General', security: 'Security', deploy: 'Deploy' } as Record<TabId, string>,
		switchLabel: 'Auto deploy',
		switchHint: 'Trigger build on tag push',
		disclosureLabel: 'Advanced proxy',
		disclosureHint: 'Mounted when closed for agent auto-reveal',
		proxyLabel: 'Proxy host',
		ariaHeading: 'WAI-ARIA · data-*',
		snapshotHeading: 'agent.Bridge.Snapshot()',
		offPage: 'offPage',
		revealed: 'auto-revealed',
	},
	zh: {
		label: '可交互的 NSGo UI 工作台，实时展示 WAI-ARIA 契约与 agent.Bridge 快照',
		title: 'NSGo UI',
		bridgePill: 'agent.Bridge',
		runAgent: '运行 agent.Act',
		section: 'Project',
		tabsLabel: '设置',
		tabs: { general: '常规', security: '安全', deploy: '部署' } as Record<TabId, string>,
		switchLabel: '自动部署',
		switchHint: '推送标签时自动触发构建',
		disclosureLabel: '高级代理',
		disclosureHint: '折叠时保持挂载，供 Agent 自动展开',
		proxyLabel: '代理主机',
		ariaHeading: 'WAI-ARIA · data-*',
		snapshotHeading: 'agent.Bridge.Snapshot()',
		offPage: 'offPage',
		revealed: '已自动展开',
	},
};

export default function UiWorkbench(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;

	const [activeTab, setActiveTab] = createSignal<TabId>('general');
	const [autoDeploy, setAutoDeploy] = createSignal(true);
	const [proxyOpen, setProxyOpen] = createSignal(false);
	const [proxyHost, setProxyHost] = createSignal('10.0.0.1');
	const [agentRevealed, setAgentRevealed] = createSignal(false);
	const [lastEvent, setLastEvent] = createSignal<InspectEvent>({
		ref: 'c1',
		slot: 'tabs-tab',
		role: 'tab',
		reason: 'itemPress',
		source: 'mouse',
		attrs: ['aria-selected="true"', 'data-selected', 'data-orientation="horizontal"'],
	});

	const selectTab = (id: TabId, source: SourceKind) => {
		setActiveTab(id);
		setAgentRevealed(false);
		setLastEvent({
			ref: 'c1',
			slot: 'tabs-tab',
			role: 'tab',
			reason: source === 'keyboard' ? 'listNavigation' : source === 'agent' ? 'imperative' : 'itemPress',
			source,
			attrs: ['aria-selected="true"', 'data-selected', 'data-orientation="horizontal"'],
		});
	};

	const onTabKeyDown = (e: KeyboardEvent, index: number) => {
		let next = index;
		if (e.key === 'ArrowRight') next = (index + 1) % TAB_IDS.length;
		else if (e.key === 'ArrowLeft') next = (index - 1 + TAB_IDS.length) % TAB_IDS.length;
		else if (e.key === 'Home') next = 0;
		else if (e.key === 'End') next = TAB_IDS.length - 1;
		else return;
		e.preventDefault();
		selectTab(TAB_IDS[next], 'keyboard');
	};

	const toggleSwitch = (source: SourceKind) => {
		const next = !autoDeploy();
		setAutoDeploy(next);
		setAgentRevealed(false);
		setLastEvent({
			ref: 'c2',
			slot: 'switch',
			role: 'switch',
			reason: source === 'keyboard' ? 'keyboard' : 'itemPress',
			source,
			attrs: [`aria-checked="${next}"`, next ? 'data-checked' : 'data-unchecked'],
		});
	};

	const toggleProxy = (source: SourceKind) => {
		const next = !proxyOpen();
		setProxyOpen(next);
		setAgentRevealed(false);
		setLastEvent({
			ref: 'c3',
			slot: 'collapsible-trigger',
			role: 'button',
			reason: source === 'keyboard' ? 'keyboard' : 'itemPress',
			source,
			attrs: [`aria-expanded="${next}"`, next ? 'data-open' : 'data-closed'],
		});
	};

	const updateProxy = (val: string) => {
		setProxyHost(val);
		setAgentRevealed(false);
		setLastEvent({
			ref: 'c4',
			slot: 'input',
			role: 'textbox',
			reason: 'inputChange',
			source: 'keyboard',
			attrs: ['aria-label="Proxy host"', 'data-slot="input"', val ? 'data-filled' : 'data-empty'],
		});
	};

	const runAgentAct = () => {
		const wasClosed = !proxyOpen();
		setActiveTab('deploy');
		setAutoDeploy(true);
		setProxyOpen(true);
		setProxyHost('10.0.0.1');
		setAgentRevealed(wasClosed);
		setLastEvent({
			ref: 'c4',
			slot: 'input',
			role: 'textbox',
			reason: wasClosed ? 'reveal → setValue' : 'imperative',
			source: 'agent',
			attrs: ['aria-expanded="true"', 'data-open', 'source="agent"'],
		});
	};

	return (
		<figure class="ui-wb" aria-label={t().label}>
			<div class="ui-wb__bar">
				<span class="ui-wb__dots" aria-hidden="true">
					<span />
					<span />
					<span />
				</span>
				<span class="ui-wb__title">{t().title}</span>
				<span class="ui-wb__pill">{t().bridgePill}</span>
				<button type="button" class="ui-wb__act-btn" onClick={runAgentAct}>
					{t().runAgent}
				</button>
			</div>

			<div class="ui-wb__body">
				<div class="ui-wb__controls">
					<div class="ui-wb__section-tag">
						<span>agent.Section</span>
						<b>{t().section}</b>
					</div>

					<div class="ui-wb__group">
						<div class="ui-wb__tabs" role="tablist" aria-label={t().tabsLabel} data-slot="tabs-list">
							<For each={TAB_IDS}>
								{(id, i) => {
									const selected = () => activeTab() === id;
									return (
										<button
											type="button"
											role="tab"
											class="ui-wb__tab"
											aria-selected={selected() ? 'true' : 'false'}
											data-slot="tabs-tab"
											data-selected={selected() ? '' : undefined}
											tabindex={selected() ? 0 : -1}
											onClick={() => selectTab(id, 'mouse')}
											onKeyDown={(e) => onTabKeyDown(e, i())}
										>
											{t().tabs[id]}
										</button>
									);
								}}
							</For>
						</div>
					</div>

					<div class="ui-wb__row">
						<div class="ui-wb__row-copy">
							<span class="ui-wb__row-label">{t().switchLabel}</span>
							<span class="ui-wb__row-hint">{t().switchHint}</span>
						</div>
						<button
							type="button"
							role="switch"
							class="ui-wb__switch"
							aria-checked={autoDeploy() ? 'true' : 'false'}
							aria-label={t().switchLabel}
							data-slot="switch"
							data-checked={autoDeploy() ? '' : undefined}
							onClick={(e) => toggleSwitch(e.detail === 0 ? 'keyboard' : 'mouse')}
						>
							<span class="ui-wb__switch-thumb" />
						</button>
					</div>

					<div class="ui-wb__disclosure" data-slot="collapsible" data-open={proxyOpen() ? '' : undefined}>
						<button
							type="button"
							class="ui-wb__disclosure-trigger"
							aria-expanded={proxyOpen() ? 'true' : 'false'}
							data-slot="collapsible-trigger"
							onClick={(e) => toggleProxy(e.detail === 0 ? 'keyboard' : 'mouse')}
						>
							<span class="ui-wb__row-copy">
								<span class="ui-wb__row-label">
									{t().disclosureLabel}
									{agentRevealed() && <em class="ui-wb__revealed">{t().revealed}</em>}
								</span>
								<span class="ui-wb__row-hint">{t().disclosureHint}</span>
							</span>
							<span class="ui-wb__chevron" aria-hidden="true">
								▾
							</span>
						</button>
						{proxyOpen() && (
							<div class="ui-wb__disclosure-body" data-slot="collapsible-content">
								<label class="ui-wb__field">
									<span>{t().proxyLabel}</span>
									<input
										type="text"
										class="ui-wb__input"
										data-slot="input"
										value={proxyHost()}
										onInput={(e) => updateProxy(e.currentTarget.value)}
									/>
								</label>
							</div>
						)}
					</div>
				</div>

				<div class="ui-wb__inspect" aria-live="polite">
					<div class="ui-wb__pane">
						<div class="ui-wb__pane-head">
							<span>{t().ariaHeading}</span>
							<code>data-slot="{lastEvent().slot}"</code>
						</div>
						<div class="ui-wb__tokens">
							<span class="ui-wb__token is-role">role="{lastEvent().role}"</span>
							<For each={lastEvent().attrs}>{(attr) => <span class="ui-wb__token">{attr}</span>}</For>
						</div>
						<div class="ui-wb__meta">
							<span>
								Reason: <b>{lastEvent().reason}</b>
							</span>
							<span>
								Source: <b class={`is-src-${lastEvent().source}`}>{lastEvent().source}</b>
							</span>
						</div>
					</div>

					<div class="ui-wb__pane">
						<div class="ui-wb__pane-head">
							<span>{t().snapshotHeading}</span>
							<code>{t().section}</code>
						</div>
						<ul class="ui-wb__tree">
							<li class={{ 'is-active': lastEvent().ref === 'c1' }}>
								<span class="ui-wb__ref">c1</span>
								<span class="ui-wb__kind">tabs</span>
								<span class="ui-wb__val">value="{activeTab()}"</span>
							</li>
							<li class={{ 'is-active': lastEvent().ref === 'c2' }}>
								<span class="ui-wb__ref">c2</span>
								<span class="ui-wb__kind">switch</span>
								<span class="ui-wb__val">checked={String(autoDeploy())}</span>
							</li>
							<li class={{ 'is-active': lastEvent().ref === 'c3' }}>
								<span class="ui-wb__ref">c3</span>
								<span class="ui-wb__kind">collapsible</span>
								<span class="ui-wb__val">open={String(proxyOpen())}</span>
							</li>
							<li class={{ 'is-active': lastEvent().ref === 'c4', 'is-offpage': !proxyOpen() }}>
								<span class="ui-wb__ref">c4</span>
								<span class="ui-wb__kind">input</span>
								<span class="ui-wb__val">
									{proxyOpen() ? `value="${proxyHost()}"` : t().offPage}
								</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</figure>
	);
}
