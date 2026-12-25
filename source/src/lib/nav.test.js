import { describe, expect, test } from 'bun:test';
import site from '../../site.config';
import {
	assetsOf,
	normalizeProjectTags,
	orgOf,
	pageInProduct,
	resolveProduct,
	resolveProductMenu,
	resolveProjectTags,
	resolveRepoTags,
	resolveTheme,
	shortProductName,
} from '../kit/resolve';
import { filterOrgRepos } from '../kit/org-repos';
import { locales } from '../kit/locales';
import { communityCopies } from './community-copy';
import { SITE_LANGS } from '../locales';

const at = (product, lang) => resolveProduct(site, product, lang, '/');
const kind = (item) => (item.links ? 'menu' : item.href);

describe.each(site.products.map((p) => [p.id, p]))('the frame of %s', (_, product) => {
	const s = at(product, 'zh');
	const home = s.paths.home;

	test('the header leads with the home page, then ends with the docs, community and sponsors', () => {
		const hrefs = s.nav.map(kind);
		expect(hrefs.slice(-3)).toEqual([s.paths.docs, '/zh/community/', '/zh/sponsors/']);
		expect(s.paths.projects).toBe('/zh/projects/');
		expect(hrefs).not.toContain(`${s.repo}/issues/new/choose`);
		expect(hrefs[0]).toBe(home);
		expect(hrefs.filter((href) => href.includes('#'))).toEqual([]);
	});

	test('the header links directly to the community page and shares community destinations across every product', () => {
		const expected = [
			{ label: '社区文章与动态', note: '文章、动向与发布日志', href: '/zh/community/' },
			{ label: 'Telegram 群组', note: '@nsgo_dev', href: 'https://t.me/nsgo_dev' },
			{ label: 'Awesome NSGo', note: '应用、库和资源', href: 'https://awesomensgo.dev/' },
		];
		expect(s.community.map(({ label, note, href }) => ({ label, note, href }))).toEqual(expected);
		const communityNav = s.nav.find((item) => item.label === s.t.nav.community);
		expect(communityNav).toEqual({ label: '动态', href: '/zh/community/', external: false });
		expect(at(product, 'en').nav.find((item) => item.href === '/community/')).toEqual({
			label: 'Updates',
			href: '/community/',
			external: false,
		});
		for (const lang of SITE_LANGS) {
			expect(locales[lang].ui.nav.community).toBe(communityCopies[lang].title);
			expect(locales[lang].ui.nav.community).toBe(communityCopies[lang].heading);
		}
	});

	test('the header shares the same X accounts across every product', () => {
		expect(s.accounts.map(({ label, note, href }) => ({ label, note, href }))).toEqual([
			{ label: 'ONEO', note: '@oneo666', href: 'https://x.com/oneo666' },
			{ label: '小莫', note: '@suzukaze_haduki', href: 'https://x.com/suzukaze_haduki' },
		]);
		const images = assetsOf(site).images;
		for (const account of s.accounts) expect(images).toContain(account.avatar);
	});

	test('the footer links the docs, GitHub, feedback, the privacy notice and sponsors', () => {
		expect([...s.footer.links, s.footer.sponsors].map(kind)).toEqual([s.paths.docs, s.repo, `${s.repo}/issues/new/choose`, site.privacy, '/zh/sponsors/']);
		const withoutFeedback = at({ ...product, feedback: false }, 'zh');
		expect([...withoutFeedback.footer.links, withoutFeedback.footer.sponsors].map(kind)).toEqual([s.paths.docs, s.repo, site.privacy, '/zh/sponsors/']);
	});

	test('only NSGo closes with the card to start building with NSGo', () => {
		const end = s.home.sections.at(-1);
		if (product.id === 'nsgo') {
			expect([end.type, end.title, end.actions[0].href]).toEqual(['end', '开始用 NSGo 构建', '/docs/getting-started/']);
			expect(s.home.sections.filter((x) => x.type === 'end')).toHaveLength(1);
		} else {
			expect(end.title).not.toBe('开始用 NSGo 构建');
			if (end.type === 'end') {
				expect(end.actions[0].href).not.toBe('/docs/getting-started/');
			}
		}
	});
});

