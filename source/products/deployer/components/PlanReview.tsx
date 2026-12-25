// The hero of NSGo Deployer: one app's plan on a sheet, with the releases
// before it behind, as the logo's trailing shapes. The reader picks where it
// goes and what to do, reads the changes and applies them. Resources and
// fields are named as each platform package of nsgo-deployer names them.
import type { JSX } from '@solidjs/web';
import { createSignal, For, onCleanup, Show } from 'solid-js';

type Verb = 'deploy' | 'rollback' | 'destroy';
type Act = 'create' | 'update' | 'delete';

interface Field {
	path: string;
	old?: string;
	now?: string;
	/** Changed on the platform since the last deploy. */
	drift?: boolean;
}

interface Change {
	act: Act;
	resource: string;
	fields: Field[];
}

interface Target {
	id: string;
	platform: { en: string; zh: string };
	destination: string;
	plans: Record<Verb, Change[]>;
}

const V1 = 'ghcr.io/acme/web:2.8.1';
const V2 = 'ghcr.io/acme/web:2.9.0';
const machines = [1, 2, 3].map((n) => `Machine/web-${n}`);
const env = '…env[LOG_LEVEL].value';
const image = '…containers[web].image';

const targets: Target[] = [
	{
		id: 'staging',
		platform: { en: 'Kubernetes', zh: 'Kubernetes' },
		destination: 'Kubernetes context staging, namespace web',
		plans: {
			deploy: [
				{
					act: 'update',
					resource: 'Deployment/web',
					fields: [
						{ path: 'spec.replicas', old: '5', now: '3', drift: true },
						{ path: env, old: 'debug', now: 'info' },
						{ path: image, old: V1, now: V2 },
					],
				},
			],
			rollback: [
				{
					act: 'update',
					resource: 'Deployment/web',
					fields: [
						{ path: env, old: 'info', now: 'debug' },
						{ path: image, old: V2, now: V1 },
					],
				},
			],
			destroy: [
				{ act: 'delete', resource: 'Deployment/web', fields: [] },
				{ act: 'delete', resource: 'Service/web', fields: [] },
			],
		},
	},
	{
		id: 'production',
		platform: { en: 'Fly.io', zh: 'Fly.io' },
		destination: 'Fly.io organization acme, region nrt',
		plans: {
			deploy: machines.map((resource) => ({
				act: 'update',
				resource,
				fields: [{ path: 'image', old: V1, now: V2 }],
			})),
			rollback: machines.map((resource) => ({
				act: 'update',
				resource,
				fields: [{ path: 'image', old: V2, now: V1 }],
			})),
			destroy: [...machines, 'App/web'].map((resource) => ({ act: 'delete', resource, fields: [] })),
		},
	},
	{
		id: 'canary',
		platform: { en: 'Railway', zh: 'Railway' },
		destination: 'Railway project 1b4e28ba…, environment canary',
		plans: {
			deploy: [
				{
					act: 'update',
					resource: 'Service/web',
					fields: [
						{ path: 'source.image', old: V1, now: V2 },
						{ path: 'variables.LOG_LEVEL', old: 'debug', now: 'info' },
					],
				},
			],
			rollback: [{ act: 'update', resource: 'Service/web', fields: [{ path: 'source.image', old: V2, now: V1 }] }],
			destroy: [{ act: 'delete', resource: 'Service/web', fields: [{ path: 'source.image', old: V2 }] }],
		},
	},
	{
		id: 'office',
		platform: { en: 'Docker server', zh: 'Docker 服务器' },
		destination: 'Docker on deploy@box.example.com:22',
		plans: {
			deploy: [
				{ act: 'create', resource: 'Container/web.5.1', fields: [{ path: 'image', old: V1, now: V2 }] },
				{ act: 'update', resource: 'Route/web', fields: [{ path: 'targets[0]', old: 'web.4.1', now: 'web.5.1' }] },
				{ act: 'delete', resource: 'Container/web.4.1', fields: [] },
			],
			rollback: [
				{ act: 'create', resource: 'Container/web.6.1', fields: [{ path: 'image', old: V2, now: V1 }] },
				{ act: 'update', resource: 'Route/web', fields: [{ path: 'targets[0]', old: 'web.5.1', now: 'web.6.1' }] },
				{ act: 'delete', resource: 'Container/web.5.1', fields: [] },
			],
			destroy: [
				{ act: 'delete', resource: 'Route/web', fields: [] },
				{ act: 'delete', resource: 'Container/web.5.1', fields: [] },
			],
		},
	},
];

const verbs: Verb[] = ['deploy', 'rollback', 'destroy'];

