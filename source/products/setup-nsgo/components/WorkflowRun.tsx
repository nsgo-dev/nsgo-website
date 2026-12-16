// The hero's picture: the README's typical app workflow as a run shows its
// steps, three runners each passing, with what setup-nsgo puts out.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';

const steps = ['actions/checkout@v7', 'actions/setup-go@v7', 'nsgo-dev/setup-nsgo@v1', 'nsgo check', 'nsgo test', 'nsgo build'];
const runners = ['ubuntu-latest', 'macos-latest', 'windows-latest'];

const words = {
	en: { label: 'A workflow run of the README’s typical app workflow on Linux, macOS and Windows, where setup-nsgo installs nsgo and fetches the pinned archives', job: 'build', outputs: 'Outputs', env: 'Environment' },
	zh: { label: 'README 中典型应用工作流在 Linux、macOS 和 Windows 上的一次运行，setup-nsgo 安装 nsgo 并下载固定版本的归档', job: 'build', outputs: '输出', env: '环境变量' },
};

export default function WorkflowRun(props: { lang: string }): JSX.Element {
	const t = () => words[props.lang as keyof typeof words] ?? words.en;
	return (
		<figure class="setup-run" aria-label={t().label}>
			<div class="setup-run__jobs" aria-hidden="true">
				<For each={runners}>
					{(runner, i) => (
						<div class={{ 'setup-run__job': true, 'is-open': i() === 0 }}>
							<span class="setup-run__check" />
							<span>
								{t().job} <span class="setup-run__muted">({runner})</span>
							</span>
						</div>
					)}
				</For>
			</div>
			<div class="setup-run__steps" aria-hidden="true">
				<For each={steps}>
					{(step) => (
						<div class={{ 'setup-run__step': true, 'is-ours': step.startsWith('nsgo-dev/') }}>
							<span class="setup-run__check" />
							<code>Run {step}</code>
						</div>
					)}
				</For>
				<div class="setup-run__out">
					<div>
						<p class="setup-run__label">{t().outputs}</p>
						<code>
							<span>source</span> release
						</code>
						<code>
							<span>channel</span> stable
						</code>
						<code>
							<span>cache-hit</span> true
						</code>
					</div>
					<div>
						<p class="setup-run__label">{t().env}</p>
						<code>
							<span>PATH</span> + nsgo
						</code>
						<code>
							<span>NSGO_DOWNLOADS_DIR</span>
						</code>
					</div>
				</div>
			</div>
		</figure>
	);
}
