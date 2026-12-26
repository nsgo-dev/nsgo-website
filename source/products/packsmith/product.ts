// Packsmith's product of the site, at /packsmith/: an addon manager for World
// of Warcraft Forever, with the docs of nsgo-dev/packsmith's docs/public/. The
// reader is a player. Every fact comes from that repository's README, docs,
// catalog and code, and the names of pages and buttons from its locales/. Keep
// both languages saying the same thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/packsmith';

export default defineProduct({
	id: 'packsmith',
	name: 'Packsmith',
	group: 'apps',
	tags: ['apps'],
	tagline: {
		en: 'Addon packs for World of Warcraft Forever, installed in one step',
		zh: '《魔兽世界：无限》插件整合包，一步装好',
	},
	title: {
		en: 'Packsmith: addon packs for World of Warcraft Forever',
		zh: 'Packsmith：《魔兽世界：无限》插件整合包',
	},
	description: {
		en: 'Packsmith is an addon manager for World of Warcraft Forever. Pick one of 17 ready-made packs, install it in one step, switch or combine packs, and undo it if you change your mind. Not released yet: build it from source.',
		zh: 'Packsmith 是《魔兽世界：无限》的插件管理器。17 套现成的整合包任选，一步装好，可以更换或叠加，不满意就撤销。目前还没有正式版本，需要从源码构建。',
	},
	logo: './products/packsmith/assets/logo.png',
	theme: {
		// The app's ember. White is what the kit writes on a filled button, so
		// these stay dark enough for it; the home page's own have the app's dark
		// words on the ember (styles.css).
		palette: {
			dark: '#ff9e3d',
			light: '#a84a00',
			gradientDark: 'linear-gradient(100deg, #ffd3a3 0%, #ff9e3d 60%, #ff7a1a 100%)',
			gradientLight: 'linear-gradient(100deg, #d96a00 0%, #b84a00 100%)',
			ctaDark: '#a84a00',
			ctaLight: '#a84a00',
		},
		hero: 'center',
		backdrop: 'paper',
		surface: 'bento',
	},
	public: './products/packsmith/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	footer: { copyright: '© 2026 NSGo', license: { label: 'Apache-2.0', href: `${repo}/blob/main/LICENSE` } },
	home: {
		status: { en: 'Not released yet', zh: '还没有正式版本' },
		headline: { en: ['Take a pack', 'off the shelf'], zh: ['从架上挑一套，', '插件就配齐了'] },
		lead: {
			en: 'Packsmith installs sets of addons for World of Warcraft Forever. Pick the one for how you play, install it in one step, and undo it if you change your mind.',
			zh: 'Packsmith 为《魔兽世界：无限》安装成套的插件。按你的玩法挑一套，一步装好，不满意就撤销。',
		},
		actions: [
			{ label: { en: 'How to get it', zh: '怎么获取' }, href: 'docs/install/' },
			{ label: { en: 'Read the docs', zh: '查看文档' }, href: 'docs/' },
		],
		visual: './products/packsmith/components/Shelf.tsx',
		sections: [
			{ type: 'component', component: './products/packsmith/components/Tour.tsx' },
			{ type: 'component', component: './products/packsmith/components/Swap.tsx' },
			{ type: 'component', component: './products/packsmith/components/Regret.tsx' },
			{ type: 'component', component: './products/packsmith/components/Share.tsx' },
			{ type: 'component', component: './products/packsmith/components/Status.tsx' },
		],
	},
});
