// The services nsgo-cloudflare covers, laid out as the logo: four tiles turning
// around the one session they share. What each covers is from its docs'
// services page; a tile's services are packages under services/.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import SectionHead from '../../../src/kit/components/home/SectionHead';
import { hrefIn } from '../../../src/kit/site';
import type { Lang } from '../../../src/kit/locales';

type Tile = { title: string; items: [name: string, covers: string][] };

const words = {
	en: {
		eyebrow: 'Services',
		title: 'Every service is a package',
		text: 'Each has a Client that works without a UI and a View that fills a page of your app. You link only the ones you import.',
		session: 'One session',
		sessionText: 'signs in for every client and view',
		more: 'What each one does',
	},
	zh: {
		eyebrow: '服务',
		title: '每项服务都是一个包',
		text: '每个包都有不需要界面就能用的 Client，和填满一个页面的 View。应用只会链接你导入的那些。',
		session: '一个会话',
		sessionText: '供所有客户端和界面登录',
		more: '每项服务能做什么',
	},
};

const tiles: Record<'en' | 'zh', Tile[]> = {
	en: [
		{
			title: 'Compute and AI',
			items: [
				['Workers', 'versions, routes, live logs'],
				['Durable Objects', 'objects and an SQL console'],
				['Workflows', 'instances, step by step'],
				['Pages', 'deployments and their logs'],
				['Queues', 'consumers and messages'],
				['Workers AI', 'the models and a playground'],
				['AI Gateway', 'gateways and their logs'],
			],
		},
		{
			title: 'Storage',
			items: [
				['R2', 'buckets and an object browser'],
				['D1', 'tables, SQL and time travel'],
				['KV', 'namespaces, keys and values'],
				['Hyperdrive', 'connections and caching'],
				['Vectorize', 'indexes, vectors and queries'],
			],
		},
		{
			title: 'Security and account',
			items: [
				['Access', 'applications and policies'],
				['Tunnels', 'hostnames and connectors'],
				['Turnstile', 'widgets and their secrets'],
				['API tokens', 'of the user and the account'],
				['Audit log', 'who changed what'],
			],
		},
		{
			title: 'Websites',
			items: [
				['Overview', 'status, traffic, cache, SSL/TLS'],
				['DNS', 'records, zone file import and export'],
				['Email Routing', 'rules, addresses, the catch-all'],
				['Rules', 'redirects, rewrites, headers, cache'],
				['Firewall', 'WAF and IP rules, security events'],
			],
		},
	],
	zh: [
		{
			title: '计算与 AI',
			items: [
				['Workers', '版本、路由、实时日志'],
				['Durable Objects', '对象与 SQL 控制台'],
				['Workflows', '实例的每一步'],
				['Pages', '部署与构建日志'],
				['队列', '消费者与消息'],
				['Workers AI', '模型目录与试用'],
				['AI Gateway', '网关及其日志'],
			],
		},
		{
			title: '存储',
			items: [
				['R2', '存储桶与对象浏览'],
				['D1', '表、SQL 与时间回溯'],
				['KV', '命名空间、键与值'],
				['Hyperdrive', '连接与缓存'],
				['Vectorize', '索引、向量与查询'],
			],
		},
		{
			title: '安全与账户',
			items: [
				['Access', '应用与策略'],
				['隧道', '主机名与连接器'],
				['Turnstile', '小组件及其密钥'],
				['API 令牌', '用户与账户的令牌'],
				['审计日志', '谁改了什么'],
			],
		},
		{
			title: '网站',
			items: [
				['概览', '状态、流量、缓存、SSL/TLS'],
				['DNS', '记录，区域文件导入导出'],
				['电子邮件路由', '规则、地址与兜底规则'],
				['规则', '重定向、重写、标头、缓存'],
				['防火墙', 'WAF 与 IP 规则、安全事件'],
			],
		},
	],
};

export default function Services(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];

	return (
		<section class="section" id="services">
			<div class="container">
				<SectionHead eyebrow={t().eyebrow} title={t().title} text={t().text} />
				<div class="cf-services">
					<p class="cf-services__session">
						<strong>{t().session}</strong>
						<span>{t().sessionText}</span>
					</p>
					<For each={tiles[lang()]}>
						{(tile) => (
							<div class="cf-services__tile">
								<h3>{tile.title}</h3>
								<ul>
									<For each={tile.items}>
										{([name, covers]) => (
											<li>
												<b>{name}</b>
												<span>{covers}</span>
											</li>
										)}
									</For>
								</ul>
							</div>
						)}
					</For>
				</div>
				<p class="cf-services__more">
					<a href={hrefIn('docs/services/', props.lang as Lang, 'cloudflare').href}>{t().more}</a>
				</p>
			</div>
		</section>
	);
}
