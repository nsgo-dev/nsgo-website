// The rendered HTML of a docs page or a community post. A prerendered page
// already holds it, so the data the page hydrates from carries none of it,
// instead of a second copy as large as the page, and the client reads it back
// from the element marked data-page-html. Pages reached by navigating get it
// from the loader as before.
import { createSerializationAdapter } from '@tanstack/solid-router';

export class PageHtml {
	constructor(readonly html: string) {}
}

/** A page's data with its HTML wrapped, so that hydration leaves it out. */
export type WithPageHtml<T extends { html: string }> = Omit<T, 'html'> & { html: PageHtml };

export const pageHtmlAdapter = createSerializationAdapter({
	key: 'page-html',
	test: (value): value is PageHtml => value instanceof PageHtml,
	toSerializable: () => 0,
	// The page's markup is parsed before the hydration data that follows it.
	fromSerializable: () => new PageHtml(document.querySelector('[data-page-html]')?.innerHTML ?? ''),
});
