// Every language a site may turn on, with the words of the site's frame in
// it: the header, its menus, the footer and the sponsors page. A site lists the
// ones it uses in its languages setting; the first is served at the root and
// each other under its code, as zh/ or ja/. A project changes the plain words
// with its strings setting.
import type { Link } from './config';

export interface UI {
	nav: Record<'label' | 'menu' | 'products' | 'projects' | 'allProjects' | 'home' | 'docs' | 'benchmarks' | 'github' | 'community' | 'feedback' | 'privacy' | 'sponsors', string>;
	theme: Record<'name' | 'light' | 'dark' | 'auto', string>;
	language: Record<'name' | 'auto', string>;
	start: string;
	inDevelopment: string;
	license: string;
	/** The notes of NSGo's places, the default community menu. */
	community: { nsgo: string; telegram: string; awesome: string };
	projects: {
		title: string;
		description: (owner: string) => string;
		searchPlaceholder: string;
		/** The tag filters' group, every project, and the repositories without a tag. */
		filters: string;
		all: string;
		others: string;
		empty: string;
		viewOrg: (owner: string) => string;
	};
	sponsors: {
		title: string;
		description: (name: string) => string;
		become: string;
		/** The button of a maintainer's card. */
		sponsor: string;
		/** Under the home page's first tier. */
		homeText: (name: string) => string;
		/** On the invitation to a tier's empty places. */
		left: (n: number) => string;
	};
}

export interface Locale {
	/** Its name in itself, as the language menu lists it. */
	label: string;
	/** Its BCP-47 tag, for lang attributes, Starlight and dates. */
	tag: string;
	/** Its Open Graph locale. */
	og: string;
	/** The language menu's mark for it. */
	mark: string;
	/** Written without spaces between words, so lines join without one. */
	cjk?: boolean;
	ui: UI;
}

const en: UI = {
	nav: { label: 'Main', menu: 'Menu', products: 'Products', projects: 'Projects', allProjects: 'All projects', home: 'Home', docs: 'Docs', benchmarks: 'Benchmarks', github: 'GitHub', community: 'Community', feedback: 'Feedback', privacy: 'Privacy', sponsors: 'Sponsors' },
	theme: { name: 'Theme', light: 'Light', dark: 'Dark', auto: 'Auto' },
	language: { name: 'Language', auto: 'Auto' },
	start: 'Get started',
	inDevelopment: 'In development',
	license: 'MIT',
	community: { nsgo: 'The cross-platform native UI engine', telegram: 'NSGo Telegram', awesome: 'Apps, libraries and resources' },
	projects: {
		title: 'Projects',
		description: (owner) => `Frameworks, libraries, components, apps and games built under ${owner}.`,
		searchPlaceholder: 'Filter projects…',
		filters: 'Filter by tag',
		all: 'All',
		others: 'Other repositories',
		empty: 'No matching projects.',
		viewOrg: (owner) => `${owner} on GitHub`,
	},
	sponsors: {
		title: 'Sponsors',
		description: (name) => `The companies and people whose sponsorship keeps ${name} going.`,
		become: 'Become a sponsor',
		sponsor: 'Sponsor',
		homeText: (name) => `${name} is kept going by these sponsors.`,
		left: (n) => `${n} ${n === 1 ? 'place' : 'places'} left`,
	},
};

