// The hero of NSGo Cloudflare: one window that holds a single service, the
// whole console, or the console with a page of the app's own, and the Go that
// makes it so. The services stand in the order of console.Services() in
// nsgo-cloudflare, and their rows are of cftest.Demo()'s made-up account.
import type { JSX } from '@solidjs/web';
import { createMemo, createSignal, For, Show } from 'solid-js';

type Mode = 'one' | 'console' | 'own';
type Words = string | { en: string; zh: string };
type Row = [name: string, detail: Words, state?: 'good' | 'warn' | 'bad'];

interface Service {
	id: string;
	section: { en: string; zh: string };
	title: Words;
	rows: Row[];
}

const domains = { en: 'Domains', zh: '域名' };
const compute = { en: 'Compute', zh: '计算' };
const storage = { en: 'Storage', zh: '存储' };
const ai = { en: 'AI', zh: 'AI' };
const security = { en: 'Network and security', zh: '网络与安全' };
const manage = { en: 'Manage account', zh: '管理账户' };

const active = { en: 'Active', zh: '已激活' };
const standard = { en: 'Standard', zh: '标准' };

const services: Service[] = [
	{
		id: 'zones',
		section: domains,
		title: { en: 'Websites', zh: '网站' },
		rows: [
			['example.com', active, 'good'],
			['acme-shop.example', active, 'good'],
			['status.example.net', { en: 'Paused', zh: '已暂停' }, 'warn'],
			['launch.example.org', { en: 'Pending', zh: '待激活' }, 'warn'],
		],
	},
	{
		id: 'workers',
		section: compute,
		title: 'Workers',
		rows: [
			['acme-api', 'fetch, scheduled'],
			['auth', 'fetch'],
			['docs-search', 'fetch'],
			['image-resizer', 'fetch'],
			['order-queue', 'queue'],
			['webhooks', 'fetch, email'],
		],
	},
	{ id: 'durableobjects', section: compute, title: 'Durable Objects', rows: [['RateLimiter', 'acme-api'], ['IndexLock', 'docs-search']] },
	{
		id: 'workflows',
		section: compute,
		title: 'Workflows',
		rows: [
			['order-fulfilment', 'acme-api'],
			['image-pipeline', 'image-resizer'],
			['weekly-digest', 'acme-api'],
			['onboarding', 'auth'],
		],
	},
	{
		id: 'pages',
		section: compute,
		title: 'Pages',
		rows: [
			['acme-docs', 'docs.example.com'],
			['acme-storefront', 'shop.example.com'],
			['status-page', ''],
			['launch-party', ''],
		],
	},
	{
		id: 'queues',
		section: compute,
		title: { en: 'Queues', zh: '队列' },
		rows: [
			['orders', 'order-worker'],
			['orders-failed', ''],
			['image-uploads', { en: 'Paused', zh: '已暂停' }, 'warn'],
			['newsletter', ''],
		],
	},
	{
		id: 'r2',
		section: storage,
		title: { en: 'R2 object storage', zh: 'R2 对象存储' },
		rows: [
			['acme-assets', standard],
			['acme-backups', { en: 'Infrequent Access', zh: '不频繁访问' }],
			['acme-customer-records', standard],
			['acme-lakehouse', standard],
		],
	},
	{ id: 'd1', section: storage, title: { en: 'D1 databases', zh: 'D1 数据库' }, rows: [['acme-prod', ''], ['acme-staging', '']] },
	{ id: 'kv', section: storage, title: 'Workers KV', rows: [['acme-api-cache', ''], ['acme-docs-assets', ''], ['feature-flags', ''], ['sessions', '']] },
	{
		id: 'hyperdrive',
		section: storage,
		title: 'Hyperdrive',
		rows: [
			['acme-orders', 'orders.db.example.com'],
			['acme-billing', 'billing.db.example.com'],
			['acme-catalog', 'aws.connect.example.net'],
		],
	},
	{ id: 'vectorize', section: storage, title: 'Vectorize', rows: [['acme-docs-search', 'cosine'], ['product-images', 'euclidean'], ['support-tickets', 'cosine']] },
	{
		id: 'workersai',
		section: ai,
		title: 'Workers AI',
		rows: [
			['gpt-oss-120b', 'Text Generation'],
			['flux-1-schnell', 'Text-to-Image'],
			['bge-m3', 'Text Embeddings'],
			['m2m100-1.2b', 'Translation'],
		],
	},
	{ id: 'aigateway', section: ai, title: 'AI Gateway', rows: [['default', ''], ['production', ''], ['support-bot', ''], ['experiments', '']] },
	{
		id: 'access',
		section: security,
		title: 'Access',
		rows: [
			['Grafana', 'grafana.example.com'],
			['Admin', 'admin.example.com/internal'],
			['Deploy hooks', 'hooks.example.com'],
			['Staging', '*.staging.example.com'],
		],
	},
	{
		id: 'tunnels',
		section: security,
		title: { en: 'Tunnels', zh: '隧道' },
		rows: [
			['office-gateway', { en: 'Healthy', zh: '正常' }, 'good'],
			['home-lab', { en: 'Degraded', zh: '降级' }, 'warn'],
			['staging', { en: 'Down', zh: '已断开' }, 'bad'],
			['ci-runner', { en: 'Inactive', zh: '未启用' }],
		],
	},
	{ id: 'turnstile', section: security, title: 'Turnstile', rows: [['Sign in', 'example.com'], ['Newsletter', 'example.com'], ['Checkout', 'shop.example.com']] },
	{ id: 'tokens', section: manage, title: { en: 'API tokens', zh: 'API 令牌' }, rows: [['DNS automation', ''], ['Backup to R2', ''], ['CI deploys', ''], ['Log shipping', '']] },
	{
		id: 'audit',
		section: manage,
		title: { en: 'Audit log', zh: '审计日志' },
		rows: [
			['Update DNS record', 'www.example.com'],
			['Upload Worker script', 'acme-api'],
			['Delete R2 bucket', 'acme-archive'],
		],
	},
];

