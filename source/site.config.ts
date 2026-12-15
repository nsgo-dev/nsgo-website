// nsgo.dev's settings: its languages, the products it serves, NSGo at the
// root and every other under /<id>/, and the products with sites of their own
// that its menu of products links to. vite.config.ts reads this file.
import agio from './products/agio/product';
import game from './products/game/product';
import kiln from './products/kiln/product';
import media from './products/media/product';
import nsgo from './products/nsgo/product';
import rich from './products/rich/product';
import scenra from './products/scenra/product';
import tsx from './products/tsx/product';
import { defineSite } from './src/kit/config';
import { communityCopies } from './src/lib/community-copy';
import { SITE_LANGS, type SiteLang } from './src/locales';

const localizedCommunity = <K extends 'navLabel' | 'navNote'>(key: K) =>
	Object.fromEntries(SITE_LANGS.map((lang) => [lang, communityCopies[lang][key]])) as Record<SiteLang, string>;

export default defineSite({
	siteUrl: 'https://nsgo.dev',
	languages: [...SITE_LANGS],
	products: [nsgo, game, tsx, media, rich, kiln, agio, scenra],
	productGroups: [
		{
			id: 'libraries',
			label: {
				en: 'Libraries',
				zh: '库',
				'zh-tw': '函式庫',
				ja: 'ライブラリ',
				ko: '라이브러리',
				es: 'Bibliotecas',
				fr: 'Bibliothèques',
				de: 'Bibliotheken',
				pt: 'Bibliotecas',
				ru: 'Библиотеки',
				it: 'Librerie',
				vi: 'Thư viện',
				id: 'Pustaka',
				tr: 'Kütüphaneler',
			},
		},
		{
			// Apps are listed on the projects page, not in the menu of products.
			id: 'apps',
			menu: false,
			label: {
				en: 'Apps',
				zh: '应用',
				'zh-tw': '應用',
				ja: 'アプリ',
				ko: '앱',
				es: 'Apps',
				fr: 'Apps',
				de: 'Apps',
				pt: 'Apps',
				ru: 'Приложения',
				it: 'App',
				vi: 'Ứng dụng',
				id: 'Aplikasi',
				tr: 'Uygulamalar',
			},
		},
	],
	// The site's own repository is not a project of its own.
	hiddenRepos: ['https://github.com/nsgo-dev/nsgo-website'],
	community: [
		{
			label: localizedCommunity('navLabel'),
			note: localizedCommunity('navNote'),
			href: '/community/',
			icon: 'nsgo',
		},
		{
			label: {
				en: 'Telegram group',
				zh: 'Telegram 群组',
				'zh-tw': 'Telegram 群組',
				ja: 'Telegram グループ',
				ko: 'Telegram 그룹',
				es: 'Grupo de Telegram',
				fr: 'Groupe Telegram',
				de: 'Telegram-Gruppe',
				pt: 'Grupo no Telegram',
				ru: 'Группа в Telegram',
				it: 'Gruppo Telegram',
				vi: 'Nhóm Telegram',
				id: 'Grup Telegram',
				tr: 'Telegram grubu',
			},
			note: '@nsgo_dev',
			href: 'https://t.me/nsgo_dev',
			icon: 'telegram',
		},
		{
			label: 'Awesome NSGo',
			note: {
				en: 'Apps, libraries and resources',
				zh: '应用、库和资源',
				'zh-tw': '應用、函式庫與資源',
				ja: 'アプリ・ライブラリ・リソース',
				ko: '앱, 라이브러리 및 리소스',
				es: 'Apps, bibliotecas y recursos',
				fr: 'Apps, bibliothèques et ressources',
				de: 'Apps, Bibliotheken und Ressourcen',
				pt: 'Apps, bibliotecas e recursos',
				ru: 'Приложения, библиотеки и ресурсы',
				it: 'App, librerie e risorse',
				vi: 'Ứng dụng, thư viện và tài nguyên',
				id: 'Aplikasi, pustaka, dan sumber daya',
				tr: 'Uygulamalar, kütüphaneler ve kaynaklar',
			},
			href: 'https://awesomensgo.dev/',
			icon: 'awesome-nsgo',
		},
	],
	accounts: [
		{ label: 'ONEO', note: '@oneo666', href: 'https://x.com/oneo666', icon: 'x.com', avatar: './products/nsgo/assets/sponsors/oneo-me.jpg' },
		{ label: '小莫', note: '@suzukaze_haduki', href: 'https://x.com/suzukaze_haduki', icon: 'x.com', avatar: './products/nsgo/assets/sponsors/houko.png' },
	],
});