const zh: UI = {
	nav: { label: '主导航', menu: '菜单', products: '产品', projects: '项目', allProjects: '全部项目', home: '首页', docs: '文档', benchmarks: '性能', github: 'GitHub', community: '社区', feedback: '反馈', privacy: '隐私', sponsors: '赞助' },
	theme: { name: '主题', light: '浅色', dark: '深色', auto: '自动' },
	language: { name: '语言', auto: '自动' },
	start: '入门指南',
	inDevelopment: '开发中',
	license: 'MIT',
	community: { nsgo: '跨平台原生 UI 引擎', telegram: 'NSGo Telegram 群组', awesome: '应用、库和资源' },
	projects: {
		title: '项目',
		description: (owner) => `${owner} 下的框架、库、组件、官方应用与游戏。`,
		searchPlaceholder: '筛选项目…',
		filters: '按标签筛选',
		all: '全部',
		others: '其他仓库',
		empty: '没有匹配的项目。',
		viewOrg: (owner) => `在 GitHub 查看 ${owner}`,
	},
	sponsors: {
		title: '赞助',
		description: (name) => `感谢这些企业和个人的赞助，让 ${name} 得以持续发展。`,
		become: '成为赞助者',
		sponsor: '赞助',
		homeText: (name) => `这些赞助者支持着 ${name} 的持续发展。`,
		left: (n) => `还剩 ${n} 个位置`,
	},
};

const zhTW: UI = {
	nav: { label: '主導覽', menu: '選單', products: '產品', projects: '專案', allProjects: '全部專案', home: '首頁', docs: '文件', benchmarks: '效能', github: 'GitHub', community: '社群', feedback: '意見回饋', privacy: '隱私', sponsors: '贊助' },
	theme: { name: '主題', light: '淺色', dark: '深色', auto: '自動' },
	language: { name: '語言', auto: '自動' },
	start: '入門指南',
	inDevelopment: '開發中',
	license: 'MIT',
	community: { nsgo: '跨平台原生 UI 引擎', telegram: 'NSGo Telegram 群組', awesome: '應用程式、函式庫和資源' },
	projects: {
		title: '專案',
		description: (owner) => `${owner} 旗下的框架、函式庫、元件、官方應用與遊戲。`,
		searchPlaceholder: '篩選專案…',
		filters: '依標籤篩選',
		all: '全部',
		others: '其他儲存庫',
		empty: '沒有符合的專案。',
		viewOrg: (owner) => `在 GitHub 查看 ${owner}`,
	},
	sponsors: {
		title: '贊助',
		description: (name) => `感謝這些企業和個人的贊助，讓 ${name} 得以持續發展。`,
		become: '成為贊助者',
		sponsor: '贊助',
		homeText: (name) => `這些贊助者支持著 ${name} 的持續發展。`,
		left: (n) => `還剩 ${n} 個位置`,
	},
};

const ja: UI = {
	nav: { label: 'メイン', menu: 'メニュー', products: '製品', projects: 'プロジェクト', allProjects: 'すべてのプロジェクト', home: 'ホーム', docs: 'ドキュメント', benchmarks: 'ベンチマーク', github: 'GitHub', community: 'コミュニティ', feedback: 'フィードバック', privacy: 'プライバシー', sponsors: 'スポンサー' },
	theme: { name: 'テーマ', light: 'ライト', dark: 'ダーク', auto: '自動' },
	language: { name: '言語', auto: '自動' },
	start: 'はじめる',
	inDevelopment: '開発中',
	license: 'MIT',
	community: { nsgo: 'クロスプラットフォームのネイティブ UI エンジン', telegram: 'NSGo Telegram', awesome: 'アプリ、ライブラリ、リソース' },
	projects: {
		title: 'プロジェクト',
		description: (owner) => `${owner} で開発されているフレームワーク、ライブラリ、コンポーネント、アプリ、ゲーム一覧。`,
		searchPlaceholder: 'プロジェクトを絞り込み…',
		filters: 'タグで絞り込み',
		all: 'すべて',
		others: 'その他のリポジトリ',
		empty: '一致するプロジェクトがありません。',
		viewOrg: (owner) => `GitHub で ${owner} を見る`,
	},
	sponsors: {
		title: 'スポンサー',
		description: (name) => `${name} の開発を支えてくださる企業と個人のスポンサーです。`,
		become: 'スポンサーになる',
		sponsor: 'スポンサー',
		homeText: (name) => `${name} はこれらのスポンサーに支えられています。`,
		left: (n) => `残り ${n} 枠`,
	},
};

