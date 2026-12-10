import { describe, expect, test } from 'bun:test';
import site from '../../site.config';
import { buildTagScript, umamiScript } from './analytics';

/** The tag the inline script gives an event of an address. */
function tagOf(url, base = '') {
	const window = {};
	const script = buildTagScript(base, site.languages, site.products.map((p) => p.id));
	new Function('window', 'location', script)(window, { href: 'https://nsgo.dev/' });
	const sent = window[umamiScript['data-before-send']]('event', { url, title: 'Page' });
	expect(sent).toMatchObject({ url, title: 'Page' });
	return sent.tag;
}

describe('the tag of a visit', () => {
	test.each(site.products.map((p, i) => [p.id, i ? `${p.id}/` : '']))('is %s on its pages in every language', (id, prefix) => {
		for (const [i, lang] of site.languages.entries()) {
			const home = `https://nsgo.dev/${i ? `${lang}/` : ''}${prefix}`;
			for (const page of ['', 'docs/', 'docs/media/?q=1#top']) expect(tagOf(home + page)).toBe(id);
		}
	});

	test("is the first product's on the site's own pages", () => {
		for (const path of ['/community/', '/zh/community/media/', '/mediator/', '/404.html']) expect(tagOf(path)).toBe('nsgo');
	});

	test('follows the base', () => {
		expect(tagOf('/site/zh/rich/docs/', '/site')).toBe('rich');
	});
});
