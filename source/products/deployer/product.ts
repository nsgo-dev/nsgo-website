// NSGo Deployer's product of the site, at /deployer/: a container image put on
// Kubernetes, Fly.io, Railway or a Docker server after its plan is read, with
// the docs of nsgo-dev/nsgo-deployer's docs/public/. Every fact comes from that
// repository's README, docs and code; keep both languages saying the same
// thing. No version is released, so nothing here offers a download.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-deployer';

/** The project file of the README, without the server's domains. */
const projectFile = `app:
  name: web
  image: ghcr.io/acme/web:2.9.0
  port: 8080
  healthPath: /healthz
  env:
    LOG_LEVEL: info
  secrets: [DATABASE_URL]

targets:
  production:
    fly: {org: acme, region: nrt, public: true}
    replicas: 3
  staging:
    k8s: {context: staging, namespace: web}
  office:
    dockerhost: {host: box.example.com, user: deploy}`;

const cliCode = {
	en: `go install github.com/nsgo-dev/nsgo-deployer/cmd/nsgo-deploy@latest

nsgo-deploy plan production      # what would change
nsgo-deploy apply production     # ask, then deploy
nsgo-deploy rollback production  # last healthy release

# in CI, with the image that was just built
nsgo-deploy apply production -yes \\
  -image "ghcr.io/acme/web@$DIGEST"`,
	zh: `go install github.com/nsgo-dev/nsgo-deployer/cmd/nsgo-deploy@latest

nsgo-deploy plan production      # 只看会改什么
nsgo-deploy apply production     # 确认后再部署
nsgo-deploy rollback production  # 回到上一个健康版本

# 在 CI 里，部署刚刚构建的镜像
nsgo-deploy apply production -yes \\
  -image "ghcr.io/acme/web@$DIGEST"`,
};

const appCode = {
	en: `git clone ${repo}
cd nsgo-deployer
go run ./apps/deployer

# with made-up targets, deploying to memory
go run -tags demo ./apps/deployer`,
	zh: `git clone ${repo}
cd nsgo-deployer
go run ./apps/deployer

# 用虚构的目标体验，只部署到内存里
go run -tags demo ./apps/deployer`,
};

const libraryCode = `target, err := fly.New(fly.Config{
	Token: deployer.NewSecret(token), Org: "acme", Region: "nrt",
})
if err != nil {
	return err
}
plan, err := target.Plan(ctx, app)
if err != nil {
	return err
}
for _, c := range plan.Changes {
	fmt.Println(c.Action, c.Resource)
}
return plan.Apply(ctx, func(e deployer.Event) {
	fmt.Println(e.Message)
})`;

const viewCode = {
	en: `model := deployview.Bind(cx, target, app)

// shown beside the button that applies a plan
model.Destination = "Fly.io organization acme, region nrt"

deployview.Panel{Model: model}`,
	zh: `model := deployview.Bind(cx, target, app)

// 显示在应用计划的按钮旁边
model.Destination = "Fly.io organization acme, region nrt"

deployview.Panel{Model: model}`,
};

