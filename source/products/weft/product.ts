// Weft's product of the site, at /weft/: a terminal whose sessions run in a
// server of their own, and the Go packages it is built from, with the docs of
// nsgo-dev/nsgo-terminal's docs/public/. Every fact comes from that
// repository's README, docs and code, and the commands shown are those of v0.1.2;
// what only its main branch has says so. Keep both languages saying the same
// thing.
import { defineProduct } from '../../src/kit/config';

const repo = 'https://github.com/nsgo-dev/nsgo-terminal';

export default defineProduct({
	id: 'weft',
	name: 'Weft',
	group: 'apps',
	tags: ['apps', 'libraries'],
	tagline: {
		en: 'Terminal sessions that outlive every window, on every device',
		zh: '终端会话不随窗口关闭，每台设备都能接上',
	},
	title: {
		en: 'Weft: terminal sessions that outlive every window',
		zh: 'Weft：不随窗口关闭的终端会话',
	},
	description: {
		en: 'Weft runs your terminals in a server of their own, so desktop, phone, web and command line share the same live sessions. With coding-agent status, a prompt queue and Lua configuration, and Go packages for building your own terminal.',
		zh: 'Weft 把终端放在独立的服务端里运行，桌面、手机、网页和命令行共用同一批会话。它显示编程智能体的状态，支持提示词队列和 Lua 配置，也提供 Go 包，供你做自己的终端应用。',
	},
	logo: './products/weft/assets/logo.png',
	theme: {
		// The icon's mint and teal. The kit writes white on a filled button, so
		// the dark one here is deep enough for that; the home page's own is the
		// mint, with slate words on it (styles.css).
		palette: {
			dark: '#5cf2b4',
			light: '#0b7a6e',
			gradientDark: 'linear-gradient(100deg, #a9ffdb 0%, #5cf2b4 42%, #12b8a6 100%)',
			gradientLight: 'linear-gradient(100deg, #0a8f74 0%, #0b7a6e 46%, #171f26 100%)',
			ctaDark: '#0b7a6e',
			ctaLight: '#171f26',
		},
		hero: 'center',
		backdrop: 'beam',
		surface: 'hairline',
	},
	public: './products/weft/public',
	favicon: 'icon.png',
	appleTouchIcon: 'apple-touch-icon.png',
	repo,
	docs: {
		sidebar: [
			{ label: { en: 'Start', zh: '开始' }, items: ['docs', 'docs/quick-start', 'docs/mobile'] },
			{ label: { en: 'Use', zh: '使用' }, items: ['docs/agents', 'docs/config', 'docs/cli'] },
			{ label: { en: 'Build', zh: '开发' }, items: ['docs/embed', 'docs/architecture'] },
		],
	},
	footer: { copyright: '© 2026 ONEO' },
	home: {
		headline: {
			en: ['Close the window.', 'Keep the session.'],
			zh: ['窗口可以关，', '会话一直在。'],
		},
		lead: {
			en: 'Weft runs your terminals in a server of their own. Desktop, phone, web and command line all look at the same live session, and closing one of them stops nothing.',
			zh: 'Weft 把终端放在独立的服务端里运行。桌面、手机、网页和命令行看到的是同一个正在运行的会话，关掉哪一个都不会中断。',
		},
		actions: [
			{ label: { en: 'Download Weft', zh: '下载 Weft' }, href: '#get' },
			{ label: { en: 'Documentation', zh: '文档' }, href: 'docs/', variant: 'secondary' },
		],
		visual: './products/weft/components/Stage.tsx',
		// Every section has its own layout, and its words in both languages with it.
		sections: ['Agents', 'Beside', 'Remote', 'Extend', 'Download'].map((name) => ({
			type: 'component',
			component: `./products/weft/components/${name}.tsx`,
		})),
	},
});