const ko: UI = {
	nav: { label: '주요', menu: '메뉴', products: '제품', projects: '프로젝트', allProjects: '모든 프로젝트', home: '홈', docs: '문서', benchmarks: '벤치마크', github: 'GitHub', community: '커뮤니티', feedback: '피드백', privacy: '개인정보', sponsors: '후원' },
	theme: { name: '테마', light: '라이트', dark: '다크', auto: '자동' },
	language: { name: '언어', auto: '자동' },
	start: '시작하기',
	inDevelopment: '개발 중',
	license: 'MIT',
	community: { nsgo: '크로스 플랫폼 네이티브 UI 엔진', telegram: 'NSGo Telegram', awesome: '앱, 라이브러리, 리소스' },
	projects: {
		title: '프로젝트',
		description: (owner) => `${owner}에서 만드는 프레임워크, 라이브러리, 컴포넌트, 앱과 게임입니다.`,
		searchPlaceholder: '프로젝트 필터링…',
		filters: '태그별 필터',
		all: '전체',
		others: '기타 저장소',
		empty: '일치하는 프로젝트가 없습니다.',
		viewOrg: (owner) => `GitHub에서 ${owner} 보기`,
	},
	sponsors: {
		title: '후원',
		description: (name) => `${name}의 개발을 이어 가게 해 주는 기업과 개인 후원자입니다.`,
		become: '후원하기',
		sponsor: '후원하기',
		homeText: (name) => `${name}은(는) 이 후원사들의 지원으로 이어지고 있습니다.`,
		left: (n) => `${n}자리 남음`,
	},
};

const es: UI = {
	nav: { label: 'Principal', menu: 'Menú', products: 'Productos', projects: 'Proyectos', allProjects: 'Todos los proyectos', home: 'Inicio', docs: 'Documentación', benchmarks: 'Benchmarks', github: 'GitHub', community: 'Comunidad', feedback: 'Comentarios', privacy: 'Privacidad', sponsors: 'Patrocinadores' },
	theme: { name: 'Tema', light: 'Claro', dark: 'Oscuro', auto: 'Automático' },
	language: { name: 'Idioma', auto: 'Automático' },
	start: 'Empezar',
	inDevelopment: 'En desarrollo',
	license: 'MIT',
	community: { nsgo: 'El motor de UI nativa multiplataforma', telegram: 'NSGo en Telegram', awesome: 'Apps, bibliotecas y recursos' },
	projects: {
		title: 'Proyectos',
		description: (owner) => `Frameworks, bibliotecas, componentes, apps y juegos construidos bajo ${owner}.`,
		searchPlaceholder: 'Filtrar proyectos…',
		filters: 'Filtrar por etiqueta',
		all: 'Todos',
		others: 'Otros repositorios',
		empty: 'No hay proyectos coincidentes.',
		viewOrg: (owner) => `${owner} en GitHub`,
	},
	sponsors: {
		title: 'Patrocinadores',
		description: (name) => `Las empresas y personas cuyo patrocinio mantiene ${name} en marcha.`,
		become: 'Patrocinar',
		sponsor: 'Patrocinar',
		homeText: (name) => `${name} sigue adelante gracias a estos patrocinadores.`,
		left: (n) => (n === 1 ? 'Queda 1 lugar' : `Quedan ${n} lugares`),
	},
};

