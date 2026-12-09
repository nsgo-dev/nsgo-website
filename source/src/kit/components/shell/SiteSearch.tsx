// Command-palette search built on @ui-sdk/solid/dialog and Pagefind.
// Opens from the header button, Cmd/Ctrl+K, or '/'; supports arrow keys and
// Enter to jump directly to results via TanStack Router.
import type { JSX } from '@solidjs/web';
import { createSignal, For, onSettled, Show } from 'solid-js';
import { useRouter } from '@tanstack/solid-router';
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTrigger } from '@ui-sdk/solid/dialog';
import { docsUI } from '../../docs-ui';
import { KitIcon } from '../../icons';
import type { Lang } from '../../locales';
import { base, useSite } from '../../site';

interface SearchResultRow {
	url: string;
	title: string;
	excerpt: string;
	isNested?: boolean;
}

interface PagefindModule {
	init?: () => Promise<void>;
	search: (query: string, options?: { filters?: Record<string, string> }) => Promise<{
		results: {
			data: () => Promise<{
				url: string;
				meta?: { title?: string };
				excerpt?: string;
				sub_results?: { url: string; title: string; excerpt: string }[];
			}>;
		}[];
	}>;
}

let pagefindPromise: Promise<PagefindModule | null> | undefined;

async function loadPagefind(): Promise<PagefindModule | null> {
	if (import.meta.env?.DEV) return null;
	if (!pagefindPromise) {
		pagefindPromise = (async () => {
			try {
				const pfPath = `${base}/pagefind/pagefind.js`;
				const mod = (await import(/* @vite-ignore */ pfPath)) as PagefindModule;
				await mod.init?.();
				return mod;
			} catch {
				return null;
			}
		})();
	}
	return pagefindPromise;
}

export function SiteSearch(props: { lang: Lang }): JSX.Element {
	const router = useRouter();
	const s = useSite(() => props.lang);
	const [open, setOpen] = createSignal(false);
	const [query, setQuery] = createSignal('');
	const [results, setResults] = createSignal<SearchResultRow[]>([]);
	const [picked, setPicked] = createSignal(0);
	const [devMode, setDevMode] = createSignal(false);
	const [isMac, setIsMac] = createSignal(true);
	let inputRef: HTMLInputElement | undefined;
	let searchSeq = 0;

	const ui = () => docsUI[props.lang];

	const runSearch = async (raw: string) => {
		const q = raw.trim();
		const seq = ++searchSeq;
		if (!q) {
			setResults([]);
			setPicked(0);
			return;
		}
		const pf = await loadPagefind();
		if (seq !== searchSeq) return;
		if (!pf) {
			setDevMode(true);
			setResults([]);
			return;
		}
		setDevMode(false);
		const res = await pf.search(q, { filters: { product: s().id } });
		if (seq !== searchSeq) return;
		const loaded = await Promise.all(res.results.slice(0, 8).map((r) => r.data()));
		if (seq !== searchSeq) return;
		const rows: SearchResultRow[] = [];
		for (const item of loaded) {
			rows.push({
				url: item.url,
				title: item.meta?.title || item.url,
				excerpt: item.excerpt || '',
			});
			if (item.sub_results) {
				for (const sub of item.sub_results.slice(0, 3)) {
					if (sub.url === item.url) continue;
					rows.push({
						url: sub.url,
						title: sub.title,
						excerpt: sub.excerpt,
						isNested: true,
					});
				}
			}
		}
		setResults(rows);
		setPicked(0);
	};

	const navigateTo = (url: string) => {
		setOpen(false);
		void router.navigate({ href: url });
	};

	const onInput = (value: string) => {
		setQuery(value);
		void runSearch(value);
	};

	const onKeyDown: JSX.EventHandler<HTMLInputElement, KeyboardEvent> = (e) => {
		if (e.isComposing) return;
		const list = results();
		if (e.key === 'ArrowDown') {
			if (!list.length) return;
			e.preventDefault();
			setPicked((i) => Math.min(i + 1, list.length - 1));
		} else if (e.key === 'ArrowUp') {
			if (!list.length) return;
			e.preventDefault();
			setPicked((i) => Math.max(i - 1, 0));
		} else if (e.key === 'Enter') {
			const row = list[picked()];
			if (!row) return;
			e.preventDefault();
			navigateTo(row.url);
		}
	};

	onSettled(() => {
		setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent));
		const onGlobalKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				setOpen((prev) => !prev);
			} else if (
				e.key === '/' &&
				!e.metaKey &&
				!e.ctrlKey &&
				!e.altKey &&
				!(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || (e.target as HTMLElement)?.isContentEditable)
			) {
				e.preventDefault();
				setOpen(true);
			}
		};
		window.addEventListener('keydown', onGlobalKey);
		return () => window.removeEventListener('keydown', onGlobalKey);
	});

	return (
		<Dialog
			open={open()}
			onOpenChange={(next) => {
				setOpen(next);
				if (next) {
					void loadPagefind();
					requestAnimationFrame(() => inputRef?.focus());
				}
			}}
		>
			<DialogTrigger data-open-modal="" aria-label={ui().search}>
				<KitIcon name="magnifier" size="0.95rem" />
				<span class="search-label">{ui().search}</span>
				<kbd>
					<span>{isMac() ? '⌘' : 'Ctrl'}</span>
					<span>K</span>
				</kbd>
			</DialogTrigger>
			<DialogBackdrop class="search-backdrop" />
			<DialogContent class="search-dialog" aria-label={ui().search} initialFocus={() => inputRef}>
				<div class="search-header">
					<div class="search-input-wrap">
						<KitIcon name="magnifier" size="1rem" class="search-input-icon" />
						<input
							ref={(el) => (inputRef = el)}
							type="search"
							class="search-input"
							value={query()}
							placeholder={ui().searchPlaceholder}
							aria-label={ui().search}
							autocomplete="off"
							onInput={(e) => onInput(e.currentTarget.value)}
							onKeyDown={onKeyDown}
						/>
						<Show when={query().length > 0}>
							<button
								type="button"
								class="search-clear"
								aria-label={ui().cancel}
								onClick={() => {
									onInput('');
									inputRef?.focus();
								}}
							>
								<KitIcon name="close" size="0.875rem" />
							</button>
						</Show>
					</div>
					<DialogClose class="search-cancel">{ui().cancel}</DialogClose>
				</div>

				<Show when={query().trim().length > 0}>
					<div class="search-results">
						<Show
							when={!devMode()}
							fallback={<p class="search-status">{ui().devSearch}</p>}
						>
							<Show
								when={results().length > 0}
								fallback={<p class="search-status">{ui().noResults}</p>}
							>
								<ul class="search-list" role="listbox">
									<For each={results()}>
										{(row, idx) => (
											<li>
												<a
													href={row.url}
													class="search-item"
													data-picked={picked() === idx() ? '' : undefined}
													onMouseMove={() => setPicked(idx())}
													onClick={(e) => {
														e.preventDefault();
														navigateTo(row.url);
													}}
												>
													<Show when={!row.isNested}>
														<KitIcon name="document" size="0.95rem" class="search-item-icon" />
													</Show>
													<span class="search-item-title">{row.title}</span>
													<Show when={row.excerpt}>
														<span class="search-item-excerpt" innerHTML={row.excerpt} />
													</Show>
												</a>
											</li>
										)}
									</For>
								</ul>
							</Show>
						</Show>
					</div>
				</Show>
			</DialogContent>
		</Dialog>
	);
}

export default SiteSearch;
