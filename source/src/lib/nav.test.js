import { describe, expect, test } from 'bun:test';
import site from '../../site.config';
import { pageInProduct, resolveProduct } from '../kit/resolve';

const at = (product, lang) => resolveProduct(site, product, lang, '/');
const kind = (item) => (item.links ? 'menu' : item.href);

describe.each(site.products.map((p) => [p.id, p]))('the frame of %s', (_, product) => {
	const s = at(product, 'zh');
	const home = s.paths.home;

	test('the header leads with the home page, then ends with the docs, community, feedback and sponsors', () => {
		const hrefs = s.nav.map(kind);
		expect(hrefs.slice(-4)).toEqual([s.paths.docs, 'menu', `${s.repo}/issues/new/choose`, '/zh/sponsors/']);
		const own = hrefs.slice(0, -4).map((href) => href.startsWith(`${home}#`));
		expect(own[0]).toBe(true);
		expect(own).toEqual([...own].sort((a, b) => Number(b) - Number(a)));
	});

	test('the footer links the docs, GitHub and sponsors', () => {
		expect([...s.footer.links, s.footer.sponsors].map(kind)).toEqual([s.paths.docs, s.repo, '/zh/sponsors/']);
	});

	test('the home page closes with the card to start building with NSGo', () => {
		const end = s.home.sections.at(-1);
		expect([end.type, end.title, end.actions[0].href]).toEqual(['end', '开始用 NSGo 构建', '/docs/getting-started/']);
		expect(s.home.sections.filter((x) => x.type === 'end')).toHaveLength(1);
	});
});

describe('switching products', () => {
	const to = (id) => at(site.products.find((p) => p.id === id), 'zh');

	test('from the docs opens the page both have, else the docs of the other', () => {
		expect(pageInProduct('docs/getting-started/', to('rich'), ['docs', 'docs/getting-started'])).toBe('/zh/rich/docs/getting-started/');
		expect(pageInProduct('docs/', to('nsgo'), ['docs'])).toBe('/zh/docs/');
		expect(pageInProduct('docs/ui/button/', to('media'), ['docs'])).toBe('/zh/media/docs/');
		expect(pageInProduct('docs/', to('tsx'))).toBe('/zh/tsx/docs/tsx/');
	});

	test('from any other page opens the home page', () => {
		expect(pageInProduct('', to('media'), ['docs'])).toBe('/zh/media/');
		expect(pageInProduct('community/', to('media'), ['docs'])).toBe('/zh/media/');
		expect(pageInProduct('docs/', { paths: { ...to('media').paths, docs: undefined } })).toBe('/zh/media/');
	});
});
