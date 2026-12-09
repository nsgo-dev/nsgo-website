// The hero's picture of NSGo Rich: a chat reply in a text view, its Markdown
// drawn with an inline formula, a display formula and a mermaid flowchart.
// Drawn with the browser's MathML and SVG, not taken from a running app.
import type { JSX } from '@solidjs/web';

const words = {
	en: {
		label: 'A chat reply with a formula and a Mermaid flowchart drawn in it',
		ask: 'How do I solve a quadratic, and when are its roots real?',
		before: 'The roots of',
		after: 'are',
		then: 'They are real when the discriminant is not negative:',
		start: 'Δ = b² − 4ac',
		test: 'Δ ≥ 0?',
		yes: 'Two real roots',
		no: 'Complex roots',
	},
	zh: {
		label: '一条画出了公式和 Mermaid 流程图的聊天回复',
		ask: '一元二次方程怎么解？什么时候有实根？',
		before: '方程',
		after: '的根是',
		then: '判别式不为负时，根是实数：',
		start: 'Δ = b² − 4ac',
		test: 'Δ ≥ 0？',
		yes: '两个实根',
		no: '复数根',
	},
};

export default function RichMock(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	return (
		<figure class="rich-mock" role="img" aria-label={t().label}>
			<div class="rich-mock__window" aria-hidden="true">
				<div class="rich-mock__bar">
					<span />
					<span />
					<span />
				</div>
				<div class="rich-mock__chat">
					<p class="rich-mock__ask">{t().ask}</p>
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
						<p>{t().then}</p>
						<svg class="rich-mock__chart" viewBox="0 0 320 118">
							<defs>
								<marker id="rich-mock-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
									<path d="M0 0 8 4 0 8z" />
								</marker>
							</defs>
							<g class="rich-mock__edges">
								<path d="M160 30v14" marker-end="url(#rich-mock-arrow)" />
								<path d="M122 66H76v16" marker-end="url(#rich-mock-arrow)" />
								<path d="M198 66h46v16" marker-end="url(#rich-mock-arrow)" />
							</g>
							<rect class="rich-mock__node" x="104" y="4" width="112" height="26" rx="6" />
							<text x="160" y="21">{t().start}</text>
							<path class="rich-mock__node is-test" d="M160 46 198 66 160 86 122 66z" />
							<text x="160" y="70">{t().test}</text>
							<rect class="rich-mock__node is-yes" x="16" y="84" width="120" height="26" rx="13" />
							<text x="76" y="101">{t().yes}</text>
							<rect class="rich-mock__node is-no" x="184" y="84" width="120" height="26" rx="13" />
							<text x="244" y="101">{t().no}</text>
						</svg>
					</div>
				</div>
			</div>
		</figure>
	);
}
