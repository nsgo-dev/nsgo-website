// NSGo Rich's product of the site, at /rich/: its home page and the docs of
// nsgo-dev/nsgo-rich's docs/public/. Every fact comes from the project's
// README, NOTICE and docs; keep both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-rich';

/** The README's text view with both plugins. */
const textView = `import (
	"github.com/nsgo-dev/nsgo/base/textview"

	rich "github.com/nsgo-dev/nsgo-rich"
)

textview.TextView{Markdown: source, Plugins: rich.Plugins()}`;

/** The README's formula that streams in with a reply. */
const streaming = `streamingMath := textview.Plugin{
	RenderMath: func(cx *core.Scope, m textview.Math) core.Node {
		return formula.View{
			Source:        m.TeX,
			Display:       m.Display,
			StreamingFunc: streaming.Get,
		}
	},
}

ui.TextView{
	MarkdownFunc: reply.Get,
	Options:      textview.Options{Streaming: true},
	Plugins:      []textview.Plugin{streamingMath},
}`;

/** The README's TSX. */
const tsx = `import { TextView } from "nsgo/base";
import { Diagram, Formula } from "nsgo-rich";

<TextView
  markdown={source}
  plugins={[
    {
      renderMath: (m) => <Formula source={m.tex} display={m.display} />,
    },
    {
      codeLanguage: "mermaid",
      renderCode: (c) => <Diagram source={c.code} />,
    },
  ]}
/>`;

