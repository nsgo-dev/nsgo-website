// Shared shell state: theme choice (auto / light / dark), language choice
// (auto / lang code), and mobile menu open state, synced with localStorage
// and document.documentElement dataset attributes.
import type { JSX } from '@solidjs/web';
import { createContext, createSignal, onSettled, useContext, type Accessor } from 'solid-js';
import { useRouter } from '@tanstack/solid-router';
import { locales, type Lang } from '../../locales';
import { pickLanguage, shownLanguage } from '../../scripts/language';
import { langs, pathIn, productOfPath, sites } from '../../site';

export type ThemeChoice = 'auto' | 'light' | 'dark';

export interface ShellContextValue {
	themeChoice: Accessor<ThemeChoice>;
	setThemeChoice: (choice: ThemeChoice) => void;
	/** The language selector's value on a page in `lang`. */
	shownLanguage: (lang: Lang) => string;
	chooseLanguage: (choice: string, currentLang: Lang, currentPathname: string, is404: boolean) => void;
	menuOpen: Accessor<boolean>;
	setMenuOpen: (open: boolean) => void;
	scrolled: Accessor<boolean>;
}

const ShellContext = createContext<ShellContextValue>();

export function useShell(): ShellContextValue {
	const ctx = useContext(ShellContext);
	if (!ctx) throw new Error('useShell must be used within ShellProvider');
	return ctx;
}

export function ShellProvider(props: { children?: JSX.Element }): JSX.Element {
	const router = useRouter();
	const [themeChoice, setThemeChoiceSignal] = createSignal<ThemeChoice>('auto');
	const [languageChoice, setLanguageChoiceSignal] = createSignal<string>('auto');
	const [autoLanguage, setAutoLanguage] = createSignal<string>();
	const [menuOpen, setMenuOpen] = createSignal(false);
	const [scrolled, setScrolled] = createSignal(false);

	const applyTheme = (choice: ThemeChoice) => {
		const isLight = typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: light)').matches;
		const resolved = choice === 'auto' ? (isLight ? 'light' : 'dark') : choice;
		document.documentElement.dataset.theme = resolved;
		document.documentElement.dataset.themeChoice = choice;
		setThemeChoiceSignal(choice);
	};

	const setThemeChoice = (choice: ThemeChoice) => {
		try {
			localStorage.setItem('starlight-theme', choice === 'auto' ? '' : choice);
		} catch {
			// Ignore storage errors in private contexts.
		}
		applyTheme(choice);
	};

	const browserLanguage = () =>
		pickLanguage(
			navigator.languages || [navigator.language],
			langs.map((code) => ({ code, tag: locales[code].tag })),
		);

	const chooseLanguage = (choice: string, currentLang: Lang, currentPathname: string, is404: boolean) => {
		try {
			localStorage.setItem('site-language', choice);
		} catch {
			// Ignore storage errors.
		}
		document.documentElement.dataset.languageChoice = choice;
		setLanguageChoiceSignal(choice);

		const want = (choice === 'auto' ? browserLanguage() : choice) as Lang;
		if (want !== currentLang) {
			const dest = is404 ? sites[productOfPath(currentPathname)][want].paths.home : pathIn(currentPathname, want);
			setMenuOpen(false);
			void router.navigate({ href: dest });
		}
	};

	onSettled(() => {
		const storedTheme = localStorage.getItem('starlight-theme');
		const initialTheme: ThemeChoice = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : 'auto';
		applyTheme(initialTheme);

		const storedLang = localStorage.getItem('site-language') || 'auto';
		document.documentElement.dataset.languageChoice = storedLang;
		setLanguageChoiceSignal(storedLang);
		setAutoLanguage(browserLanguage());

		const system = matchMedia('(prefers-color-scheme: light)');
		const onSystemChange = () => {
			const cur = localStorage.getItem('starlight-theme');
			if (cur !== 'light' && cur !== 'dark') applyTheme('auto');
		};
		system.addEventListener('change', onSystemChange);

		// The desktop product bar scrolls away; scrolling back up by more than
		// a nudge brings it in above the header until the next scroll down.
		const root = document.documentElement;
		let lastY = window.scrollY;
		const onScroll = () => {
			const y = window.scrollY;
			setScrolled(y > 0);
			const delta = y - lastY;
			if (y <= 0 || delta > 4) delete root.dataset.productBar;
			else if (delta < -4) root.dataset.productBar = 'shown';
			else return;
			lastY = y;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });

		// Close the menu whenever the header's menu button is hidden by CSS
		// (i.e. desktop nav is visible), independent of the site's breakpoint.
		const onResize = () => {
			if (!menuOpen()) return;
			const btn = document.querySelector<HTMLElement>('.site-header .menu-button');
			if (!btn || getComputedStyle(btn).display === 'none') setMenuOpen(false);
		};
		window.addEventListener('resize', onResize, { passive: true });

		// Close the menu on Escape and return focus to its trigger.
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && menuOpen()) {
				setMenuOpen(false);
				document.querySelector<HTMLElement>('.site-header .menu-button')?.focus();
			}
		};
		document.addEventListener('keydown', onKeyDown);

		// Global click handler for markdown code block copy buttons.
		const copyTimers = new WeakMap<HTMLButtonElement, number>();
		const onDocClick = (e: MouseEvent) => {
			const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('[data-copy-code]');
			if (!btn) return;
			const code = btn.dataset.copyCode ?? '';
			void navigator.clipboard?.writeText(code).then(() => {
				const prevTimer = copyTimers.get(btn);
				if (prevTimer) window.clearTimeout(prevTimer);
				btn.setAttribute('data-copied', '');
				const copyLabel = btn.getAttribute('aria-label') ?? btn.title;
				if (btn.dataset.copiedLabel) btn.title = btn.dataset.copiedLabel;
				const timer = window.setTimeout(() => {
					btn.removeAttribute('data-copied');
					btn.title = copyLabel;
					copyTimers.delete(btn);
				}, 1500);
				copyTimers.set(btn, timer);
			});
		};
		document.addEventListener('click', onDocClick);

		return () => {
			system.removeEventListener('change', onSystemChange);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onResize);
			document.removeEventListener('keydown', onKeyDown);
			document.removeEventListener('click', onDocClick);
		};
	});

	return (
		<ShellContext
			value={{
				themeChoice,
				setThemeChoice,
				shownLanguage: (lang) => shownLanguage(languageChoice(), autoLanguage(), lang),
				chooseLanguage,
				menuOpen,
				setMenuOpen,
				scrolled,
			}}
		>
			{props.children}
		</ShellContext>
	);
}
