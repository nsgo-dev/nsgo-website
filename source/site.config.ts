// nsgo.dev's settings: its languages, the products it serves, NSGo at the
// root and every other under /<id>/, and the products with sites of their own
// that its menu of products links to. vite.config.ts reads this file.
import media from './products/media/product';
import nsgo from './products/nsgo/product';
import rich from './products/rich/product';
import tsx from './products/tsx/product';
import { defineSite } from './src/kit/config';
import { SITE_LANGS } from './src/locales';

export default defineSite({
	siteUrl: 'https://nsgo.dev',
	languages: [...SITE_LANGS],
	products: [nsgo, tsx, media, rich],
	productLinks: [
		{
			name: 'NSGo Game',
			tagline: { en: 'A pure-Go 2D and 3D game engine for NSGo', zh: '纯 Go 编写的 NSGo 2D 与 3D 游戏引擎' },
			logo: './links/nsgo-game.png',
			href: 'https://nsgo.games/',
			repo: 'https://github.com/nsgo-dev/nsgo-game',
		},
	],
	accounts: [
		{ label: 'ONEO', note: '@oneo666', href: 'https://x.com/oneo666', icon: 'x.com', avatar: './products/nsgo/assets/sponsors/oneo-me.jpg' },
		{ label: '小莫', note: '@suzukaze_haduki', href: 'https://x.com/suzukaze_haduki', icon: 'x.com', avatar: './products/nsgo/assets/sponsors/houko.png' },
	],
});
