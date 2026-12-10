// The site's visits, counted in the Umami website NSGo's gallery reports to
// as well, beside its "nsgo-gallery-web" tag on the web and "nsgo-gallery"
// in the native app. A page's tag is its product's id.

/** The name of the function the inline script defines and Umami's calls before it sends. */
const BEFORE_SEND = 'tagVisit';

export const umamiScript = {
	src: 'https://umami.oneo.me/script.js',
	'data-website-id': 'e8174058-eb31-40f8-bf9c-4ddc9ca5f4ac',
	// Skips local servers.
	'data-domains': 'nsgo.dev,nsgo-dev.github.io,nsgo.oneo.me',
	'data-before-send': BEFORE_SEND,
};

/**
 * The inline script that tags each event with the product its address is in.
 * Umami reads a data-tag only once, when it loads, while switching product
 * does not load the page again. The first language and the first product are
 * the ones served at the root.
 */
export function buildTagScript(base: string, langs: readonly string[], products: readonly string[]): string {
	const [root, ...others] = products;
	const lang = langs.length > 1 ? `(?:(?:${langs.slice(1).join('|')})/)?` : '';
	const path = others.length ? `^${base}/${lang}(${others.join('|')})(?:/|$)` : '^()';
	function define(name: string, pattern: string, fallback: string) {
		const product = new RegExp(pattern);
		(window as unknown as Record<string, unknown>)[name] = (_type: string, payload: { url: string }) => ({
			...payload,
			tag: product.exec(new URL(payload.url, location.href).pathname)?.[1] || fallback,
		});
	}
	return `(${define.toString()})(${[BEFORE_SEND, path, root].map((v) => JSON.stringify(v)).join(', ')});`;
}