// Each highlight's icon in a color of its own.
const featureColors = ['#ea580c', '#8b5cf6', '#22a45d', '#3b82f6', '#ec4899', '#0ea5e9'];
const usageColors = ['#ea580c', '#6366f1', '#14b8a6'];
const replyColors = ['#f59e0b', '#8b5cf6', '#ec4899'];
const tsxColors = ['#3b82f6', '#22a45d', '#d97706'];
const platformColors = ['#3b82f6', '#ec4899', '#8b5cf6', '#0ea5e9', '#14b8a6', '#22a45d'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'rich',
	name: 'NSGo Rich',
	group: 'libraries',
	tags: ['libraries'],
	tagline: { en: 'Math formulas and Mermaid diagrams for NSGo apps', zh: 'NSGo 应用的数学公式和 Mermaid 图表' },
	title: {
		en: 'NSGo Rich: native math formulas and Mermaid diagrams for NSGo apps',
		zh: 'NSGo Rich：NSGo 应用的原生数学公式和 Mermaid 图表',
	},
	description: {
		en: 'Native math formula and Mermaid diagram plugins for NSGo apps: TeX and Typst formulas and every Mermaid diagram Pele draws, in text views, standalone views and TSX, each linked only when you import it.',
		zh: '为 NSGo 应用提供原生数学公式和 Mermaid 图表插件：TeX 和 Typst 公式，以及 Pele 能画的所有 Mermaid 图表，可用在文本视图、独立视图和 TSX 中，应用只链接实际导入的那一个。',
	},
	logo: './products/rich/assets/logo.png',
	theme: { palette: 'editorial', hero: 'split', backdrop: 'paper', surface: 'editorial' },
	public: './products/rich/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: {
		copyright: '© 2026 ONEO',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: { en: ['Math and diagrams,', 'drawn natively.'], zh: ['数学公式和图表，', '原生绘制。'] },
		lead: {
			en: 'TeX and Typst formulas and Mermaid diagrams for NSGo apps, in a text view’s Markdown, a view of their own or TSX. Your app links only the renderer it imports.',
			zh: '为 NSGo 应用绘制 TeX 和 Typst 公式以及 Mermaid 图表，可以放在文本视图的 Markdown 里、单独的视图里，也能在 TSX 中使用。应用只链接实际导入的渲染器。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '开始使用' }, href: 'docs/getting-started/' },
			{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
		],
		chips: {
			en: ['macOS', 'Windows', 'Linux', 'iOS', 'iPadOS', 'Android', 'watchOS', 'Web', 'HarmonyOS', 'WeChat'],
			zh: ['macOS', 'Windows', 'Linux', 'iOS', 'iPadOS', 'Android', 'watchOS', 'Web', '鸿蒙', '微信小程序'],
		},
		visual: './products/rich/components/RichMock.tsx',
		sections: {
			en: [
				{
					type: 'features',
					variant: 'editorial',
					id: 'features',
					eyebrow: 'NSGo Rich',
					title: 'Formulas and diagrams in your text',
					items: paint(
						[
							{ icon: 'sigma', title: 'TeX and Typst', text: 'Formulas laid out by Untie and drawn in New Computer Modern Math, inline on the text’s baseline or on a line of their own.' },
							{ icon: 'wrap-text', title: 'They fit the text', text: 'Formulas follow the text’s size and color and wrap at relations when too wide.' },
							{ icon: 'accessibility', title: 'Read aloud and copied', text: 'Formulas read to assistive technology in English or Chinese and copy as TeX and Presentation MathML.' },
							{ icon: 'workflow', title: 'Every Mermaid diagram', text: 'Flowcharts, sequence, class, state and ER diagrams, Gantt charts, pies, mind maps, timelines and more, laid out by limu.' },
							{ icon: 'palette', title: 'Light, dark or your palette', text: 'Diagrams draw in the platform’s font, light or dark as the app shows, or in your ui palette.' },
							{ icon: 'mouse-pointer-click', title: 'Interactive diagrams', text: 'Linked items open when pressed, tooltips show on hover, and a wide flowchart turns to run down in a narrow container.' },
						],
						featureColors,
					),
				},
				{
					type: 'tabs',
					id: 'usage',
					eyebrow: 'Integration',
					title: 'One plugin set, three ways to use it',
					text: 'Drop into a Markdown text view, stream live AI replies without flicker, or import typed Formula and Diagram components in TSX.',
					tabs: [
						{
							label: 'Go TextView',
							title: 'Link only what you import',
							text: 'Pass rich.Plugins() to a text view and its Markdown draws formulas and mermaid code blocks. formula and diagram do not import each other, so an app can take just one.',
							items: paint(
								[
									{ icon: 'package', title: 'Both', text: 'The root package, rich, gives both plugins.' },
									{ icon: 'sigma', title: 'Formulas alone', text: 'formula links Untie and the embedded 1.4 MB math font, without limu.' },
									{ icon: 'git-fork', title: 'Diagrams alone', text: 'diagram links limu, without Untie or the math font.' },
								],
								usageColors,
							),
							code: { lang: 'go', code: textView },
						},
						{
							label: 'Streaming replies',
							title: 'Ready for a reply as it streams',
							text: 'While a reply streams in, a formula shows what parses so far without marking what has yet to arrive as errors, and a mermaid block shows as code until it is complete.',
							items: paint(
								[
									{ icon: 'copy', title: 'Copied as MathML', text: 'Copying a selected formula writes its TeX, Presentation MathML and source.' },
									{ icon: 'layers', title: 'Views of their own', text: 'formula.View and diagram.View show a formula or a diagram anywhere, outside a text view.' },
									{ icon: 'palette', title: 'Recolored in place', text: 'A diagram with ThemeFunc recolors when the palette or appearance changes, without rebuilding.' },
								],
								replyColors,
							),
							code: { lang: 'go', code: streaming },
						},
						{
							label: 'TSX',
							title: 'Formula and Diagram in TSX',
							text: 'Import a tsx package for its effect in the Go host, and TSX imports Formula and Diagram from the module "nsgo-rich".',
							items: paint(
								[
									{ icon: 'braces', title: 'Typed for your host', text: 'go tool nsgo check writes the types of only the components your host registered.' },
									{ icon: 'puzzle', title: 'One or both', text: 'Register both components, or only formula/tsx or diagram/tsx.' },
									{ icon: 'blocks', title: 'In sandboxed bundles', text: 'A sandboxed bundle imports "nsgo-rich" only when its sandbox lists the module.' },
								],
								tsxColors,
							),
							code: { lang: 'tsx', code: tsx },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: 'Platforms',
					title: 'Wherever NSGo draws',
					columns: 3,
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS, Windows, Linux', text: 'In the app, with the formula font parsed off the main thread.' },
							{ icon: 'smartphone', title: 'iOS, iPadOS, Android', text: 'In the app, as on desktops.' },
							{ icon: 'watch', title: 'watchOS', text: 'In the app, drawn through the SwiftUI and Core Graphics canvas host.' },
							{ icon: 'globe', title: 'Web', text: 'Diagrams in the page; formulas in a Web Worker that reuses the page’s compiled Wasm.' },
							{ icon: 'tablet-smartphone', title: 'HarmonyOS', text: 'In the app’s own WebAssembly instance.' },
							{ icon: 'message-circle', title: 'WeChat mini programs', text: 'In the app’s own WebAssembly instance, as on HarmonyOS.' },
						],
						platformColors,
					),
				},
				{
					type: 'end',
					logo: './products/rich/assets/logo.png',
					title: 'Start building with NSGo Rich.',
					text: 'Add TeX, Typst formulas and Mermaid diagrams to your text views, standalone views or TSX — linking only what you import.',
					actions: [
						{ label: 'Get started', href: 'docs/getting-started/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
			zh: [
				{
					type: 'features',
					variant: 'editorial',
					id: 'features',
					eyebrow: 'NSGo Rich',
					title: '文字里的公式和图表',
					items: paint(
						[
							{ icon: 'sigma', title: 'TeX 和 Typst', text: '公式由 Untie 排版，用 New Computer Modern Math 字体绘制，行内公式落在文本基线上，行间公式单独成行。' },
							{ icon: 'wrap-text', title: '贴合文本', text: '公式跟随文本的字号和颜色，过宽时在关系符处换行。' },
							{ icon: 'accessibility', title: '能朗读，能复制', text: '辅助技术用英文或中文读出公式，复制时得到 TeX 和 Presentation MathML。' },
							{ icon: 'workflow', title: '各种 Mermaid 图表', text: '流程图、时序图、类图、状态图、实体关系图、甘特图、饼图、思维导图、时间线等，由 limu 排版。' },
							{ icon: 'palette', title: '浅色、深色或你的调色板', text: '图表用平台字体绘制，随应用切换浅色或深色，也能用你的 ui 调色板。' },
							{ icon: 'mouse-pointer-click', title: '可交互的图表', text: '按下带链接的元素会打开链接，指针停留时显示提示，容器较窄时宽流程图改为纵向排列。' },
						],
						featureColors,
					),
				},
				{
					type: 'tabs',
					id: 'usage',
					eyebrow: '接入方式',
					title: '一套插件，三种用法',
					text: '直接接入 Markdown 文本视图、支持 AI 回复流式渲染，或在 TSX 里以带类型组件的形式导入使用。',
					tabs: [
						{
							label: 'Go 文本视图',
							title: '只链接你导入的',
							text: '把 rich.Plugins() 传给文本视图，它的 Markdown 就能画出公式和 mermaid 代码块。formula 与 diagram 互不导入，应用可以只用其中一个。',
							items: paint(
								[
									{ icon: 'package', title: '两者都要', text: '导入根包 rich，同时得到两种插件。' },
									{ icon: 'sigma', title: '只要公式', text: 'formula 只链接 Untie 和内嵌的 1.4 MB 数学字体，不链接 limu。' },
									{ icon: 'git-fork', title: '只要图表', text: 'diagram 只链接 limu，不链接 Untie 和数学字体。' },
								],
								usageColors,
							),
							code: { lang: 'go', code: textView },
						},
						{
							label: '流式输出',
							title: '回复边出边画',
							text: '回复流式输出时，公式显示目前能解析的部分，不把尚未到达的部分标成错误；mermaid 代码块在完整之前显示为代码。',
							items: paint(
								[
									{ icon: 'copy', title: '复制为 MathML', text: '选中并复制公式，得到 TeX、Presentation MathML 和源码。' },
									{ icon: 'layers', title: '独立视图', text: 'formula.View 和 diagram.View 在文本视图之外的任意位置显示公式或图表。' },
									{ icon: 'palette', title: '就地换色', text: '带 ThemeFunc 的图表在调色板或外观变化时就地换色，视图不会重建。' },
								],
								replyColors,
							),
							code: { lang: 'go', code: streaming },
						},
						{
							label: 'TSX',
							title: '在 TSX 里用 Formula 和 Diagram',
							text: '在 Go 宿主中以副作用方式导入 tsx 包，TSX 就能从模块 "nsgo-rich" 导入 Formula 和 Diagram。',
							items: paint(
								[
									{ icon: 'braces', title: '按宿主生成类型', text: 'go tool nsgo check 只为宿主实际注册的组件写出类型。' },
									{ icon: 'puzzle', title: '按需注册', text: '同时注册两个组件，或只注册 formula/tsx 或 diagram/tsx。' },
									{ icon: 'blocks', title: '沙箱中的代码包', text: '沙箱中的代码包只有在沙箱列出该模块时才能导入 "nsgo-rich"。' },
								],
								tsxColors,
							),
							code: { lang: 'tsx', code: tsx },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'platforms',
					eyebrow: '平台',
					title: 'NSGo 能画的地方都能用',
					columns: 3,
					items: paint(
						[
							{ icon: 'laptop', title: 'macOS、Windows、Linux', text: '在应用中运行，公式字体在主线程之外解析。' },
							{ icon: 'smartphone', title: 'iOS、iPadOS、Android', text: '在应用中运行，与桌面相同。' },
							{ icon: 'watch', title: 'watchOS', text: '在应用中运行，经 SwiftUI 和 Core Graphics 的画布宿主绘制。' },
							{ icon: 'globe', title: 'Web', text: '图表在页面中绘制；公式在 Web Worker 中排版，复用页面已编译的 Wasm。' },
							{ icon: 'tablet-smartphone', title: '鸿蒙', text: '在应用自己的 WebAssembly 实例中运行。' },
							{ icon: 'message-circle', title: '微信小程序', text: '在应用自己的 WebAssembly 实例中运行，与鸿蒙相同。' },
						],
						platformColors,
					),
				},
				{
					type: 'end',
					logo: './products/rich/assets/logo.png',
					title: '开始使用 NSGo Rich',
					text: '把 TeX、Typst 公式和 Mermaid 图表接入文本视图、独立视图或 TSX，只链接你导入的渲染器。',
					actions: [
						{ label: '开始使用', href: 'docs/getting-started/' },
						{ label: 'GitHub', href: repo, icon: 'github' },
					],
				},
			],
		},
	},
});