describe('switching products', () => {
	const to = (id) => at(site.products.find((p) => p.id === id), 'zh');

	test('from the docs opens the page both have, else the docs of the other', () => {
		expect(pageInProduct('docs/getting-started/', to('rich'), ['docs', 'docs/getting-started'])).toBe('/zh/rich/docs/getting-started/');
		expect(pageInProduct('docs/', to('nsgo'), ['docs'])).toBe('/zh/docs/');
		expect(pageInProduct('docs/ui/button/', to('media'), ['docs'])).toBe('/zh/media/docs/');
		expect(pageInProduct('docs/', to('tsx'))).toBe('/zh/tsx/docs/');
	});

	test('from any other page opens the home page', () => {
		expect(pageInProduct('', to('media'), ['docs'])).toBe('/zh/media/');
		expect(pageInProduct('community/', to('media'), ['docs'])).toBe('/zh/media/');
		expect(pageInProduct('docs/', { paths: { ...to('media').paths, docs: undefined } })).toBe('/zh/media/');
	});
});

describe('product menu groups and columns', () => {
	const libraries = { ...site, products: site.products.filter((p) => p.group === 'libraries') };
	// Both groups in the menu, as a site that lists its apps there.
	const grouped = { ...libraries, productGroups: site.productGroups.map((g) => ({ ...g, menu: true })) };
	const ids = (group) => group.items.map((item) => (item.kind === 'product' ? item.id : item.link.name));

	test('lists only the libraries, in two columns without headers, keeping the apps out', () => {
		const menu = resolveProductMenu(site, 'zh');
		expect(menu.columns).toBe(2);
		expect(menu.showGroupHeaders).toBe(false);
		expect(menu.groups.map((g) => g.id)).toEqual(['libraries']);
		expect(ids(menu.groups[0])).toEqual(['nsgo', 'game', 'tsx', 'ui', 'media', 'rich', 'kiln', 'stage', 'remote', 'deployer', 'cloudflare']);
	});

	test('lists the apps and tools too for the projects page', () => {
		const menu = resolveProductMenu(site, 'zh', { all: true });
		expect(menu.groups.map((g) => ({ id: g.id, label: g.label, items: ids(g) }))).toEqual([
			{ id: 'libraries', label: '库', items: ['nsgo', 'game', 'tsx', 'ui', 'media', 'rich', 'kiln', 'stage', 'remote', 'deployer', 'cloudflare'] },
			{ id: 'apps', label: '应用', items: ['agio', 'scenra', 'hando', 'pet', 'onegit'] },
			{ id: 'tools', label: '工具', items: ['setup-nsgo'] },
		]);
	});

	test('defines localized group labels for every site language', () => {
		expect(site.productGroups?.map((g) => g.id)).toEqual(['libraries', 'apps', 'tools']);
		for (const group of site.productGroups ?? []) {
			for (const lang of SITE_LANGS) {
				expect(typeof group.label === 'object' ? group.label[lang] : group.label).toBeTruthy();
			}
		}
	});

	test('defines localized project tags in every site language and assigns multi-tags to dual-role products', () => {
		expect(site.projectTags?.map((t) => t.id)).toEqual(['libraries', 'apps', 'games', 'tools', 'examples']);
		for (const tag of site.projectTags ?? []) {
			for (const lang of SITE_LANGS) {
				expect(typeof tag.label === 'object' ? tag.label[lang] : tag.label).toBeTruthy();
			}
		}
		const resolvedZh = resolveProjectTags(site, 'zh');
		expect(resolvedZh).toEqual([
			{ id: 'libraries', label: '库' },
			{ id: 'apps', label: '应用' },
			{ id: 'games', label: '游戏' },
			{ id: 'tools', label: '工具' },
			{ id: 'examples', label: '示例' },
		]);
		const known = resolvedZh.map((t) => t.id);
		const tagsOf = (id) => {
			const product = site.products.find((p) => p.id === id);
			return normalizeProjectTags(known, product?.tags, product?.group);
		};
		expect(tagsOf('ui')).toEqual(['libraries']);
		expect(tagsOf('stage')).toEqual(['libraries']);
		expect(tagsOf('game')).toEqual(['libraries', 'games']);
		expect(tagsOf('media')).toEqual(['libraries', 'apps']);
		expect(tagsOf('kiln')).toEqual(['libraries', 'apps']);
		expect(tagsOf('remote')).toEqual(['libraries', 'apps']);
		expect(tagsOf('deployer')).toEqual(['libraries', 'apps', 'tools']);
		expect(tagsOf('cloudflare')).toEqual(['libraries', 'apps']);
		for (const id of ['agio', 'scenra', 'pet', 'onegit']) {
			expect(tagsOf(id)).toEqual(['libraries', 'apps']);
		}
		expect(tagsOf('hando')).toEqual(['apps']);
		expect(tagsOf('setup-nsgo')).toEqual(['tools']);

		// Fallback to productGroups when projectTags is omitted, and case-insensitive repoTags lookup.
		expect(resolveProjectTags({ productGroups: site.productGroups, languages: site.languages }, 'en').map((t) => t.id)).toEqual([
			'libraries',
			'apps',
			'tools',
		]);
		expect(normalizeProjectTags(known, undefined, 'apps')).toEqual(['apps']);
		expect(normalizeProjectTags(known, ['apps', 'unknown', 'apps', 'libraries'])).toEqual(['libraries', 'apps']);
		expect(resolveRepoTags('aether-game', site.repoTags, known)).toEqual(['games']);
		expect(resolveRepoTags('CatGame', site.repoTags, known)).toEqual(['games']);
		expect(resolveRepoTags('nsgo-icons-kubai', site.repoTags, known)).toEqual(['libraries']);
		expect(resolveRepoTags('nsgo-labic', site.repoTags, known)).toEqual(['tools']);
		expect(resolveRepoTags('nsgo-cadence', site.repoTags, known)).toEqual(['examples']);
		expect(resolveRepoTags('untagged-repo', site.repoTags, known)).toEqual([]);
	});

	test('shows group headers and two columns once an app is added beyond 5 total items', () => {
		const menu = resolveProductMenu(
			{
				...grouped,
				productLinks: [
					{ name: 'Demo App', group: 'apps', logo: './products/nsgo/assets/logo.svg', href: 'https://example.com' },
				],
			},
			'zh',
		);
		expect(menu.columns).toBe(2);
		expect(menu.showGroupHeaders).toBe(true);
		expect(menu.groups.map((g) => ({ id: g.id, label: g.label, count: g.items.length }))).toEqual([
			{ id: 'libraries', label: '库', count: 11 },
			{ id: 'apps', label: '应用', count: 1 },
		]);
	});

	test('uses two columns without headers when one group has more than 5 items', () => {
		const menu = resolveProductMenu(
			{
				...libraries,
				productLinks: [
					{ name: 'Extra Lib', group: 'libraries', logo: './products/nsgo/assets/logo.svg', href: 'https://example.com' },
				],
			},
			'en',
		);
		expect(menu.columns).toBe(2);
		expect(menu.showGroupHeaders).toBe(false);
		expect(menu.groups).toHaveLength(1);
		expect(menu.groups[0].items).toHaveLength(12);
	});

	test('keeps a single column with headers when two groups have at most 5 items total', () => {
		const menu = resolveProductMenu(
			{
				...grouped,
				products: site.products.slice(0, 3),
				productLinks: [
					{ name: 'Demo App', group: 'apps', logo: './products/nsgo/assets/logo.svg', href: 'https://example.com' },
				],
			},
			'en',
		);
		expect(menu.columns).toBe(1);
		expect(menu.showGroupHeaders).toBe(true);
		expect(menu.groups.map((g) => ({ id: g.id, label: g.label, count: g.items.length }))).toEqual([
			{ id: 'libraries', label: 'Libraries', count: 3 },
			{ id: 'apps', label: 'Apps', count: 1 },
		]);
	});

	test('derives the organization page from the first product repository and localizes projects copy in every language', () => {
		expect(orgOf(site)).toEqual({ owner: 'nsgo-dev', href: 'https://github.com/nsgo-dev' });
		expect(orgOf({ products: [] })).toBeUndefined();
		for (const lang of SITE_LANGS) {
			expect(locales[lang].ui.nav.projects).toBeTruthy();
			expect(locales[lang].ui.nav.allProjects).toBeTruthy();
			expect(locales[lang].ui.projects.title).toBeTruthy();
			expect(locales[lang].ui.projects.description('nsgo-dev')).toContain('nsgo-dev');
			for (const key of ['filters', 'all', 'others']) expect(locales[lang].ui.projects[key]).toBeTruthy();
		}
	});

	test('strips the root product prefix on sibling products for the compact top bar', () => {
		expect(shortProductName('NSGo', 'NSGo')).toBe('NSGo');
		expect(shortProductName('NSGo UI', 'NSGo')).toBe('UI');
		expect(shortProductName('NSGo Game', 'NSGo')).toBe('Game');
		expect(shortProductName('NSGo TSX', 'NSGo')).toBe('TSX');
		expect(shortProductName('NSGo Stage', 'NSGo')).toBe('Stage');
		expect(shortProductName('NSGo Remote', 'NSGo')).toBe('Remote');
		expect(shortProductName('NSGo Deployer', 'NSGo')).toBe('Deployer');
		expect(shortProductName('NSGo Cloudflare', 'NSGo')).toBe('Cloudflare');
		expect(shortProductName('Jimo', 'NSGo')).toBe('Jimo');
	});

	test('filters, normalizes and sorts organization repositories for the projects directory', () => {
		const repos = filterOrgRepos(
			[
				{ name: 'nsgo', html_url: 'https://github.com/nsgo-dev/nsgo', stargazers_count: 1000, description: 'core' },
				{ name: '.cirun', html_url: 'https://github.com/nsgo-dev/.cirun', stargazers_count: 0 },
				{ name: 'archived-one', html_url: 'https://github.com/nsgo-dev/archived-one', stargazers_count: 50, archived: true },
				{ name: 'forked-one', html_url: 'https://github.com/nsgo-dev/forked-one', stargazers_count: 50, fork: true },
				{ name: 'jimo', html_url: 'https://github.com/nsgo-dev/jimo/', homepage: 'https://jimo.nsgo.dev/', description: 'Markdown editor', stargazers_count: 14, language: 'Go', topics: ['nsgo', 'macos'] },
				{ name: 'nsgo-scenra', html_url: 'https://github.com/nsgo-dev/nsgo-scenra', homepage: 'https://scenra.nsgo.dev/', description: 'App designer', stargazers_count: 38, language: 'Go', topics: ['nsgo'] },
				{ name: 'alpha-tool', html_url: 'https://github.com/nsgo-dev/alpha-tool', homepage: 'not-a-url', stargazers_count: 14, language: 'Go' },
			],
			['https://github.com/nsgo-dev/nsgo/'],
		);
		expect(repos).toEqual([
			{ name: 'nsgo-scenra', url: 'https://github.com/nsgo-dev/nsgo-scenra', homepage: 'https://scenra.nsgo.dev/', description: 'App designer', stars: 38, language: 'Go', topics: ['nsgo'] },
			{ name: 'alpha-tool', url: 'https://github.com/nsgo-dev/alpha-tool', homepage: undefined, description: undefined, stars: 14, language: 'Go', topics: [] },
			{ name: 'jimo', url: 'https://github.com/nsgo-dev/jimo', homepage: 'https://jimo.nsgo.dev/', description: 'Markdown editor', stars: 14, language: 'Go', topics: ['nsgo', 'macos'] },
		]);
	});

	test('leaves the site, the CI status page and the Homebrew tap off the projects page', () => {
		const names = ['nsgo-website', 'ci-status', 'homebrew-tap', 'jimo'];
		const repos = filterOrgRepos(
			names.map((name) => ({ name, html_url: `https://github.com/nsgo-dev/${name}`, stargazers_count: 1 })),
			site.hiddenRepos,
		);
		expect(repos.map((r) => r.name)).toEqual(['jimo']);
	});
});

describe('product themes', () => {
	test('defaults to cobalt center glow bento when omitted', () => {
		expect(resolveTheme(undefined)).toEqual({
			palette: 'cobalt',
			customPalette: undefined,
			hero: 'center',
			backdrop: 'glow',
			surface: 'bento',
		});
	});

	test('supports custom accent palettes that survive JSON serialization', () => {
		const raw = JSON.parse(
			JSON.stringify({
				palette: { dark: '#34d399', light: '#059669' },
				hero: 'split',
				backdrop: 'dots',
				surface: 'hairline',
			}),
		);
		expect(resolveTheme(raw)).toEqual({
			palette: 'custom',
			customPalette: { dark: '#34d399', light: '#059669' },
			hero: 'split',
			backdrop: 'dots',
			surface: 'hairline',
		});
	});

	test('gives each configured product a distinct visual identity', () => {
		const signatures = site.products.map((p) => {
			const { palette, backdrop, surface } = at(p, 'en').theme;
			return `${palette}:${backdrop}:${surface}`;
		});
		expect(new Set(signatures).size).toBe(site.products.length);
	});
});
