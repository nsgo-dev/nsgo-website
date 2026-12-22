import { describe, expect, test } from 'bun:test';
import { buildPostHogScript, postHog } from './posthog';

/** A link or button, as much of an element as the script reads. */
class FakeElement {
	constructor({ href, button = false, area, copies = false }) {
		Object.assign(this, { href, area, copies });
		this.classList = { contains: (name) => button && name === 'button' };
	}
	closest(selector) {
		if (selector === '[data-copy-code]') return this.copies ? this : null;
		if (selector === 'a[href]') return this.href ? this : null;
		return this.area ? { localName: this.area } : null;
	}
}

/** Runs the inline script on a fake page and returns what it did. */
function run({ hostname = 'nsgo.dev', navigator = {} } = {}) {
	const page = { listeners: {}, scripts: [], events: [], registered: undefined, config: undefined };
	const posthog = {
		init(_key, config) {
			page.config = config;
			config.loaded(posthog);
		},
		register: (props) => (page.registered = props),
		capture: (event, props) => page.events.push([event, props]),
	};
	const document = {
		head: { append: (script) => page.scripts.push(script) },
		createElement: () => ({}),
		addEventListener: (type, listener) => (page.listeners[type] = listener),
	};
	new Function('window', 'document', 'navigator', 'location', 'Element', buildPostHogScript())(
		{ posthog },
		document,
		navigator,
		{ hostname, href: `https://${hostname}/` },
		FakeElement,
	);
	page.click = (el, type = 'click', button = 0) => page.listeners[type]({ type, button, target: new FakeElement(el) });
	return page;
}

describe('PostHog', () => {
	test.each([
		['another host', { hostname: 'localhost' }],
		['Do Not Track', { navigator: { doNotTrack: '1' } }],
		['Global Privacy Control', { navigator: { globalPrivacyControl: true } }],
	])('loads nothing with %s', (_, options) => {
		const page = run(options);
		expect(page.scripts).toEqual([]);
		expect(page.listeners).toEqual({});
	});

	test('masks every form field, keeps no cookie and names the site', () => {
		const page = run();
		expect(page.scripts[0].src).toBe(postHog.script);
		page.scripts[0].onload();
		expect(page.config).toMatchObject({
			autocapture: false,
			capture_pageview: 'history_change',
			persistence: 'sessionStorage',
			respect_dnt: true,
			session_recording: { maskAllInputs: true },
		});
		expect(page.registered).toEqual({ site: 'nsgo.dev' });
	});

	test('records the calls to action, also before it has loaded', () => {
		const page = run();
		page.click({ href: 'https://nsgo.dev/docs/', button: true });
		expect(page.events).toEqual([]);
		page.scripts[0].onload();
		page.click({ href: 'https://github.com/nsgo-dev/nsgo', area: 'footer' });
		page.click({ href: 'https://x.com/oneo666' }, 'auxclick', 1);
		page.click({ copies: true });
		expect(page.events).toEqual([
			['cta_clicked', { kind: 'page', target: 'nsgo.dev/docs/', placement: 'button' }],
			['cta_clicked', { kind: 'github', target: 'github.com/nsgo-dev/nsgo', placement: 'footer' }],
			['cta_clicked', { kind: 'external', target: 'x.com/oneo666', placement: 'page' }],
			['code_copied', {}],
		]);
	});

	test('leaves other links within the site and right clicks out', () => {
		const page = run();
		page.scripts[0].onload();
		page.click({ href: 'https://nsgo.dev/docs/' });
		page.click({ href: 'https://github.com/nsgo-dev' }, 'auxclick', 2);
		page.click({});
		expect(page.events).toEqual([]);
	});
});
