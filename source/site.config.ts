// nsgo.dev's settings: its languages, the products it serves, NSGo at the
// root and every other under /<id>/, and the products with sites of their own
// that its dock links to. vite.config.ts reads this file.
import agio from './products/agio/product';
import cloudflare from './products/cloudflare/product';
import deployer from './products/deployer/product';
import game from './products/game/product';
import hando from './products/hando/product';
import kiln from './products/kiln/product';
import launcher from './products/launcher/product';
import media from './products/media/product';
import nsgo from './products/nsgo/product';
import packsmith from './products/packsmith/product';
import pet from './products/pet/product';
import rich from './products/rich/product';
import remote from './products/remote/product';
import scenra from './products/scenra/product';
import stage from './products/stage/product';
import onegit from './products/onegit/product';
import setupNsgo from './products/setup-nsgo/product';
import tsx from './products/tsx/product';
import ui from './products/ui/product';
import weft from './products/weft/product';
import { defineSite } from './src/kit/config';
import { communityCopies } from './src/lib/community-copy';
import { SITE_LANGS, type SiteLang } from './src/locales';

const localizedCommunity = <K extends 'navLabel' | 'navNote'>(key: K) =>
	Object.fromEntries(SITE_LANGS.map((lang) => [lang, communityCopies[lang][key]])) as Record<SiteLang, string>;

const startLabel = {
	en: 'Start here',
	zh: '从这里开始',
	'zh-tw': '從這裡開始',
	ja: 'はじめに',
	ko: '시작하기',
	es: 'Empieza aquí',
	fr: 'Pour commencer',
	de: 'Hier starten',
	pt: 'Comece aqui',
	ru: 'Начните здесь',
	it: 'Inizia qui',
	vi: 'Bắt đầu tại đây',
	id: 'Mulai di sini',
	tr: 'Buradan başlayın',
};

const tagLabels = {
	libraries: {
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
	apps: {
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
	games: {
		en: 'Games',
		zh: '游戏',
		'zh-tw': '遊戲',
		ja: 'ゲーム',
		ko: '게임',
		es: 'Juegos',
		fr: 'Jeux',
		de: 'Spiele',
		pt: 'Jogos',
		ru: 'Игры',
		it: 'Giochi',
		vi: 'Trò chơi',
		id: 'Game',
		tr: 'Oyunlar',
	},
	tools: {
		en: 'Tools',
		zh: '工具',
		'zh-tw': '工具',
		ja: 'ツール',
		ko: '도구',
		es: 'Herramientas',
		fr: 'Outils',
		de: 'Werkzeuge',
		pt: 'Ferramentas',
		ru: 'Инструменты',
		it: 'Strumenti',
		vi: 'Công cụ',
		id: 'Alat',
		tr: 'Araçlar',
	},
	examples: {
		en: 'Examples',
		zh: '示例',
		'zh-tw': '範例',
		ja: 'サンプル',
		ko: '예제',
		es: 'Ejemplos',
		fr: 'Exemples',
		de: 'Beispiele',
		pt: 'Exemplos',
		ru: 'Примеры',
		it: 'Esempi',
		vi: 'Ví dụ',
		id: 'Contoh',
		tr: 'Örnekler',
	},
} as const;

export default defineSite({
	siteUrl: 'https://nsgo.dev',
	languages: [...SITE_LANGS],
	products: [nsgo, launcher, game, tsx, ui, media, rich, kiln, stage, remote, deployer, cloudflare, agio, weft, packsmith, scenra, hando, pet, onegit, setupNsgo],
	productGroups: [
		// The dock takes the groups in this order: the launcher comes before NSGo.
		{ id: 'start', label: startLabel },
		{ id: 'libraries', label: tagLabels.libraries },
		// Apps and tools are listed on the projects page, not in the dock.
		{ id: 'apps', menu: false, label: tagLabels.apps },
		{ id: 'tools', menu: false, label: tagLabels.tools },
	],
	projectTags: [
		{ id: 'libraries', label: tagLabels.libraries },
		{ id: 'apps', label: tagLabels.apps },
		{ id: 'games', label: tagLabels.games },
		{ id: 'tools', label: tagLabels.tools },
		{ id: 'examples', label: tagLabels.examples },
	],
	repoTags: {
		'aether-game': ['games'],
		catgame: ['games'],
		'orbit-academy-game': ['games'],
		'game-ember-vigil': ['games'],
		'game-sandial': ['games'],
		jimo: ['apps'],
		'reel-app': ['apps'],
		'agy-monitor': ['apps'],
		'spruce-app': ['apps'],
		'nsgo-umapp': ['apps'],
		'nsgo-icons-kubai': ['libraries'],
		'nsgo-icons-flags': ['libraries'],
		'nsgo-labic': ['tools'],
		'nsgo-cadence': ['examples'],
	},
	// The site's own repository, the CI status page and the Homebrew tap are not projects of their own.
	hiddenRepos: ['https://github.com/nsgo-dev/nsgo-website', 'https://github.com/nsgo-dev/ci-status', 'https://github.com/nsgo-dev/homebrew-tap'],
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
	privacy: 'https://github.com/nsgo-dev/nsgo-website/blob/main/PRIVACY.md',
});
