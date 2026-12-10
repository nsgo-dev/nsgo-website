import { describe, expect, test } from 'bun:test';
import site from '../../site.config';
import { assetsOf, pageInProduct, resolveProduct } from '../kit/resolve';

const at = (product, lang) => resolveProduct(site, product, lang, '/');
const kind = (item) => (item.links ? 'menu' : item.href);

describe.each(site.products.map((p) => [p.id, p]))('the frame of %s', (_, product) => {
	const s = at(product, 'zh');
	const home = s.paths.home;

	test('the header leads with the home page, then ends with the docs, community and sponsors', () => {
		const hrefs = s.nav.map(kind);
		expect(hrefs.slice(-3)).toEqual([s.paths.docs, 'menu', '/zh/sponsors/']);
		expect(hrefs).not.toContain(`${s.repo}/issues/new/choose`);
		expect(hrefs[0]).toBe(home);
		expect(hrefs.filter((href) => href.includes('#'))).toEqual([]);
	});

	test('the header shares the same community menu across every product', () => {
		const expected = [
			{ label: '社区文章与动态', note: '文章、动向与发布日志', href: '/zh/community/' },
			{ label: 'Telegram 群组', note: '@nsgo_dev', href: 'https://t.me/nsgo_dev' },
			{ label: 'Awesome NSGo', note: '应用、库和资源', href: 'https://awesomensgo.dev/' },
		];
		expect(s.community.map(({ label, note, href }) => ({ label, note, href }))).toEqual(expected);
		const communityNav = s.nav.find((item) => item.links && item.label === s.t.nav.community);
		expect(communityNav?.links.map(({ label, note, href }) => ({ label, note, href }))).toEqual(expected);
	});

	test('the header shares the same X accounts across every product', () => {
		expect(s.accounts.map(({ label, note, href }) => ({ label, note, href }))).toEqual([
			{ label: 'ONEO', note: '@oneo666', href: 'https://x.com/oneo666' },
			{ label: '小莫', note: '@suzukaze_haduki', href: 'https://x.com/suzukaze_haduki' },
		]);
		const images = assetsOf(site).images;
		for (const account of s.accounts) expect(images).toContain(account.avatar);
	});

	test('the footer links the docs, GitHub, feedback and sponsors', () => {
		expect([...s.footer.links, s.footer.sponsors].map(kind)).toEqual([s.paths.docs, s.repo, `${s.repo}/issues/new/choose`, '/zh/sponsors/']);
		const withoutFeedback = at({ ...product, feedback: false }, 'zh');
		expect([...withoutFeedback.footer.links, withoutFeedback.footer.sponsors].map(kind)).toEqual([s.paths.docs, s.repo, '/zh/sponsors/']);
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
