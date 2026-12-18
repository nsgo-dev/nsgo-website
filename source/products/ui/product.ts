// NSGo UI's product of the site, at /ui/: headless UI components, composable
// interaction primitives, in-process semantic agent bridge, and WAI-ARIA
// contract testing helpers for NSGo. Every fact comes from nsgo-dev/nsgo-ui's
// README, ARCHITECTURE, LICENSE and skills; keep both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-ui';

/** The semantic agent bridge setup and safety wrappers from skills/nsgo-ui/references/agent-ready.md. */
const agentCode = `bridge := agent.New(cx, agent.Options{
	Allow: func(ctx context.Context, a agent.Action) (bool, error) {
		return a.Confirm == "" || approve(a), nil
	},
})
_ = bridge.RegisterMCP(cx) // ui_snapshot, ui_query, ui_act

// Declarative safety boundaries around controls:
agent.Section{Label: "Profile", Children: []core.Node{
	nsgoui.Input{Label: "Email", Value: email.Get, OnChange: email.Set},
}}
agent.Secret{Children: []core.Node{
	nsgoui.Input{Label: "API token", Value: token.Get, OnChange: token.Set},
}}

// Run semantic steps in-process (reveals closed containers automatically):
res := bridge.Act(ctx, []agent.Step{
	{Ref: "Profile > Email", Action: "setValue", Args: []any{"grace@example.com"}},
	{Ref: "Profile > Email", Action: "expect", Args: []any{"grace@example.com"}},
})`;

/** The WAI-ARIA and agent-readiness contract checks from skills/nsgo-ui/references/testing.md. */
const contractCode = `func TestCustomComponents(t *testing.T) {
	var bridge *agent.Bridge
	app := nsgotest.Start(t, func(cx *core.Scope) core.Node {
		bridge = agent.New(cx, agent.Options{})
		return Custom(cx)
	}, contract.Desktop)

	stars := contract.PatternOptions{
		Items: []string{"id:star-1", "id:star-2", "id:star-3", "id:star-4", "id:star-5"},
	}
	contract.CheckPattern(t, app, contract.PatternRadioGroup, stars)
	contract.CheckRTL(t, app, stars)
	contract.CheckPattern(t, app, contract.PatternDisclosure, contract.PatternOptions{
		Trigger: "id:network",
		Content: "id:network-body",
	})
	contract.CheckAgentReady(t, app, bridge, contract.AgentReadyOptions{
		RequiredLabels: []string{"Rating", "Network"},
		HiddenLabels:   []string{"Proxy"},
		Reveals: []contract.RevealCheck{{
			Step:  agent.Step{Ref: "Proxy", Action: "setValue", Args: []any{"10.0.0.1"}},
			Shown: []string{"id:network-body"},
		}},
	})
}`;

/** The README's quick-start app installing agent.Bridge and composing field + nsgoui.Input. */
const quickStartCode = `package main

import (
	"github.com/nsgo-dev/nsgo/core"
	"github.com/nsgo-dev/nsgo-ui/pkg/agent"
	"github.com/nsgo-dev/nsgo-ui/pkg/field"
	"github.com/nsgo-dev/nsgo-ui/pkg/nsgoui"
)

func App(cx *core.Scope) core.Node {
	_ = agent.New(cx)
	name := core.NewSignal(cx, "")
	return core.View{Style: core.Style{Padding: core.All(16), Gap: 12}, Children: []core.Node{
		agent.Section{Label: "Project", Children: []core.Node{
			field.Root{
				Label: "Project name",
				View: core.View{Style: core.Style{Gap: 4}, Children: []core.Node{
					field.Label{},
					nsgoui.Input{Value: name.Get, OnChange: name.Set},
				}},
			},
		}},
	}}
}`;

