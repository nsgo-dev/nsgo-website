// NSGo Cloudflare's product of the site, at /cloudflare/: Cloudflare's services
// as native views and Go clients, and Flaredeck, the console made of them, with
// the docs of nsgo-dev/nsgo-cloudflare's docs/public/. Every fact comes from
// that repository's README, docs and code; keep both languages saying the same
// thing. No version is released, so nothing here offers a download, and
// Android is only named as not running yet.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-cloudflare';

const flaredeckCode = {
	en: `git clone ${repo}
cd nsgo-cloudflare/apps/flaredeck

go tool nsgo dev    # build it for this computer and open it
go tool nsgo build  # packages, in dist/releases`,
	zh: `git clone ${repo}
cd nsgo-cloudflare/apps/flaredeck

go tool nsgo dev    # 为当前电脑构建并打开
go tool nsgo build  # 安装包，放在 dist/releases`,
};

const embedCode = {
	en: `s := session.New(session.Credentials{Token: token}, session.Config{})

// one service, as a page of your app
dns.View{Session: s, ZoneID: zoneID, ZoneName: "example.com"}

// or the console, with only what you keep
console.View{Session: s, Services: slices.DeleteFunc(
	console.Services(),
	func(x console.Service) bool { return x.ID == "tokens" },
)}`,
	zh: `s := session.New(session.Credentials{Token: token}, session.Config{})

// 一项服务，作为应用里的一个页面
dns.View{Session: s, ZoneID: zoneID, ZoneName: "example.com"}

// 或者整个控制台，只留下需要的服务
console.View{Session: s, Services: slices.DeleteFunc(
	console.Services(),
	func(x console.Service) bool { return x.ID == "tokens" },
)}`,
};

const testCode = {
	en: `fake := cftest.Demo()
client := dns.NewClient(fake.Session())

client.Create(ctx, cftest.ZoneID, dns.Record{
	Type: "A", Name: "new.example.com", Content: "192.0.2.77",
})
client.List(ctx, cftest.ZoneID)

// change one answer, here to see a refusal
fake.Handle("GET /zones/{zone}/dns_records",
	func(*cftest.Request) cftest.Response {
		return cftest.Refuse(403, 9109, "Unauthorized")
	})
_, err := client.List(ctx, cftest.ZoneID)
// session.KindOf(err) == session.KindForbidden`,
	zh: `fake := cftest.Demo()
client := dns.NewClient(fake.Session())

client.Create(ctx, cftest.ZoneID, dns.Record{
	Type: "A", Name: "new.example.com", Content: "192.0.2.77",
})
client.List(ctx, cftest.ZoneID)

// 改变一个应答，这里用来看被拒绝时的情况
fake.Handle("GET /zones/{zone}/dns_records",
	func(*cftest.Request) cftest.Response {
		return cftest.Refuse(403, 9109, "Unauthorized")
	})
_, err := client.List(ctx, cftest.ZoneID)
// session.KindOf(err) == session.KindForbidden`,
};

const colors = ['#7c5cff', '#d99a0b', '#0ea5e9'];
const paint = <T,>(items: T[]) => items.map((item, i) => ({ ...item, color: colors[i] }));