const fileColors = ['#db2777', '#7c3aed', '#d97706'];
const trustColors = ['#e0386b', '#0d9488', '#7c3aed', '#d97706'];
const limitColors = ['#64748b', '#64748b', '#64748b', '#64748b'];
const paint = <T,>(items: T[], colors: string[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'deployer',
	name: 'NSGo Deployer',
	group: 'libraries',
	tags: ['libraries', 'apps', 'tools'],
	tagline: {
		en: 'Deploy a container image to four platforms, and see every change first',
		zh: '把容器镜像部署到四种平台，每一处变更都先看清楚',
	},
	title: {
		en: 'NSGo Deployer: read the plan, then deploy to Kubernetes, Fly.io, Railway or Docker',
		zh: 'NSGo Deployer：先看计划，再部署到 Kubernetes、Fly.io、Railway 或 Docker',
	},
	description: {
		en: 'Deploy a container image to Kubernetes, Fly.io, Railway or a plain Docker server, and see every change before it is made. A command line tool, a desktop app, a Go library and a view for your own NSGo app, with no state file, server or agent.',
		zh: '把容器镜像部署到 Kubernetes、Fly.io、Railway 或一台普通的 Docker 服务器，每一处变更都先看清楚再执行。提供命令行工具、桌面应用、Go 库和可以嵌入 NSGo 应用的视图，没有状态文件，也不需要服务端或代理程序。',
	},
	logo: './products/deployer/assets/logo.png',
	theme: {
		palette: {
			dark: '#ff7d9f',
			light: '#c02453',
			gradientDark: 'linear-gradient(100deg, #ffd9e3 0%, #ff8fac 46%, #f0436f 100%)',
			gradientLight: 'linear-gradient(100deg, #ef6489 0%, #d02f60 48%, #9f1740 100%)',
			ctaDark: '#d02f60',
			ctaLight: '#c02453',
		},
		hero: 'center',
		backdrop: 'paper',
		surface: 'hairline',
	},
	public: './products/deployer/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: {
		copyright: '© 2026 ONEO',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: {
			en: ['Read the plan.', 'Then ship it.'],
			zh: ['先看计划，', '再部署。'],
		},
		lead: {
			en: 'Put a container image on Kubernetes, Fly.io, Railway or your own Docker server. Every deploy, rollback and removal is a plan first, and nothing changes until you apply it.',
			zh: '把容器镜像部署到 Kubernetes、Fly.io、Railway 或你自己的 Docker 服务器。每次部署、回滚和删除都先是一份计划，你确认之前什么都不会改。',
		},
		actions: [
			{ label: { en: 'Get started', zh: '快速开始' }, href: 'docs/getting-started/' },
			{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
		],
		chips: {
			en: ['No state file', 'No server', 'No agent', 'Apache-2.0'],
			zh: ['没有状态文件', '不需要服务端', '不需要代理程序', 'Apache-2.0'],
		},
		visual: './products/deployer/components/PlanReview.tsx',
		sections: {
			en: [
				{
					type: 'split',
					id: 'project-file',
					eyebrow: 'Project file',
					title: 'Describe the app once',
					text: 'nsgo-deployer.yaml says what to run and where. Commit it, and any machine can plan the next deploy.',
					items: paint(
						[
							{ icon: 'map-pin', title: 'One app, many targets', text: 'Name each place yourself. A target can add variables of its own and set its own replica count.' },
							{ icon: 'key-round', title: 'Names of secrets, never values', text: 'Values come from the environment or the app, and a plan shows only [secret].' },
							{ icon: 'spell-check', title: 'A typo is an error', text: 'An unknown key stops the plan, so no setting is dropped in silence.' },
						],
						fileColors,
					),
					code: { lang: 'yaml', code: projectFile },
				},
				{ type: 'component', component: './products/deployer/components/PlatformTable.tsx' },
				{
					type: 'features',
					variant: 'rows',
					id: 'safety',
					eyebrow: 'How it works',
					title: 'It stops rather than guess',
					items: paint(
						[
							{ icon: 'file-diff', title: 'Changes made elsewhere stand out', text: 'A value that somebody changed since the last deploy is marked in the plan, beside the one you are about to put back.' },
							{ icon: 'database', title: 'State stays on the platform', text: 'What was deployed is recorded where it runs. After a failed or interrupted deploy, plan again to continue.' },
							{ icon: 'hand', title: 'An outdated plan is not applied', text: 'If the app changed after the plan was made, applying stops, and you see the new plan first.' },
							{ icon: 'shield-check', title: 'Apps of others are left alone', text: 'The tool and the app refuse what something else created, and what Argo CD or Flux manages.' },
						],
						trustColors,
					),
				},
				{
					type: 'tabs',
					id: 'ways',
					eyebrow: 'Four ways to use it',
					title: 'Terminal, window or Go code',
					text: 'No version is released yet, so everything is built from source with Go 1.27.5 or later.',
					tabs: [
						{
							label: 'Command line',
							title: 'nsgo-deploy, for terminals and CI',
							text: 'It works without kubectl, docker or ssh. In CI, where nobody can answer, it changes nothing until you allow it.',
							code: { lang: 'sh', code: cliCode.en },
						},
						{
							label: 'Desktop app',
							title: 'The same project files in a window',
							text: 'Review the plan, follow the deploy, and read releases and logs on macOS, Windows and Linux. Credentials stay in the system’s credential store.',
							code: { lang: 'sh', code: appCode.en },
						},
						{
							label: 'Go library',
							title: 'One interface for every platform',
							text: 'Plan, status, releases, logs, rollback and removal work alike on all four. Your program links only the platforms it imports, and no UI.',
							code: { lang: 'go', code: libraryCode },
						},
						{
							label: 'deployview',
							title: 'The app’s main area, in your app',
							text: 'What runs, the plan, its progress, releases and logs as one NSGo view, in your theme.',
							code: { lang: 'go', code: viewCode.en },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'limits',
					eyebrow: 'Limits',
					title: 'What it leaves to you',
					columns: 4,
					items: paint(
						[
							{ icon: 'package', title: 'Building images', text: 'Push the image first, and name it by digest if you can.' },
							{ icon: 'history', title: 'The call to roll back', text: 'A failed release ends with the reason. Going back is your decision.' },
							{ icon: 'hard-drive', title: 'Volumes', text: 'It creates none, so files written in a container go with the next release.' },
							{ icon: 'router', title: 'Ingress on Kubernetes', text: 'The Service is as far as it goes. A public address is yours to add.' },
						],
						limitColors,
					),
				},
				{
					type: 'end',
					logo: './products/deployer/assets/logo.png',
					title: 'See your next deploy before it happens.',
					text: 'NSGo Deployer is not made or endorsed by Fly.io, Railway, Docker or the Kubernetes project; their names and marks are their own.',
					actions: [
						{ label: 'Get started', href: 'docs/getting-started/' },
						{ label: 'Documentation', href: 'docs/', variant: 'secondary' },
						{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
					],
				},
			],
			zh: [
				{
					type: 'split',
					id: 'project-file',
					eyebrow: '项目文件',
					title: '应用只描述一次',
					text: 'nsgo-deployer.yaml 写明运行什么、部署到哪里。把它提交到仓库，换一台机器也能计划下一次部署。',
					items: paint(
						[
							{ icon: 'map-pin', title: '一个应用，多个目标', text: '每个目标由你命名，可以加上自己的变量，也可以单独设置副本数。' },
							{ icon: 'key-round', title: '只写密钥的名称，不写值', text: '值来自环境变量或桌面应用，计划里只显示 [secret]。' },
							{ icon: 'spell-check', title: '拼错就报错', text: '遇到不认识的键会停下，不会悄悄漏掉一项设置。' },
						],
						fileColors,
					),
					code: { lang: 'yaml', code: projectFile },
				},
				{ type: 'component', component: './products/deployer/components/PlatformTable.tsx' },
				{
					type: 'features',
					variant: 'rows',
					id: 'safety',
					eyebrow: '工作方式',
					title: '宁可停下，也不猜',
					items: paint(
						[
							{ icon: 'file-diff', title: '外部的改动一目了然', text: '上次部署之后被别人改过的值，会在计划里标出来，旁边就是即将改回的值。' },
							{ icon: 'database', title: '状态留在平台上', text: '部署了什么，就记录在它运行的地方。部署失败或中断后，重新计划就能继续。' },
							{ icon: 'hand', title: '过期的计划不会执行', text: '计划生成后如果应用变了，执行会停下来，让你先看新的计划。' },
							{ icon: 'shield-check', title: '不碰别人的应用', text: '由别的工具创建的应用，或由 Argo CD、Flux 管理的应用，命令行工具和桌面应用都会拒绝。' },
						],
						trustColors,
					),
				},
				{
					type: 'tabs',
					id: 'ways',
					eyebrow: '四种用法',
					title: '终端、窗口或 Go 代码',
					text: '目前还没有发布任何版本，都需要用 Go 1.27.5 或更高版本从源码构建。',
					tabs: [
						{
							label: '命令行',
							title: 'nsgo-deploy，用于终端和 CI',
							text: '不依赖 kubectl、docker 或 ssh。CI 里没有人能确认，所以要你明确允许才会改。',
							code: { lang: 'sh', code: cliCode.zh },
						},
						{
							label: '桌面应用',
							title: '在窗口里使用同样的项目文件',
							text: '在 macOS、Windows 和 Linux 上查看计划、跟踪部署，阅读版本和日志。凭据保存在系统的凭据存储里。',
							code: { lang: 'sh', code: appCode.zh },
						},
						{
							label: 'Go 库',
							title: '所有平台共用一个接口',
							text: '计划、状态、版本、日志、回滚和删除，在四种平台上用法相同。程序只链接它导入的平台，不带任何界面。',
							code: { lang: 'go', code: libraryCode },
						},
						{
							label: 'deployview',
							title: '把桌面应用的主区域放进你的应用',
							text: '运行状态、计划、进度、版本和日志合成一个 NSGo 视图，跟随你的主题。',
							code: { lang: 'go', code: viewCode.zh },
						},
					],
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'limits',
					eyebrow: '限制',
					title: '留给你的事',
					columns: 4,
					items: paint(
						[
							{ icon: 'package', title: '构建镜像', text: '请先推送镜像，最好用摘要指定。' },
							{ icon: 'history', title: '决定是否回滚', text: '版本失败时会给出原因，要不要退回由你决定。' },
							{ icon: 'hard-drive', title: '存储卷', text: '它不创建存储卷，写在容器里的文件下次发布后就没有了。' },
							{ icon: 'router', title: 'Kubernetes 的 Ingress', text: '它只做到 Service 为止，公网地址需要你自己添加。' },
						],
						limitColors,
					),
				},
				{
					type: 'end',
					logo: './products/deployer/assets/logo.png',
					title: '下一次部署，先看清楚再动手',
					text: 'NSGo Deployer 不是 Fly.io、Railway、Docker 或 Kubernetes 项目制作或认可的，它们的名称和标志归各自所有。',
					actions: [
						{ label: '快速开始', href: 'docs/getting-started/' },
						{ label: '文档', href: 'docs/', variant: 'secondary' },
						{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
					],
				},
			],
		},
	},
});