const fr: UI = {
	nav: { label: 'Principal', menu: 'Menu', products: 'Produits', projects: 'Projets', allProjects: 'Tous les projets', home: 'Accueil', docs: 'Documentation', benchmarks: 'Benchmarks', github: 'GitHub', community: 'Communauté', feedback: 'Retours', privacy: 'Confidentialité', sponsors: 'Sponsors' },
	theme: { name: 'Thème', light: 'Clair', dark: 'Sombre', auto: 'Automatique' },
	language: { name: 'Langue', auto: 'Automatique' },
	start: 'Commencer',
	inDevelopment: 'En développement',
	license: 'MIT',
	community: { nsgo: 'Le moteur d’UI native multiplateforme', telegram: 'NSGo sur Telegram', awesome: 'Apps, bibliothèques et ressources' },
	projects: {
		title: 'Projets',
		description: (owner) => `Frameworks, bibliothèques, composants, apps et jeux développés sous ${owner}.`,
		searchPlaceholder: 'Filtrer les projets…',
		filters: 'Filtrer par étiquette',
		all: 'Tous',
		others: 'Autres dépôts',
		empty: 'Aucun projet correspondant.',
		viewOrg: (owner) => `${owner} sur GitHub`,
	},
	sponsors: {
		title: 'Sponsors',
		description: (name) => `Les entreprises et les personnes dont le soutien fait avancer ${name}.`,
		become: 'Devenir sponsor',
		sponsor: 'Sponsoriser',
		homeText: (name) => `${name} avance grâce à ces sponsors.`,
		left: (n) => (n === 1 ? '1 place restante' : `${n} places restantes`),
	},
};

const de: UI = {
	nav: { label: 'Haupt', menu: 'Menü', products: 'Produkte', projects: 'Projekte', allProjects: 'Alle Projekte', home: 'Startseite', docs: 'Dokumentation', benchmarks: 'Benchmarks', github: 'GitHub', community: 'Community', feedback: 'Feedback', privacy: 'Datenschutz', sponsors: 'Sponsoren' },
	theme: { name: 'Design', light: 'Hell', dark: 'Dunkel', auto: 'Automatisch' },
	language: { name: 'Sprache', auto: 'Automatisch' },
	start: 'Loslegen',
	inDevelopment: 'In Entwicklung',
	license: 'MIT',
	community: { nsgo: 'Die plattformübergreifende native UI-Engine', telegram: 'NSGo auf Telegram', awesome: 'Apps, Bibliotheken und Ressourcen' },
	projects: {
		title: 'Projekte',
		description: (owner) => `Frameworks, Bibliotheken, Komponenten, Apps und Spiele unter ${owner}.`,
		searchPlaceholder: 'Projekte filtern…',
		filters: 'Nach Tag filtern',
		all: 'Alle',
		others: 'Weitere Repositorys',
		empty: 'Keine passenden Projekte.',
		viewOrg: (owner) => `${owner} auf GitHub`,
	},
	sponsors: {
		title: 'Sponsoren',
		description: (name) => `Die Unternehmen und Menschen, deren Unterstützung ${name} am Laufen hält.`,
		become: 'Sponsor werden',
		sponsor: 'Sponsern',
		homeText: (name) => `${name} wird von diesen Sponsoren getragen.`,
		left: (n) => (n === 1 ? '1 Platz frei' : `${n} Plätze frei`),
	},
};

const pt: UI = {
	nav: { label: 'Principal', menu: 'Menu', products: 'Produtos', projects: 'Projetos', allProjects: 'Todos os projetos', home: 'Início', docs: 'Documentação', benchmarks: 'Benchmarks', github: 'GitHub', community: 'Comunidade', feedback: 'Feedback', privacy: 'Privacidade', sponsors: 'Patrocinadores' },
	theme: { name: 'Tema', light: 'Claro', dark: 'Escuro', auto: 'Automático' },
	language: { name: 'Idioma', auto: 'Automático' },
	start: 'Começar',
	inDevelopment: 'Em desenvolvimento',
	license: 'MIT',
	community: { nsgo: 'O motor de UI nativa multiplataforma', telegram: 'NSGo no Telegram', awesome: 'Apps, bibliotecas e recursos' },
	projects: {
		title: 'Projetos',
		description: (owner) => `Frameworks, bibliotecas, componentes, apps e jogos criados em ${owner}.`,
		searchPlaceholder: 'Filtrar projetos…',
		filters: 'Filtrar por tag',
		all: 'Todos',
		others: 'Outros repositórios',
		empty: 'Nenhum projeto encontrado.',
		viewOrg: (owner) => `${owner} no GitHub`,
	},
	sponsors: {
		title: 'Patrocinadores',
		description: (name) => `As empresas e pessoas cujo patrocínio mantém ${name} em andamento.`,
		become: 'Patrocinar',
		sponsor: 'Patrocinar',
		homeText: (name) => `${name} segue em frente graças a estes patrocinadores.`,
		left: (n) => (n === 1 ? 'Resta 1 vaga' : `Restam ${n} vagas`),
	},
};

