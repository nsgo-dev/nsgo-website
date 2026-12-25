// What a deploy creates on each platform, what a rollback restores and what
// the platform has to have, from the table in nsgo-deployer's README. Each
// platform leads to its docs page.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import SectionHead from '../../../src/kit/components/home/SectionHead';
import { hrefIn } from '../../../src/kit/site';
import type { Lang } from '../../../src/kit/locales';

interface Platform {
	docs: string;
	name: string;
	creates: string;
	restores: string;
	needs: string;
}

const words = {
	en: {
		eyebrow: 'Platforms',
		title: 'The same image, four places to run it',
		text: 'It calls each platform’s own API, and reaches a Docker server over SSH.',
		creates: 'Creates',
		restores: 'Rolls back',
		needs: 'Needs',
	},
	zh: {
		eyebrow: '平台',
		title: '同一个镜像，四处可运行',
		text: '它直接调用各平台自己的 API，Docker 服务器则通过 SSH 连接。',
		creates: '创建',
		restores: '回滚',
		needs: '需要',
	},
};

const platforms: Record<'en' | 'zh', Platform[]> = {
	en: [
		{
			docs: 'docs/kubernetes/',
			name: 'Kubernetes',
			creates: 'A Deployment, a Service if the app has a port, and a Secret if it has secrets',
			restores: 'The whole Pod template, from the ReplicaSets',
			needs: 'A kubeconfig and an existing namespace',
		},
		{
			docs: 'docs/fly/',
			name: 'Fly.io',
			creates: 'One app with a Machine per replica in one region, and public addresses if you ask',
			restores: 'The whole Machine config, from the Machines’ versions',
			needs: 'A login or a token',
		},
		{
			docs: 'docs/railway/',
			name: 'Railway',
			creates: 'One service in a project and environment you have, and a Railway domain if you ask',
			restores: 'The image only',
			needs: 'A login or a token',
		},
		{
			docs: 'docs/docker-server/',
			name: 'Docker server',
			creates: 'Containers behind a shared kamal-proxy, with Let’s Encrypt certificates for your domains',
			restores: 'Image, variables, port and health path, for up to five earlier releases',
			needs: 'Linux with Docker 25 or newer, SSH, and ports 80 and 443 free',
		},
	],
	zh: [
		{
			docs: 'docs/kubernetes/',
			name: 'Kubernetes',
			creates: '一个 Deployment；应用有端口时加一个 Service，有密钥时加一个 Secret',
			restores: '整个 Pod 模板，来自 ReplicaSet',
			needs: 'kubeconfig 和一个已有的命名空间',
		},
		{
			docs: 'docs/fly/',
			name: 'Fly.io',
			creates: '一个应用，每个副本一台 Machine，都在同一个区域；可以加上公网地址',
			restores: '整个 Machine 配置，来自 Machine 的历史版本',
			needs: '登录或令牌',
		},
		{
			docs: 'docs/railway/',
			name: 'Railway',
			creates: '在已有的项目和环境里创建一个服务；可以加上 Railway 域名',
			restores: '只有镜像',
			needs: '登录或令牌',
		},
		{
			docs: 'docs/docker-server/',
			name: 'Docker 服务器',
			creates: '共用的 kamal-proxy 后面的容器，并为你的域名申请 Let’s Encrypt 证书',
			restores: '镜像、变量、端口和健康检查路径，最多可回到之前的五个版本',
			needs: '装有 Docker 25 或更新版本的 Linux、SSH，以及空闲的 80 和 443 端口',
		},
	],
};

export default function PlatformTable(props: { lang: string }): JSX.Element {
	const lang = () => (props.lang === 'zh' ? 'zh' : 'en');
	const t = () => words[lang()];

	return (
		<section class="section" id="platforms">
			<div class="container">
				<SectionHead eyebrow={t().eyebrow} title={t().title} text={t().text} />
				<ul class="deployer-platforms">
					<For each={platforms[lang()]}>
						{(p) => (
							<li>
								<h3>
									<a href={hrefIn(p.docs, props.lang as Lang, 'deployer').href}>{p.name}</a>
								</h3>
								<dl>
									<div>
										<dt>{t().creates}</dt>
										<dd>{p.creates}</dd>
									</div>
									<div>
										<dt>{t().restores}</dt>
										<dd>{p.restores}</dd>
									</div>
									<div>
										<dt>{t().needs}</dt>
										<dd>{p.needs}</dd>
									</div>
								</dl>
							</li>
						)}
					</For>
				</ul>
			</div>
		</section>
	);
}
