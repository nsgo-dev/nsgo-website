// Metadata loaders for products' own pages (separate from their components so
// route loaders do not pull page bundles into the root home page).
import type { SiteLang } from './locales';

export interface ProductPageMeta {
	title: string;
	description: string;
}

export const productPageMeta: Record<string, Record<string, (lang: SiteLang) => Promise<ProductPageMeta>>> = {
	nsgo: {
		benchmarks: async (lang) => {
			const { benchmarkCopies } = await import('../products/nsgo/lib/benchmark-copy');
			return { title: benchmarkCopies[lang].title, description: benchmarkCopies[lang].description };
		},
	},
};