export default defineProduct({
	id: 'cloudflare',
	name: 'NSGo Cloudflare',
	group: 'libraries',
	tags: ['libraries', 'apps'],
	tagline: {
		en: 'Cloudflare’s services as native views and Go clients, and the Flaredeck console',
		zh: 'Cloudflare 各项服务的原生界面与 Go 客户端，以及 Flaredeck 控制台',
	},
	title: {
		en: 'NSGo Cloudflare: Cloudflare’s services as native views and Go clients',
		zh: 'NSGo Cloudflare：Cloudflare 各项服务的原生界面与 Go 客户端',
	},
	description: {
		en: 'Cloudflare’s services as native views and Go clients for NSGo apps, and Flaredeck, the console made of them. Take one service or the whole console into your own app, and test against an account in memory. Not made or endorsed by Cloudflare.',
		zh: '把 Cloudflare 的各项服务做成 NSGo 应用可以嵌入的原生界面和 Go 客户端，以及用它们拼成的控制台 Flaredeck。可以只取一项服务，也可以把整个控制台放进自己的应用，并用内存里的账户来测试。并非 Cloudflare 出品，也未获其背书。',
	},
	logo: './products/cloudflare/assets/logo.png',
	theme: {
		palette: {
			dark: '#a594ff',
			light: '#5a39d6',
			gradientDark: 'linear-gradient(100deg, #cfc4ff 0%, #9c86ff 58%, #f4cf66 100%)',
			gradientLight: 'linear-gradient(100deg, #6a45f0 0%, #5433cc 62%, #b7791a 100%)',
			ctaDark: '#6242e6',
			ctaLight: '#5a39d6',
		},
		hero: 'split',
		backdrop: 'glow',
		surface: 'bento',
	},
	public: './products/cloudflare/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: {
		copyright: '© 2026 ONEO',
		license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` },
	},
	home: {
		headline: {
			en: ['Cloudflare,', 'native in your app.'],
			zh: ['Cloudflare，', '装进你的应用。'],
		},
		lead: {
			en: 'Cloudflare’s services as native views and Go clients for NSGo. Take one into your own app, take the whole console, or run it as Flaredeck.',
			zh: '把 Cloudflare 的各项服务做成 NSGo 的原生界面和 Go 客户端。可以只取一项放进自己的应用，也可以带走整个控制台，或者直接运行 Flaredeck。',
		},
		actions: [
			{ label: { en: 'Read the docs', zh: '阅读文档' }, href: 'docs/' },
			{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
		],
		chips: {
			en: ['macOS', 'Windows', 'Linux', 'iOS', 'Apache-2.0'],
			zh: ['macOS', 'Windows', 'Linux', 'iOS', 'Apache-2.0'],
		},
		visual: './products/cloudflare/components/Console.tsx',
		sections: {
			en: [
				{ type: 'component', component: './products/cloudflare/components/Services.tsx' },
				{
					type: 'split',
					variant: 'panel',
					id: 'flaredeck',
					eyebrow: 'Flaredeck',
					title: 'The whole console, as an app',
					text: 'Flaredeck is every view here behind one sign-in, in English and Simplified Chinese. There are no installers yet: build it with Go 1.27.5 or later.',
					items: paint([
						{ icon: 'eye', title: 'Look around first', text: 'Sample data opens a made-up account in memory. Nothing you change there reaches Cloudflare.' },
						{ icon: 'log-in', title: 'Sign in with a token', text: 'Cloudflare’s token form opens with the permissions filled in. Leave out what you do not use.' },
						{ icon: 'key-round', title: 'Kept in the system’s keychain', text: 'The credentials are sent to api.cloudflare.com alone, and signing out deletes them.' },
					]),
					code: { lang: 'sh', code: flaredeckCode.en },
				},
				{
					type: 'split',
					id: 'embed',
					eyebrow: 'In your own app',
					title: 'As much of it as you need',
					text: 'Every view fills the space you give it. Filter the console’s services, or add pages of your own beside them.',
					items: paint([
						{ icon: 'palette', title: 'It looks like your app', text: 'Colors, radii and type come from your theme.' },
						{ icon: 'columns', title: 'It fits small windows', text: 'The console shows one column at a time when the window is narrow.' },
						{ icon: 'languages', title: 'It speaks your languages', text: 'English and Simplified Chinese are built in. Add others in your own catalog.' },
					]),
					code: { lang: 'go', code: embedCode.en },
				},
				{
					type: 'cards',
					id: 'clients',
					eyebrow: 'Go clients',
					title: 'The same services, without a window',
					text: 'Plain Go types on Cloudflare’s official SDK. A program that uses only clients links no views.',
					columns: 3,
					items: paint([
						{ icon: 'sync', title: 'Updates that read first', text: 'Your function edits what is there now, so changes made elsewhere in the meantime stay.' },
						{ icon: 'activity', title: 'Live logs in a loop', text: 'Range over a Worker’s log or a model’s answer. Leaving the loop ends the request.' },
						{ icon: 'cloud-upload', title: 'Publish a Worker', text: 'Upload a script with its static assets. Publishing again sends only the files that changed.' },
					]),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'testing',
					eyebrow: 'Testing',
					title: 'Test against an account in memory',
					text: 'cftest answers for Cloudflare’s API with sample data for every service, so tests need no account and no network.',
					items: paint([
						{ icon: 'test-tube', title: 'What you create stays', text: 'A record your test makes is in the next list, and each Demo starts afresh.' },
						{ icon: 'shuffle', title: 'Change one answer', text: 'Handle replaces a single path, for a refusal, an empty page or a file.' },
						{ icon: 'presentation', title: 'Ship it as a demo', text: 'It opens no port, so your app can offer sample data as Flaredeck does.' },
					]),
					code: { lang: 'go', code: testCode.en },
					component: './products/cloudflare/components/MemoryAccount.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'limits',
					eyebrow: 'Limits',
					title: 'Before you start',
					columns: 3,
					items: paint([
						{ icon: 'git-commit', title: 'Nothing is released', text: 'Go takes the latest commit, which needs a nightly of NSGo.' },
						{ icon: 'smartphone', title: 'Android does not run yet', text: 'It builds, but the app crashes as it opens with the current NSGo version.' },
						{ icon: 'globe', title: 'No web build', text: 'Cloudflare’s API cannot be called from a page in a browser.' },
					]),
				},
				{
					type: 'end',
					logo: './products/cloudflare/assets/logo.png',
					title: 'Start with one service.',
					text: 'NSGo Cloudflare is not made or endorsed by Cloudflare. Cloudflare’s names and marks are its own.',
					actions: [
						{ label: 'Embed a view', href: 'docs/embedding/' },
						{ label: 'Run Flaredeck', href: 'docs/flaredeck/', variant: 'secondary' },
						{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
					],
				},
			],
			zh: [
				{ type: 'component', component: './products/cloudflare/components/Services.tsx' },
				{
					type: 'split',
					variant: 'panel',
					id: 'flaredeck',
					eyebrow: 'Flaredeck',
					title: '整个控制台，就是一个应用',
					text: 'Flaredeck 把这里的所有界面放在一次登录之后，支持英文和简体中文。目前还没有安装包，请用 Go 1.27.5 或更高版本构建。',
					items: paint([
						{ icon: 'eye', title: '先随便看看', text: '示例数据会打开一个内存里的虚构账户，在那里做的改动不会发给 Cloudflare。' },
						{ icon: 'log-in', title: '用令牌登录', text: 'Cloudflare 的令牌表单会带着填好的权限打开，去掉你不用的即可。' },
						{ icon: 'key-round', title: '保存在系统的钥匙串里', text: '凭据只会发给 api.cloudflare.com，退出登录就会删除。' },
					]),
					code: { lang: 'sh', code: flaredeckCode.zh },
				},
				{
					type: 'split',
					id: 'embed',
					eyebrow: '在你自己的应用里',
					title: '需要多少，就取多少',
					text: '每个界面都会填满你给它的空间。可以筛选控制台里的服务，也可以在旁边加上自己的页面。',
					items: paint([
						{ icon: 'palette', title: '与应用外观一致', text: '颜色、圆角和字体都取自你的主题。' },
						{ icon: 'columns', title: '小窗口也合适', text: '窗口变窄时，控制台一次只显示一栏。' },
						{ icon: 'languages', title: '说你的语言', text: '自带英文和简体中文，其他语言可以加在你自己的语言目录里。' },
					]),
					code: { lang: 'go', code: embedCode.zh },
				},
				{
					type: 'cards',
					id: 'clients',
					eyebrow: 'Go 客户端',
					title: '同样的服务，不需要窗口',
					text: '基于 Cloudflare 官方 SDK 的普通 Go 类型。只用客户端的程序不会链接任何界面。',
					columns: 3,
					items: paint([
						{ icon: 'sync', title: '先读取，再更新', text: '你的函数改的是当前的内容，期间在别处做的改动会保留下来。' },
						{ icon: 'activity', title: '在循环里读实时日志', text: '用 range 遍历 Worker 的日志或模型的回答，跳出循环就会结束请求。' },
						{ icon: 'cloud-upload', title: '发布 Worker', text: '连同静态资源一起上传脚本，再次发布只会上传改过的文件。' },
					]),
				},
				{
					type: 'split',
					variant: 'stacked',
					id: 'testing',
					eyebrow: '测试',
					title: '用内存里的账户来测试',
					text: 'cftest 代替 Cloudflare 的 API 应答，每项服务都有示例数据，测试既不需要账户，也不需要网络。',
					items: paint([
						{ icon: 'test-tube', title: '创建的内容会留下', text: '测试里创建的记录会出现在下一次的列表里，每次调用 Demo 都从头开始。' },
						{ icon: 'shuffle', title: '改变一个应答', text: '用 Handle 替换某一个路径，可以是拒绝、空白页或一个文件。' },
						{ icon: 'presentation', title: '随应用提供演示', text: '它不打开端口，你的应用也能像 Flaredeck 那样提供示例数据。' },
					]),
					code: { lang: 'go', code: testCode.zh },
					component: './products/cloudflare/components/MemoryAccount.tsx',
				},
				{
					type: 'cards',
					variant: 'compact',
					id: 'limits',
					eyebrow: '限制',
					title: '开始之前',
					columns: 3,
					items: paint([
						{ icon: 'git-commit', title: '还没有发布任何版本', text: 'Go 会取最新提交，而它依赖 NSGo 的每日构建版。' },
						{ icon: 'smartphone', title: 'Android 还不能运行', text: '可以构建，但用目前的 NSGo 版本，应用一打开就会崩溃。' },
						{ icon: 'globe', title: '没有网页版', text: '浏览器里的页面无法调用 Cloudflare 的 API。' },
					]),
				},
				{
					type: 'end',
					logo: './products/cloudflare/assets/logo.png',
					title: '从一项服务开始',
					text: 'NSGo Cloudflare 并非 Cloudflare 出品，也未获其背书；Cloudflare 的名称和标志归其所有。',
					actions: [
						{ label: '嵌入界面', href: 'docs/embedding/' },
						{ label: '运行 Flaredeck', href: 'docs/flaredeck/', variant: 'secondary' },
						{ label: 'GitHub', href: repo, icon: 'github', variant: 'secondary' },
					],
				},
			],
		},
	},
});
