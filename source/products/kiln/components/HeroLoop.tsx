// The hero's picture: a finding of kiln check as authoring.md prints it, then
// the README's pelican GIF that kiln frames renders.
import type { JSX } from '@solidjs/web';
import pelican from '../assets/pelican.gif';

const words = {
	en: { label: 'A terminal running kiln check and kiln frames, and the GIF of a pelican pedalling a bicycle that kiln rendered', rendered: 'kiln frames · GIF' },
	zh: { label: '终端里运行 kiln check 和 kiln frames，以及 kiln 渲染出的鹈鹕骑自行车 GIF', rendered: 'kiln frames · GIF' },
};

export default function HeroLoop(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	return (
		<figure class="kiln-loop" aria-label={t().label}>
			<div class="kiln-loop__term" aria-hidden="true">
				<div class="kiln-loop__bar">
					<span />
					<span />
					<span />
				</div>
				<pre>
					<span class="kiln-loop__prompt">$ </span>kiln check mistakes.scene.yaml
					{'\n'}
					<span class="kiln-loop__file">mistakes.scene.yaml:25:9:</span> <span class="kiln-loop__warn">warning radians-expected:</span> rotY: 45 is more than a full turn; scene rotations are radians; <span class="kiln-loop__fix">fix: rotY: 0.7854 (45 degrees in radians)</span>
					{'\n\n'}
					<span class="kiln-loop__prompt">$ </span>kiln frames pelican.scene.yaml \{'\n'}
					{'    -anim pelican.cutscene.yaml -loop \\\n'}
					{'    -size 480x270 -ss 2 -gif'}
				</pre>
			</div>
			<div class="kiln-loop__render">
				<img src={pelican} alt="" width={480} height={270} decoding="async" />
				<span class="kiln-loop__badge">{t().rendered}</span>
			</div>
		</figure>
	);
}