const words = {
	en: {
		aria: 'A plan to read and apply: choose a target and an action',
		targets: 'Target',
		actions: 'Action',
		verb: { deploy: 'Deploy', rollback: 'Roll back', destroy: 'Destroy' },
		title: { deploy: 'Deploy web', rollback: 'Roll back web to 2.8.1', destroy: 'Destroy web' },
		act: { create: 'Create', update: 'Update', delete: 'Delete' },
		drift: 'Changed outside',
		apply: (n: number) => `Apply ${n} ${n === 1 ? 'change' : 'changes'}`,
		applying: 'Waiting until healthy',
		removing: 'Applying',
		done: { deploy: 'Deployed and healthy', rollback: 'Rolled back and healthy', destroy: 'Destroyed' },
		idle: 'Nothing has changed yet',
		again: 'Plan again',
	},
	zh: {
		aria: '一份可以查看并应用的计划：选择目标和操作',
		targets: '目标',
		actions: '操作',
		verb: { deploy: '部署', rollback: '回滚', destroy: '销毁' },
		title: { deploy: '部署 web', rollback: '将 web 回滚到 2.8.1', destroy: '销毁 web' },
		act: { create: '创建', update: '更新', delete: '删除' },
		drift: '外部修改',
		apply: (n: number) => `应用 ${n} 项变更`,
		applying: '等待健康',
		removing: '正在应用',
		done: { deploy: '已部署，运行健康', rollback: '已回滚，运行健康', destroy: '已销毁' },
		idle: '目前什么都没有改',
		again: '重新计划',
	},
};

export default function PlanReview(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];
	const [targetId, setTargetId] = createSignal(targets[0].id);
	const [verb, setVerb] = createSignal<Verb>('deploy');
	/** How many changes are made; undefined before the plan is applied. */
	const [made, setMade] = createSignal<number | undefined>(undefined);
	const [done, setDone] = createSignal(false);

	const target = () => targets.find((x) => x.id === targetId()) ?? targets[0];
	const plan = () => target().plans[verb()];

	let timer: ReturnType<typeof setTimeout> | undefined;
	const reset = () => {
		clearTimeout(timer);
		setMade(undefined);
		setDone(false);
	};
	onCleanup(() => clearTimeout(timer));

	const apply = () => {
		const total = plan().length;
		const step = (n: number) => {
			setMade(n);
			timer = setTimeout(() => (n < total ? step(n + 1) : setDone(true)), n < total ? 420 : 900);
		};
		step(0);
	};
	const status = () => {
		if (done()) return t().done[verb()];
		if (made() === undefined) return t().idle;
		return verb() === 'destroy' ? t().removing : t().applying;
	};

	return (
		<figure class="deployer-plan" aria-label={t().aria}>
			<div class="deployer-plan__targets" role="group" aria-label={t().targets}>
				<For each={targets}>
					{(x) => (
						<button
							type="button"
							class="deployer-plan__target"
							aria-pressed={x.id === targetId() ? 'true' : 'false'}
							onClick={() => {
								reset();
								setTargetId(x.id);
							}}
						>
							<strong>{x.platform[lang()]}</strong>
							<span>{x.id}</span>
						</button>
					)}
				</For>
			</div>

			<div class="deployer-plan__stack">
				<span class="deployer-plan__ghost" aria-hidden="true">
					<i>2.8.0</i>
				</span>
				<span class="deployer-plan__ghost" aria-hidden="true">
					<i>2.8.1</i>
				</span>
				<div class="deployer-plan__sheet">
					<div class="deployer-plan__head">
						<h2 class="deployer-plan__title">{t().title[verb()]}</h2>
						<div class="deployer-plan__verbs" role="group" aria-label={t().actions}>
							<For each={verbs}>
								{(v) => (
									<button
										type="button"
										aria-pressed={v === verb() ? 'true' : 'false'}
										onClick={() => {
											reset();
											setVerb(v);
										}}
									>
										{t().verb[v]}
									</button>
								)}
							</For>
						</div>
					</div>

					<ol class="deployer-plan__changes">
						<For each={plan()}>
							{(change, i) => (
								<li class={{ 'deployer-plan__change': true, [`is-${change.act}`]: true, 'is-made': (made() ?? 0) > i() }}>
									<p class="deployer-plan__resource">
										<b>{t().act[change.act]}</b>
										<code>{change.resource}</code>
									</p>
									<Show when={change.fields.length > 0}>
										<dl>
											<For each={change.fields}>
												{(f) => (
													<div>
														<dt>{f.path}</dt>
														<dd>
															<Show when={f.old}>
																<del>{f.old}</del>
															</Show>
															<Show when={f.now}>
																<ins>{f.now}</ins>
															</Show>
															<Show when={f.drift}>
																<em>{t().drift}</em>
															</Show>
														</dd>
													</div>
												)}
											</For>
										</dl>
									</Show>
								</li>
							)}
						</For>
					</ol>

					<div class="deployer-plan__foot">
						<p class="deployer-plan__where">
							<span>{target().destination}</span>
							<span class={{ 'deployer-plan__status': true, 'is-busy': made() !== undefined && !done(), 'is-done': done() }} role="status">
								{status()}
							</span>
						</p>
						<button
							type="button"
							class={{ 'deployer-plan__apply': true, 'is-again': done() }}
							disabled={made() !== undefined && !done()}
							onClick={() => (done() ? reset() : apply())}
						>
							{done() ? t().again : t().apply(plan().length)}
						</button>
					</div>
				</div>
			</div>
		</figure>
	);
}
