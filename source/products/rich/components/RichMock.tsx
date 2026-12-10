// The hero's picture of NSGo Rich: a chat reply in a text view, its Markdown
// drawn with an inline formula, a display formula and a mermaid flowchart.
// Drawn with the browser's MathML and SVG, not taken from a running app.
import type { JSX } from '@solidjs/web';
import { createSignal } from 'solid-js';

const words = {
	en: {
		label: 'A chat reply with a formula and a Mermaid flowchart drawn in it',
		ask: 'How do I solve a quadratic, and when are its roots real?',
		before: 'The roots of',
		after: 'are',
		then: 'They are real when the discriminant is not negative:',
		start: 'Δ = b² − 4ac',
		test: 'Δ ≥ 0?',
		yesBranch: 'Yes',
		noBranch: 'No',
		yes: 'Two real roots',
		no: 'Complex roots',
		rendered: 'Rendered',
		source: 'Markdown',
	},
	zh: {
		label: '一条画出了公式和 Mermaid 流程图的聊天回复',
		ask: '一元二次方程怎么解？什么时候有实根？',
		before: '方程',
		after: '的根是',
		then: '判别式不为负时，根是实数：',
		start: 'Δ = b² − 4ac',
		test: 'Δ ≥ 0？',
		yesBranch: '是',
		noBranch: '否',
		yes: '两个实根',
		no: '复数根',
		rendered: '原生渲染',
		source: 'Markdown',
	},
};

const rawMarkdown = {
	en: `The roots of $ax^2 + bx + c = 0$ are

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

They are real when the discriminant is not negative:

\`\`\`mermaid
flowchart TD
  A["Δ = b² − 4ac"] --> B{"Δ ≥ 0?"}
  B -- Yes --> C(["Two real roots"])
  B -- No  --> D(["Complex roots"])
\`\`\``,
	zh: `方程 $ax^2 + bx + c = 0$ 的根是

$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

判别式不为负时，根是实数：

\`\`\`mermaid
flowchart TD
  A["Δ = b² − 4ac"] --> B{"Δ ≥ 0？"}
  B -- 是 --> C(["两个实根"])
  B -- 否 --> D(["复数根"])
\`\`\``,
};

export default function RichMock(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	const raw = () => rawMarkdown[props.lang as keyof typeof rawMarkdown] ?? rawMarkdown.en;
	const [mode, setMode] = createSignal<'rendered' | 'source'>('rendered');

	return (
		<figure class="rich-mock" aria-label={t().label}>
			<div class="rich-mock__window">
				<div class="rich-mock__bar">
					<span class="rich-mock__dots" aria-hidden="true">
						<span />
						<span />
						<span />
					</span>
					<span class="rich-mock__win-title" aria-hidden="true">TeX · Typst · Mermaid</span>
					<div class="rich-mock__seg" role="tablist">
						<button
							type="button"
							role="tab"
							aria-selected={mode() === 'rendered' ? 'true' : 'false'}
							class={{ 'is-active': mode() === 'rendered' }}
							onClick={() => setMode('rendered')}
						>
							{t().rendered}
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={mode() === 'source' ? 'true' : 'false'}
							class={{ 'is-active': mode() === 'source' }}
							onClick={() => setMode('source')}
						>
							{t().source}
						</button>
					</div>
				</div>
				<div class="rich-mock__chat" aria-hidden="true">
					<p class="rich-mock__ask">{t().ask}</p>
					{mode() === 'rendered' ? (
						<div class="rich-mock__reply">
							<p>
								{t().before}{' '}
								<math>
									<mi>a</mi>
									<msup>
										<mi>x</mi>
										<mn>2</mn>
									</msup>
									<mo>+</mo>
									<mi>b</mi>
									<mi>x</mi>
									<mo>+</mo>
									<mi>c</mi>
									<mo>=</mo>
									<mn>0</mn>
								</math>{' '}
								{t().after}
							</p>
							<div class="rich-mock__formula-box">
								<math display="block" class="rich-mock__display">
									<mi>x</mi>
									<mo>=</mo>
									<mfrac>
										<mrow>
											<mo>−</mo>
											<mi>b</mi>
											<mo>±</mo>
											<msqrt>
												<msup>
													<mi>b</mi>
													<mn>2</mn>
												</msup>
												<mo>−</mo>
												<mn>4</mn>
												<mi>a</mi>
												<mi>c</mi>
											</msqrt>
										</mrow>
										<mrow>
											<mn>2</mn>
											<mi>a</mi>
										</mrow>
									</mfrac>
								</math>
							</div>
							<p>{t().then}</p>
							<div class="rich-mock__diagram-box">
								<svg class="rich-mock__chart" viewBox="0 0 420 144">
									<defs>
										<marker id="rich-mock-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
											<path d="M0 1 8 4 0 7z" />
										</marker>
									</defs>
									<g class="rich-mock__edges">
										<path d="M210 34v18" marker-end="url(#rich-mock-arrow)" />
										<path d="M164 78H106a8 8 0 0 0-8 8v16" marker-end="url(#rich-mock-arrow)" />
										<path d="M256 78h58a8 8 0 0 1 8 8v16" marker-end="url(#rich-mock-arrow)" />
									</g>
									<rect class="rich-mock__node" x="142" y="4" width="136" height="30" rx="9" />
									<text x="210" y="23">{t().start}</text>

									<path class="rich-mock__node is-test" d="M210 54 258 78 210 102 162 78z" />
									<text x="210" y="82">{t().test}</text>

									<text class="rich-mock__branch" x="128" y="71">{t().yesBranch}</text>
									<text class="rich-mock__branch" x="292" y="71">{t().noBranch}</text>

									<rect class="rich-mock__node is-yes" x="28" y="106" width="140" height="32" rx="16" />
									<text x="98" y="126">{t().yes}</text>

									<rect class="rich-mock__node is-no" x="252" y="106" width="140" height="32" rx="16" />
									<text x="322" y="126">{t().no}</text>
								</svg>
							</div>
						</div>
					) : (
						<pre class="rich-mock__raw"><code>{raw()}</code></pre>
					)}
				</div>
			</div>
		</figure>
	);
}
