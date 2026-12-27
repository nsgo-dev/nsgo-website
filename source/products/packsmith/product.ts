// Packsmith's page is for players. Keep facts in sync with its README, docs, catalog and code, and use the names from its locales.
import { defineProduct, type ProductOptions } from '../../src/kit/config';
import type { Release } from './release';

export const repo = 'https://github.com/nsgo-dev/packsmith';
const download = {
	en: 'Download', zh: '下载', 'zh-tw': '下載', ja: 'ダウンロード', ko: '다운로드', es: 'Descargar', fr: 'Télécharger',
	de: 'Herunterladen', pt: 'Baixar', ru: 'Скачать', it: 'Scarica', vi: 'Tải xuống', id: 'Unduh', tr: 'İndir',
};

const product = {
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
		en: 'Packsmith is an addon manager for World of Warcraft Forever. Pick one of 17 ready-made packs, install it in one step, switch or combine packs, and undo it if you change your mind.',
		zh: 'Packsmith 是《魔兽世界：无限》的插件管理器。17 套现成的整合包任选，一步装好，可以更换或叠加，不满意就撤销。',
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
		headline: { en: ['Take a pack', 'off the shelf'], zh: ['从架上挑一套，', '插件就配齐了'] },
		lead: {
			en: 'Packsmith installs sets of addons for World of Warcraft Forever. Pick the one for how you play, install it in one step, and undo it if you change your mind.',
			zh: 'Packsmith 为《魔兽世界：无限》安装成套的插件。按你的玩法挑一套，一步装好，不满意就撤销。',
		},
		visual: './products/packsmith/components/Shelf.tsx',
		sections: [
			{ type: 'component', component: './products/packsmith/components/Tour.tsx' },
			{ type: 'component', component: './products/packsmith/components/Swap.tsx' },
			{ type: 'component', component: './products/packsmith/components/Regret.tsx' },
			{ type: 'component', component: './products/packsmith/components/Share.tsx' },
			{ type: 'component', component: './products/packsmith/components/Status.tsx' },
		],
	},
} satisfies ProductOptions;

export function packsmithWithRelease(release?: Release): ProductOptions {
	const actions = release?.installers
		? [{ label: 'macOS · DMG', href: release.installers.mac }, { label: 'Windows x64 · EXE', href: release.installers.windows }]
		: [{ label: download, href: `${repo}/releases/latest` }];
	return defineProduct({
		...product,
		home: { ...product.home, actions, status: release ? undefined : 'macOS · Windows x64' },
	});
}

export default packsmithWithRelease();