// Each highlight's icon in a distinct accent color.
const featureColors = ['#0d9488', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#0ea5e9'];
const catalogColors = ['#0d9488', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#0ea5e9', '#6366f1', '#14b8a6'];
const agentColors = ['#0d9488', '#10b981', '#0ea5e9'];
const contractColors = ['#8b5cf6', '#f59e0b', '#0d9488'];
const installColors = ['#0d9488', '#3b82f6', '#8b5cf6'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'ui',
	name: 'NSGo UI',
	group: 'libraries',
	tags: ['libraries'],
	tagline: {
		en: 'Headless UI components, interaction primitives and semantic agent bridge for NSGo',
		zh: '面向 NSGo 的无头 UI 组件、交互原语与语义 Agent 桥接',
	},
	title: {
		en: 'NSGo UI: headless UI components, interaction primitives and agent bridge for NSGo',
		zh: 'NSGo UI：面向 NSGo 的无头 UI 组件、交互原语与语义 Agent 桥接',
	},
	description: {
		en: 'Headless UI components, composable interaction primitives, an in-process semantic agent bridge, and WAI-ARIA contract testing helpers for NSGo applications. Built purely on NSGo public APIs with zero extra runtime dependencies.',
		zh: '面向 NSGo 应用的无头 UI 组件库、可组合交互原语、进程内语义 Agent 桥接与 WAI-ARIA 契约测试工具。纯基于 NSGo 公开 API 构建，零额外运行时依赖。',
	},
	logo: './products/ui/assets/logo.png',
	theme: {
		palette: {
			dark: '#2dd4bf',
			light: '#0f766e',
			gradientDark: 'linear-gradient(125deg, #99f6e4 0%, #2dd4bf 50%, #34d399 100%)',
			gradientLight: 'linear-gradient(125deg, #0d9488 0%, #0f766e 55%, #047857 100%)',
			ctaDark: '#0f766e',
			ctaLight: '#0f766e',
		},
		hero: 'split',
		backdrop: 'grid',
		surface: 'hairline',
	},
	public: './products/ui/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: {
		copyright: '© 2026 NSGo',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: {
			en: ['Headless UI for NSGo.', 'Built for people and agents.'],
			zh: ['NSGo 的无头 UI，', '为人与智能体而建。'],
		},
		lead: {
			en: 'Unstyled, keyboard-complete components, composable interaction primitives, an in-process semantic agent bridge, and WAI-ARIA contract testing helpers — built purely on NSGo public APIs with zero extra runtime dependencies.',
			zh: '无样式、键盘完备的组件库、可组合交互原语、进程内语义 Agent 桥接与 WAI-ARIA 契约测试工具——纯基于 NSGo 公开 API 构建，零额外运行时依赖。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/' },
			{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
		],
		chips: {
			en: ['Pure NSGo APIs', 'Zero extra deps', 'WAI-ARIA contracts', 'Agent Bridge & MCP'],
			zh: ['纯 NSGo 公开 API', '零额外运行时依赖', 'WAI-ARIA 契约测试', 'Agent 桥接与 MCP'],
		},
		visual: './products/ui/components/UiWorkbench.tsx',
		sections: {
			en: [
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: 'Architecture',
					title: 'Unstyled parts, complete behavior',
					items: paint(
						[
							{
								icon: 'layers',
								title: 'Headless styling contract',
								text: 'Parts accept caller views through named View fields, emit data-slot and data-* states via core.PartStates.Data, and expose numeric layout signals with primitive.Var.',
							},
							{
								icon: 'blocks',
								title: 'Composable interaction primitives',
								text: 'Build custom controls from pkg/behavior (focus, selection, drag-and-drop, gestures, overlays, lists, canvas) and pkg/primitive (controlled state, provenance, async actions, controllers).',
							},
							{
								icon: 'sparkles',
								title: 'Agent-ready visual wrappers',
								text: 'pkg/nsgoui ships Button, Input, Switch, Checkbox, Select[T], and Slider matching nsgo/ui styling with automatic agent registration built in.',
							},
							{
								icon: 'bot',
								title: 'In-process semantic agent bridge',
								text: 'pkg/agent lets agents inspect and operate mounted controls by label or section path via Snapshot, Query, Act, ActAsync, Observe, History, StageChanges, and RegisterMCP.',
							},
							{
								icon: 'shield-check',
								title: 'WAI-ARIA contract testing',
								text: 'pkg/contract drives a headless nsgotest.App to verify WAI-ARIA keyboard patterns, RTL mirroring, focus, screen-reader announcements, and agent readiness.',
							},
							{
								icon: 'package',
								title: 'Pure NSGo public APIs',
								text: 'Depends only on NSGo public packages (core, i18n, automation, nsgotest, and nsgo/ui in pkg/nsgoui) with zero third-party runtime dependencies and no DOM abstractions.',
							},
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'packages',
					eyebrow: 'Packages',
					title: 'Shipped headless components and primitives',
					text: 'Every component lives in its own package under pkg/ and is exercised in examples/playground. Inspect any package with go doc -all.',
					columns: 3,
					items: paint(
						[
							{
								icon: 'type',
								title: 'Forms & text inputs',
								text: 'form, field, label, input, textarea, numberinput, passwordinput, otpinput, tokeninput, and fileinput.',
							},
							{
								icon: 'sliders',
								title: 'Choices & actions',
								text: 'button, checkbox, switch, radiogroup, segmented, toggle, slider, rating, and pkg/nsgoui wrappers.',
							},
							{
								icon: 'compass',
								title: 'Navigation & disclosure',
								text: 'tabs, accordion, collapsible, toolbar, menubar, navigationmenu, and pagination.',
							},
							{
								icon: 'app-window',
								title: 'Overlays & feedback',
								text: 'dialog, alertdialog, drawer, popover, menu, tooltip, hovercard, and toast.',
							},
							{
								icon: 'command',
								title: 'Collections & command',
								text: 'listbox, select, combobox, autocomplete, command, tree, triggermenu, and waterfall.',
							},
							{
								icon: 'calendar',
								title: 'Date, color & media',
								text: 'calendar, dateinput, timeinput, datepicker, colorpicker, imagecropper, and avatar.',
							},
							{
								icon: 'grid',
								title: 'Layout & display',
								text: 'scrollarea, resizable, carousel, timeline, progress, meter, separator, and preferences.',
							},
							{
								icon: 'workflow',
								title: 'Behavior & assembly kernel',
								text: 'pkg/behavior controllers and pkg/primitive state, provenance, async actions, forms, and preferences.',
							},
							{
								icon: 'calculator',
								title: 'Pure value helpers',
								text: 'pkg/value/number, value/text, value/color, value/image, and value/date with no scope ownership.',
							},
						],
						catalogColors,
					),
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'agent',
					eyebrow: 'Agent runtime',
					title: 'Operate real controls by meaning, not coordinates',
					text: 'Install agent.New(cx) in your root component and every mounted control registers itself in tree order. Agents read labels and states, run validated semantic steps, and stay inside declarative safety boundaries.',
					items: paint(
						[
							{
								icon: 'lock',
								title: 'Declarative safety wrappers',
								text: 'Section disambiguates repeated labels, Secret redacts values, Hidden excludes subtrees, and Confirm gates destructive steps behind Options.Allow.',
							},
							{
								icon: 'eye',
								title: 'Auto-reveal closed content',
								text: 'Inactive tabs, collapsed disclosures, and closed overlays stay mounted by default so Act and ActAsync open enclosing containers outermost-first before acting.',
							},
							{
								icon: 'history',
								title: 'History, staging & MCP',
								text: 'Record committed changes with agent.NewHistory and UndoSource, preview edits with StageChanges, or expose ui_snapshot, ui_query, and ui_act over RegisterMCP.',
							},
						],
						agentColors,
					),
					code: { lang: 'go', code: agentCode },
				},
				{
					type: 'split',
					id: 'contract',
					eyebrow: 'Contract testing',
					title: 'Verify WAI-ARIA and agent readiness headlessly',
					text: 'pkg/contract drives nsgotest.App without a display server — checking keyboard navigation, RTL layout mirroring, focus recovery, announcements, and agent bridge invariants in go tool nsgo test ./....',
					items: paint(
						[
							{
								icon: 'accessibility',
								title: 'Strict WAI-ARIA patterns',
								text: 'CheckPattern verifies arrow navigation, Home/End, named tab lists, modal marking, and CheckRTL verifies mirrored layout and keys.',
							},
							{
								icon: 'test-tube',
								title: 'Provenance & announcements',
								text: 'contract.Changes asserts each committed change’s Reason and Source (keyboard, mouse, touch, agent, programmatic); contract.Announced checks screen-reader output.',
							},
							{
								icon: 'list-checks',
								title: 'Agent-ready assertions',
								text: 'CheckAgentReady validates required labels, redacted secrets, hidden controls, confirmation gates, and reveal paths in one pass.',
							},
						],
						contractColors,
					),
					code: { lang: 'go', code: contractCode },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: 'Quick start',
					title: 'Add to any NSGo module',
					text: 'Requires Go 1.27+ and an NSGo module. Install with go get github.com/nsgo-dev/nsgo-ui, wire agent.New(cx) in your root component, and compose screens from pkg/nsgoui or unstyled packages under pkg/.',
					items: paint(
						[
							{
								icon: 'terminal',
								title: 'Install with go get',
								text: 'Run go get github.com/nsgo-dev/nsgo-ui and inspect any package API with go doc -all.',
							},
							{
								icon: 'play',
								title: 'Interactive playground',
								text: 'Run go tool nsgo dev examples/playground to explore every component, behavior primitive, and the Agent Console.',
							},
							{
								icon: 'book-open',
								title: 'Shipped agent skill',
								text: 'Copy skills/nsgo-ui into your AI coding agent’s skills folder for task routing and executable reference snippets.',
							},
						],
						installColors,
					),
					code: { lang: 'go', code: quickStartCode },
				},
				{
					type: 'end',
					logo: './products/ui/assets/logo.png',
					title: 'Build accessible, agent-ready NSGo apps.',
					text: 'Compose headless components, wire agent.Bridge, and verify every interaction with WAI-ARIA contract tests.',
					actions: [
						{ label: 'Get started', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'features',
					variant: 'bento',
					id: 'features',
					eyebrow: '架构特性',
					title: '无样式部件，完备交互行为',
					items: paint(
						[
							{
								icon: 'layers',
								title: '统一无头样式契约',
								text: '部件通过具名 View 字段接收调用方视图，借助 core.PartStates.Data 输出 data-slot 与 data-* 状态，并用 primitive.Var 暴露数值布局信号。',
							},
							{
								icon: 'blocks',
								title: '可组合交互原语',
								text: '基于 pkg/behavior（焦点、选择、拖放、手势、浮层、列表、画布）与 pkg/primitive（受控状态、输入来源、异步动作、控制器）组装自定义控件。',
							},
							{
								icon: 'sparkles',
								title: '开箱即用的视觉包装',
								text: 'pkg/nsgoui 提供与 nsgo/ui 风格一致的 Button、Input、Switch、Checkbox、Select[T] 与 Slider，内置自动 Agent 注册。',
							},
							{
								icon: 'bot',
								title: '进程内语义 Agent 桥接',
								text: 'pkg/agent 让智能体按标签或区块路径读写已挂载控件，提供 Snapshot、Query、Act、ActAsync、Observe、History、StageChanges 与 RegisterMCP。',
							},
							{
								icon: 'shield-check',
								title: 'WAI-ARIA 契约测试',
								text: 'pkg/contract 在无头 nsgotest.App 上验证 WAI-ARIA 键盘模式、RTL 镜像、焦点恢复、屏幕阅读器播报与 Agent 就绪度。',
							},
							{
								icon: 'package',
								title: '纯 NSGo 公开 API',
								text: '仅依赖 NSGo 公开包（core、i18n、automation、nsgotest，以及 pkg/nsgoui 中的 nsgo/ui），零额外第三方运行时依赖，不含 Web/DOM 抽象。',
							},
						],
						featureColors,
					),
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'packages',
					eyebrow: '组件与原语',
					title: '已交付的无头组件与行为包',
					text: '每个组件位于 pkg/ 下的独立包中，并在 examples/playground 里提供完整演示；可用 go doc -all 查看任意包的完整 API。',
					columns: 3,
					items: paint(
						[
							{
								icon: 'type',
								title: '表单与文本输入',
								text: 'form、field、label、input、textarea、numberinput、passwordinput、otpinput、tokeninput 与 fileinput。',
							},
							{
								icon: 'sliders',
								title: '选择与操作控件',
								text: 'button、checkbox、switch、radiogroup、segmented、toggle、slider、rating 以及 pkg/nsgoui 包装控件。',
							},
							{
								icon: 'compass',
								title: '导航与折叠展开',
								text: 'tabs、accordion、collapsible、toolbar、menubar、navigationmenu 与 pagination。',
							},
							{
								icon: 'app-window',
								title: '浮层与反馈提示',
								text: 'dialog、alertdialog、drawer、popover、menu、tooltip、hovercard 与 toast。',
							},
							{
								icon: 'command',
								title: '集合与命令面板',
								text: 'listbox、select、combobox、autocomplete、command、tree、triggermenu 与 waterfall。',
							},
							{
								icon: 'calendar',
								title: '日期、色彩与媒体',
								text: 'calendar、dateinput、timeinput、datepicker、colorpicker、imagecropper 与 avatar。',
							},
							{
								icon: 'grid',
								title: '布局与展示组件',
								text: 'scrollarea、resizable、carousel、timeline、progress、meter、separator 与 preferences。',
							},
							{
								icon: 'workflow',
								title: '行为原语与组装内核',
								text: 'pkg/behavior 交互控制器，以及 pkg/primitive 状态管理、输入来源追踪、异步动作、表单与偏好设置。',
							},
							{
								icon: 'calculator',
								title: '纯值辅助包',
								text: 'pkg/value/number、value/text、value/color、value/image 与 value/date，无作用域归属的纯函数工具。',
							},
						],
						catalogColors,
					),
				},
				{
					type: 'split',
					variant: 'panel',
					id: 'agent',
					eyebrow: 'Agent 运行时',
					title: '按语义操作真实控件，而非像素坐标',
					text: '在根组件中调用 agent.New(cx)，所有挂载控件按视图树顺序自动注册。智能体可读取标签与状态、执行受校验的语义步骤，并严格受声明式安全边界约束。',
					items: paint(
						[
							{
								icon: 'lock',
								title: '声明式安全边界',
								text: 'Section 区分同名控件路径，Secret 隐藏敏感值，Hidden 排除子树，Confirm 将破坏性操作交由 Options.Allow 审批。',
							},
							{
								icon: 'eye',
								title: '自动展开折叠内容',
								text: '非活动标签页、折叠面板与关闭浮层默认保持挂载，Act 与 ActAsync 会在操作前由外向内自动展开父级容器。',
							},
							{
								icon: 'history',
								title: '历史回放、暂存与 MCP',
								text: '使用 agent.NewHistory 与 UndoSource 按来源撤销，用 StageChanges 预览修改，或通过 RegisterMCP 暴露 ui_snapshot、ui_query 与 ui_act。',
							},
						],
						agentColors,
					),
					code: { lang: 'go', code: agentCode },
				},
				{
					type: 'split',
					id: 'contract',
					eyebrow: '契约测试',
					title: '无头验证 WAI-ARIA 与 Agent 就绪度',
					text: 'pkg/contract 无需显示服务器即可驱动 nsgotest.App，在 go tool nsgo test ./... 中自动验证键盘导航、RTL 布局镜像、焦点恢复、无障碍播报与 Agent 桥接不变量。',
					items: paint(
						[
							{
								icon: 'accessibility',
								title: '严格的 WAI-ARIA 模式检查',
								text: 'CheckPattern 验证方向键、Home/End、具名标签栏与模态标记；CheckRTL 验证水平组件的布局与按键镜像。',
							},
							{
								icon: 'test-tube',
								title: '输入来源与无障碍播报',
								text: 'contract.Changes 断言每次提交变更的 Reason 与 Source（键盘、鼠标、触摸、Agent、程序调用）；contract.Announced 校验屏幕阅读器播报。',
							},
							{
								icon: 'list-checks',
								title: 'Agent 就绪度断言',
								text: 'CheckAgentReady 一次性验证必选标签、脱敏密钥、隐藏控件、确认拦截与自动展开路径。',
							},
						],
						contractColors,
					),
					code: { lang: 'go', code: contractCode },
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'install',
					eyebrow: '快速开始',
					title: '接入任意 NSGo 模块',
					text: '需要 Go 1.27+ 与 NSGo 模块。执行 go get github.com/nsgo-dev/nsgo-ui，在根组件安装 agent.New(cx)，即可使用 pkg/nsgoui 包装控件或 pkg/ 下的无头组件组合界面。',
					items: paint(
						[
							{
								icon: 'terminal',
								title: '通过 go get 安装',
								text: '运行 go get github.com/nsgo-dev/nsgo-ui，并用 go doc -all 查看任意包的完整文档。',
							},
							{
								icon: 'play',
								title: '交互演示场',
								text: '运行 go tool nsgo dev examples/playground，体验全部组件、行为原语与 Agent Console。',
							},
							{
								icon: 'book-open',
								title: '附带 Agent 技能',
								text: '将 skills/nsgo-ui 复制到 AI 编程代理的技能目录，获取组件选型路由与经测试的代码参考。',
							},
						],
						installColors,
					),
					code: { lang: 'go', code: quickStartCode },
				},
				{
					type: 'end',
					logo: './products/ui/assets/logo.png',
					title: '构建无障碍、Agent 就绪的 NSGo 应用',
					text: '组合无头组件、接入 agent.Bridge，并用 WAI-ARIA 契约测试守护每一次交互。',
					actions: [
						{ label: '开始使用', href: 'docs/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