/** The page the embedding guide adds. */
const own: Service = {
	id: 'oncall',
	section: { en: 'My company', zh: '我的公司' },
	title: { en: 'On call', zh: '值班' },
	rows: [
		['Dana', { en: 'This week', zh: '本周' }, 'good'],
		['Lee', { en: 'Next week', zh: '下周' }],
	],
};

/** A website's records, for the window that shows one service. */
const dns: Service = {
	id: 'dns',
	section: domains,
	title: { en: 'DNS records', zh: 'DNS 记录' },
	rows: [
		['example.com', 'A  192.0.2.10'],
		['example.com', 'AAAA  2001:db8::10'],
		['www.example.com', 'CNAME  example.com'],
		['docs.example.com', 'CNAME  acme-docs.pages.dev'],
		['staging.example.com', 'A  192.0.2.24'],
		['example.com', 'MX  mail.example.com'],
	],
};

const code: Record<Mode, string> = {
	one: 'dns.View{Session: s, ZoneID: zoneID, ZoneName: "example.com"}',
	console: 'console.View{Session: s}',
	own: 'console.View{Session: s, Services: append(console.Services(), onCall())}',
};

const modes: Mode[] = ['one', 'console', 'own'];

const words = {
	en: {
		aria: 'One service, the whole console, or the console with a page of your own, in one window',
		mode: { one: 'One service', console: 'Whole console', own: 'Plus your page' },
		modes: 'What the window shows',
		services: 'Services',
	},
	zh: {
		aria: '同一个窗口里可以是一项服务、整个控制台，或者加上你自己页面的控制台',
		mode: { one: '一项服务', console: '整个控制台', own: '加上你的页面' },
		modes: '窗口显示的内容',
		services: '服务',
	},
};

export default function Console(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];
	const say = (w: Words) => (typeof w === 'string' ? w : w[lang()]);

	const [mode, setMode] = createSignal<Mode>('console');
	const [chosen, setChosen] = createSignal('workers');

	const listed = createMemo(() => (mode() === 'own' ? [...services, own] : services));
	const service = createMemo(() => (mode() === 'one' ? dns : (listed().find((x) => x.id === chosen()) ?? services[1])));
	let side: HTMLDivElement | undefined;
	const pick = (m: Mode) => {
		setMode(m);
		setChosen(m === 'own' ? own.id : 'workers');
		// The app's own page comes last, so the list opens at its end.
		requestAnimationFrame(() => {
			const end = m === 'own';
			side?.scrollTo(end ? side.scrollWidth : 0, end ? side.scrollHeight : 0);
		});
	};

	return (
		<figure class="cf-console" aria-label={t().aria}>
			<div class="cf-console__modes" role="group" aria-label={t().modes}>
				<For each={modes}>
					{(m) => (
						<button type="button" aria-pressed={m === mode() ? 'true' : 'false'} onClick={() => pick(m)}>
							{t().mode[m]}
						</button>
					)}
				</For>
			</div>
			<div class={{ 'cf-console__window': true, 'is-one': mode() === 'one' }}>
				<Show when={mode() !== 'one'}>
					<div class="cf-console__side" ref={(el) => (side = el)} role="group" aria-label={t().services}>
						<For each={listed()}>
							{(x, i) => (
								<>
									<Show when={listed()[i() - 1]?.section !== x.section}>
										<p>{say(x.section)}</p>
									</Show>
									<button type="button" aria-pressed={x.id === service().id ? 'true' : 'false'} onClick={() => setChosen(x.id)}>
										{say(x.title)}
									</button>
								</>
							)}
						</For>
					</div>
				</Show>
				<div class="cf-console__view">
					<h2>{say(service().title)}</h2>
					<ul>
						<For each={service().rows}>
							{([name, detail, state]) => (
								<li>
									<b>{name}</b>
									<Show when={detail}>
										<span class={state ? `is-${state}` : undefined}>{say(detail)}</span>
									</Show>
								</li>
							)}
						</For>
					</ul>
				</div>
			</div>
			<code class="cf-console__code">{code[mode()]}</code>
		</figure>
	);
}
