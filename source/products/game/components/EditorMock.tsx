// Interactive Scene Editor + YAML mock for the NSGo Game home page's workflow
// split section: click an entity in the scene hierarchy to inspect its plain-text
// YAML definition in real time.
import type { JSX } from '@solidjs/web';
import { createSignal, For } from 'solid-js';

interface EntityItem {
	id: string;
	name: string;
	kind: string;
	color: string;
	yaml: string;
}

const entities: EntityItem[] = [
	{
		id: 'hero',
		name: 'Hero',
		kind: 'Sprite2D',
		color: '#2997ff',
		yaml: `id: hero
kind: sprite
position: [48, 124]
atlas: sprites.json
animation: hero_run
body:
  collider: [12, 16]
  gravity: 680`,
	},
	{
		id: 'camera',
		name: 'MainCamera',
		kind: 'Camera2D',
		color: '#8b5cf6',
		yaml: `id: main_camera
kind: camera2d
viewport: [320, 180]
follow: hero
smoothing: 0.14
bounds: level1.tmj`,
	},
	{
		id: 'gem',
		name: 'CrystalGem',
		kind: 'Prefab',
		color: '#14b8a6',
		yaml: `id: gem_04
prefab: prefabs/gem.yaml
position: [216, 88]
score: 100
sound: asset:sfx_gem.wav`,
	},
	{
		id: 'vars',
		name: 'vars.yaml',
		kind: 'Tuning',
		color: '#f59e0b',
		yaml: `version: 1
vars:
  run_speed: 98
  jump_velocity: -265
  coyote_ms: 90
  jump_buffer_ms: 110`,
	},
];

const words = {
	en: {
		label: 'NSGo Scene Editor hierarchy beside plain-text YAML inspector',
		title: 'go tool game editor',
		hierarchy: 'Scene',
		yaml: 'YAML',
	},
	zh: {
		label: 'NSGo 场景编辑器层级面板与纯文本 YAML 检查器',
		title: 'go tool game editor',
		hierarchy: '场景层级',
		yaml: 'YAML',
	},
};

export default function EditorMock(props: { lang: string }): JSX.Element {
	const t = () => (props.lang === 'zh' ? words.zh : words.en);
	const [selected, setSelected] = createSignal<string>('hero');
	const current = () => entities.find((e) => e.id === selected()) ?? entities[0];

	return (
		<figure class="game-editor" aria-label={t().label}>
			<div class="game-editor__window">
				<div class="game-editor__bar" aria-hidden="true">
					<span class="game-stage__dots">
						<span />
						<span />
						<span />
					</span>
					<span class="game-editor__cmd">{t().title}</span>
					<span class="game-editor__pill">scene.yaml</span>
				</div>
				<div class="game-editor__body">
					<div class="game-editor__tree" role="tablist" aria-label={t().hierarchy}>
						<span class="game-editor__section">{t().hierarchy}</span>
						<For each={entities}>
							{(item) => (
								<button
									type="button"
									role="tab"
									aria-selected={selected() === item.id ? 'true' : 'false'}
									class={{ 'game-editor__node': true, 'is-selected': selected() === item.id }}
									onClick={() => setSelected(item.id)}
								>
									<span class="game-editor__swatch" style={{ background: item.color }} aria-hidden="true" />
									<span class="game-editor__name">{item.name}</span>
									<span class="game-editor__kind">{item.kind}</span>
								</button>
							)}
						</For>
					</div>
					<div class="game-editor__inspector">
						<div class="game-editor__inspector-head" aria-hidden="true">
							<span>{current().name}</span>
							<span>{t().yaml}</span>
						</div>
						<pre class="game-editor__yaml">
							<code>{current().yaml}</code>
						</pre>
					</div>
				</div>
			</div>
		</figure>
	);
}