const ru: UI = {
	nav: { label: 'Основное', menu: 'Меню', products: 'Продукты', projects: 'Проекты', allProjects: 'Все проекты', home: 'Главная', docs: 'Документация', benchmarks: 'Бенчмарки', github: 'GitHub', community: 'Сообщество', feedback: 'Отзывы', privacy: 'Конфиденциальность', sponsors: 'Спонсоры' },
	theme: { name: 'Тема', light: 'Светлая', dark: 'Тёмная', auto: 'Авто' },
	language: { name: 'Язык', auto: 'Авто' },
	start: 'Начать',
	inDevelopment: 'В разработке',
	license: 'MIT',
	community: { nsgo: 'Кроссплатформенный нативный UI-движок', telegram: 'NSGo в Telegram', awesome: 'Приложения, библиотеки и ресурсы' },
	projects: {
		title: 'Проекты',
		description: (owner) => `Фреймворки, библиотеки, компоненты, приложения и игры в организации ${owner}.`,
		searchPlaceholder: 'Поиск по проектам…',
		filters: 'Фильтр по тегу',
		all: 'Все',
		others: 'Другие репозитории',
		empty: 'Подходящих проектов нет.',
		viewOrg: (owner) => `${owner} на GitHub`,
	},
	sponsors: {
		title: 'Спонсоры',
		description: (name) => `Компании и люди, чья поддержка помогает развивать ${name}.`,
		become: 'Стать спонсором',
		sponsor: 'Поддержать',
		homeText: (name) => `${name} развивается благодаря этим спонсорам.`,
		left: (n) => `Свободно мест: ${n}`,
	},
};

const it: UI = {
	nav: { label: 'Principale', menu: 'Menu', products: 'Prodotti', projects: 'Progetti', allProjects: 'Tutti i progetti', home: 'Home', docs: 'Documentazione', benchmarks: 'Benchmark', github: 'GitHub', community: 'Community', feedback: 'Feedback', privacy: 'Privacy', sponsors: 'Sponsor' },
	theme: { name: 'Tema', light: 'Chiaro', dark: 'Scuro', auto: 'Automatico' },
	language: { name: 'Lingua', auto: 'Automatica' },
	start: 'Inizia',
	inDevelopment: 'In sviluppo',
	license: 'MIT',
	community: { nsgo: 'Il motore di UI nativa multipiattaforma', telegram: 'NSGo su Telegram', awesome: 'App, librerie e risorse' },
	projects: {
		title: 'Progetti',
		description: (owner) => `Framework, librerie, componenti, app e giochi sviluppati sotto ${owner}.`,
		searchPlaceholder: 'Filtra progetti…',
		filters: 'Filtra per tag',
		all: 'Tutti',
		others: 'Altri repository',
		empty: 'Nessun progetto corrispondente.',
		viewOrg: (owner) => `${owner} su GitHub`,
	},
	sponsors: {
		title: 'Sponsor',
		description: (name) => `Le aziende e le persone il cui sostegno porta avanti ${name}.`,
		become: 'Diventa sponsor',
		sponsor: 'Sponsorizza',
		homeText: (name) => `${name} va avanti grazie a questi sponsor.`,
		left: (n) => (n === 1 ? 'Resta 1 posto' : `Restano ${n} posti`),
	},
};

