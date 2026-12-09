// nsgo.dev's settings: its languages and the products it serves, NSGo at the
// root and every other under /<id>/. vite.config.ts reads this file.
import media from './products/media/product';
import nsgo from './products/nsgo/product';
import tsx from './products/tsx/product';
import { defineSite } from './src/kit/config';
import { SITE_LANGS } from './src/locales';

export default defineSite({
	siteUrl: 'https://nsgo.dev',
	languages: [...SITE_LANGS],
	products: [nsgo, media, tsx],
});
