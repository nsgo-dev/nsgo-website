import type { JSX } from '@solidjs/web';
import { createRootRoute, HeadContent, Outlet, Scripts, useRouterState } from '@tanstack/solid-router';
import { createMemo, Loading } from 'solid-js';
import { NotFoundPage } from '../kit/components/NotFoundPage';
import { ShellProvider } from '../kit/components/shell/ThemeLangContext';
import { locales } from '../kit/locales';
import { pickLanguage } from '../kit/scripts/language';
import { base, langOfPath, langs, products } from '../kit/site';
import { buildTagScript, umamiScript } from '../lib/analytics';
import { buildPostHogScript } from '../lib/posthog';
import appCss from '../styles/app.css?url';

function buildBootScript(is404: boolean): string {
	const choices = langs.map((code) => ({ code, tag: locales[code].tag }));
	function start(
		siteBase: string,
		notFound: boolean,
		siteLangs: { code: string; tag: string }[],
		pick: typeof pickLanguage,
	) {
		const root = document.documentElement;
		const stored = localStorage.getItem('starlight-theme');
		const themeChoice = stored === 'light' || stored === 'dark' ? stored : 'auto';
		root.dataset.themeChoice = themeChoice;
		root.dataset.theme =
			themeChoice === 'auto'
				? matchMedia('(prefers-color-scheme: light)').matches
					? 'light'
					: 'dark'
				: themeChoice;

		const choice = localStorage.getItem('site-language') || 'auto';
		root.dataset.languageChoice = choice;
		if (notFound || siteLangs.length < 2) return;
		const want = siteLangs.some((l) => l.code === choice)
			? choice
			: pick(navigator.languages || [navigator.language], siteLangs);
		const path = location.pathname.slice(siteBase.length).replace(/^\//, '');
		const segment = path.split('/')[0];
		const have = siteLangs.find((l, i) => i > 0 && l.code === segment)?.code ?? siteLangs[0].code;
		if (want === have) return;
		const rest = have === siteLangs[0].code ? path : path.slice(have.length).replace(/^\//, '');
		const prefix = want === siteLangs[0].code ? '' : `${want}/`;
		location.replace(`${siteBase}/${prefix}${rest}${location.search}${location.hash}`);
	}
	return `(${start.toString()})(${JSON.stringify(base)}, ${is404}, ${JSON.stringify(choices)}, ${pickLanguage.toString()});`;
}

const postHogScript = buildPostHogScript();
const tagScript = buildTagScript(base, langs, products.map((p) => p.id));

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
		],
		links: [{ rel: 'stylesheet', href: appCss }],
	}),
	notFoundComponent: () => <NotFoundPage />,
	shellComponent: RootDocument,
	component: RootLayout,
});

function RootLayout(): JSX.Element {
	return <Outlet />;
}

function RootDocument(props: { children?: JSX.Element }): JSX.Element {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const lang = createMemo(() => langOfPath(pathname()));
	const htmlLang = createMemo(() => locales[lang()].tag);
	const is404 = createMemo(() => pathname() === '/404' || pathname() === '/404.html');
	const bootScript = createMemo(() => buildBootScript(is404()));

	return (
		<html lang={htmlLang()} dir="ltr" data-theme="dark">
			<head>
				<HeadContent />
				<script innerHTML={bootScript()} />
				<script innerHTML={tagScript} />
				<script defer {...umamiScript} />
				<script innerHTML={postHogScript} />
			</head>
			<body>
				<ShellProvider>
					<Loading>{props.children}</Loading>
				</ShellProvider>
				<Scripts />
			</body>
		</html>
	);
}