const vi: UI = {
	nav: { label: 'Chính', menu: 'Menu', products: 'Sản phẩm', projects: 'Dự án', allProjects: 'Tất cả dự án', home: 'Trang chủ', docs: 'Tài liệu', benchmarks: 'Hiệu năng', github: 'GitHub', community: 'Cộng đồng', feedback: 'Góp ý', privacy: 'Quyền riêng tư', sponsors: 'Nhà tài trợ' },
	theme: { name: 'Giao diện', light: 'Sáng', dark: 'Tối', auto: 'Tự động' },
	language: { name: 'Ngôn ngữ', auto: 'Tự động' },
	start: 'Bắt đầu',
	inDevelopment: 'Đang phát triển',
	license: 'MIT',
	community: { nsgo: 'Engine UI gốc đa nền tảng', telegram: 'NSGo trên Telegram', awesome: 'Ứng dụng, thư viện và tài nguyên' },
	projects: {
		title: 'Dự án',
		description: (owner) => `Framework, thư viện, thành phần, ứng dụng và trò chơi được xây dựng dưới ${owner}.`,
		searchPlaceholder: 'Lọc dự án…',
		filters: 'Lọc theo thẻ',
		all: 'Tất cả',
		others: 'Kho mã khác',
		empty: 'Không có dự án phù hợp.',
		viewOrg: (owner) => `${owner} trên GitHub`,
	},
	sponsors: {
		title: 'Nhà tài trợ',
		description: (name) => `Các công ty và cá nhân có sự tài trợ giúp ${name} tiếp tục phát triển.`,
		become: 'Trở thành nhà tài trợ',
		sponsor: 'Tài trợ',
		homeText: (name) => `${name} tiếp tục phát triển nhờ các nhà tài trợ này.`,
		left: (n) => `Còn ${n} chỗ trống`,
	},
};

const id: UI = {
	nav: { label: 'Utama', menu: 'Menu', products: 'Produk', projects: 'Proyek', allProjects: 'Semua proyek', home: 'Beranda', docs: 'Dokumentasi', benchmarks: 'Tolok ukur', github: 'GitHub', community: 'Komunitas', feedback: 'Masukan', privacy: 'Privasi', sponsors: 'Sponsor' },
	theme: { name: 'Tema', light: 'Terang', dark: 'Gelap', auto: 'Otomatis' },
	language: { name: 'Bahasa', auto: 'Otomatis' },
	start: 'Mulai',
	inDevelopment: 'Dalam pengembangan',
	license: 'MIT',
	community: { nsgo: 'Mesin UI native lintas platform', telegram: 'NSGo di Telegram', awesome: 'Aplikasi, pustaka, dan sumber daya' },
	projects: {
		title: 'Proyek',
		description: (owner) => `Framework, pustaka, komponen, aplikasi, dan game yang dibangun di bawah ${owner}.`,
		searchPlaceholder: 'Saring proyek…',
		filters: 'Saring menurut tag',
		all: 'Semua',
		others: 'Repositori lain',
		empty: 'Tidak ada proyek yang cocok.',
		viewOrg: (owner) => `${owner} di GitHub`,
	},
	sponsors: {
		title: 'Sponsor',
		description: (name) => `Perusahaan dan orang-orang yang dukungannya membuat ${name} terus berjalan.`,
		become: 'Jadi sponsor',
		sponsor: 'Sponsori',
		homeText: (name) => `${name} terus berjalan berkat para sponsor ini.`,
		left: (n) => `Tersisa ${n} tempat`,
	},
};

const tr: UI = {
	nav: { label: 'Ana', menu: 'Menü', products: 'Ürünler', projects: 'Projeler', allProjects: 'Tüm projeler', home: 'Ana sayfa', docs: 'Belgeler', benchmarks: 'Kıyaslamalar', github: 'GitHub', community: 'Topluluk', feedback: 'Geri bildirim', privacy: 'Gizlilik', sponsors: 'Sponsorlar' },
	theme: { name: 'Tema', light: 'Açık', dark: 'Koyu', auto: 'Otomatik' },
	language: { name: 'Dil', auto: 'Otomatik' },
	start: 'Başlayın',
	inDevelopment: 'Geliştirme aşamasında',
	license: 'MIT',
	community: { nsgo: 'Çapraz platform yerel UI motoru', telegram: 'Telegram’da NSGo', awesome: 'Uygulamalar, kütüphaneler ve kaynaklar' },
	projects: {
		title: 'Projeler',
		description: (owner) => `${owner} altında geliştirilen çerçeveler, kütüphaneler, bileşenler, uygulamalar ve oyunlar.`,
		searchPlaceholder: 'Projeleri filtrele…',
		filters: 'Etikete göre filtrele',
		all: 'Tümü',
		others: 'Diğer depolar',
		empty: 'Eşleşen proje bulunamadı.',
		viewOrg: (owner) => `GitHub’da ${owner}`,
	},
	sponsors: {
		title: 'Sponsorlar',
		description: (name) => `${name} projesini sürdüren şirketler ve kişiler.`,
		become: 'Sponsor ol',
		sponsor: 'Sponsor ol',
		homeText: (name) => `${name} bu sponsorların desteğiyle sürüyor.`,
		left: (n) => `${n} yer kaldı`,
	},
};

export const locales = {
	en: { label: 'English', tag: 'en', og: 'en_US', mark: 'EN', ui: en },
	zh: { label: '简体中文', tag: 'zh-CN', og: 'zh_CN', mark: '简', cjk: true, ui: zh },
	'zh-tw': { label: '繁體中文', tag: 'zh-TW', og: 'zh_TW', mark: '繁', cjk: true, ui: zhTW },
	ja: { label: '日本語', tag: 'ja', og: 'ja_JP', mark: '日', cjk: true, ui: ja },
	ko: { label: '한국어', tag: 'ko', og: 'ko_KR', mark: '한', ui: ko },
	es: { label: 'Español', tag: 'es', og: 'es_ES', mark: 'ES', ui: es },
	fr: { label: 'Français', tag: 'fr', og: 'fr_FR', mark: 'FR', ui: fr },
	de: { label: 'Deutsch', tag: 'de', og: 'de_DE', mark: 'DE', ui: de },
	pt: { label: 'Português', tag: 'pt-BR', og: 'pt_BR', mark: 'PT', ui: pt },
	ru: { label: 'Русский', tag: 'ru', og: 'ru_RU', mark: 'RU', ui: ru },
	it: { label: 'Italiano', tag: 'it', og: 'it_IT', mark: 'IT', ui: it },
	vi: { label: 'Tiếng Việt', tag: 'vi', og: 'vi_VN', mark: 'VI', ui: vi },
	id: { label: 'Bahasa Indonesia', tag: 'id', og: 'id_ID', mark: 'ID', ui: id },
	tr: { label: 'Türkçe', tag: 'tr', og: 'tr_TR', mark: 'TR', ui: tr },
} satisfies Record<string, Locale>;

/** A language the package has the words of, by its code in paths and settings. */
export type Lang = keyof typeof locales;
export const allLangs = Object.keys(locales) as Lang[];
export const isLang = (code: string): code is Lang => code in locales;

/** NSGo's places in a language, the default community menu. */
export function nsgoCommunity(ui: UI): Link[] {
	return [
		{ label: 'NSGo', note: ui.community.nsgo, href: 'https://nsgo.dev', icon: 'nsgo' },
		{ label: ui.community.telegram, note: '@nsgo_dev', href: 'https://t.me/nsgo_dev', icon: 'telegram' },
		{ label: 'Awesome NSGo', note: ui.community.awesome, href: 'https://awesomensgo.dev/', icon: 'awesome-nsgo' },
	];
}
