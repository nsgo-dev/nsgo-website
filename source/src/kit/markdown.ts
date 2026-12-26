// Build-time Markdown compiler: parses YAML frontmatter, rewrites relative .md
// links, injects docs live-preview boxes, renders Starlight-style asides and
// heading anchor links, and highlights code with Shiki (github-dark-default + github-light-default).
import { pathToFileURL } from 'node:url';
import GithubSlugger from 'github-slugger';
import { createHighlighter, type Highlighter } from 'shiki';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkDirective from 'remark-directive';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import YAML from 'yaml';
import { docLinks } from '../lib/doc-links.mjs';
import { parseLive, programId } from '../lib/live.mjs';
import { docsUI } from './docs-ui';
import { kitIconPaths } from './icon-paths';
import { isLang, type Lang } from './locales';

export interface Heading {
	depth: number;
	slug: string;
	text: string;
}

export interface RenderedMarkdown {
	html: string;
	headings: Heading[];
}

const LIVE_STATUS: Record<string, { loading: string; failed: string }> = {
	en: { loading: 'Loading the preview…', failed: 'The preview could not start.' },
	zh: { loading: '正在加载预览…', failed: '预览无法启动。' },
	'zh-tw': { loading: '正在載入預覽…', failed: '預覽無法啟動。' },
	ja: { loading: 'プレビューを読み込み中…', failed: 'プレビューを起動できませんでした。' },
	ko: { loading: '미리보기를 불러오는 중…', failed: '미리보기를 시작할 수 없습니다.' },
	es: { loading: 'Cargando la vista previa…', failed: 'No se pudo iniciar la vista previa.' },
	fr: { loading: 'Chargement de l’aperçu…', failed: 'Impossible de démarrer l’aperçu.' },
	de: { loading: 'Vorschau wird geladen…', failed: 'Die Vorschau konnte nicht gestartet werden.' },
	pt: { loading: 'Carregando a prévia…', failed: 'Não foi possível iniciar a prévia.' },
	ru: { loading: 'Загрузка предпросмотра…', failed: 'Не удалось запустить предпросмотр.' },
	it: { loading: 'Caricamento dell’anteprima…', failed: 'Impossibile avviare l’anteprima.' },
	vi: { loading: 'Đang tải bản xem trước…', failed: 'Không thể khởi chạy bản xem trước.' },
	id: { loading: 'Memuat pratinjau…', failed: 'Pratinjau tidak dapat dimulai.' },
	tr: { loading: 'Önizleme yükleniyor…', failed: 'Önizleme başlatılamadı.' },
};

const ASIDE_ICONS = {
	note: kitIconPaths.information,
	tip: kitIconPaths.rocket,
	caution: kitIconPaths.warning,
	danger: kitIconPaths.error,
} as const;

let highlighterPromise: Promise<Highlighter> | undefined;

async function getHighlighter(): Promise<Highlighter> {
	if (!highlighterPromise) {
		highlighterPromise = createHighlighter({
			themes: ['github-dark-default', 'github-light-default'],
			langs: ['go', 'sh', 'bash', 'shell', 'ts', 'tsx', 'js', 'jsx', 'json', 'yaml', 'html', 'css', 'markdown', 'md', 'rust', 'swift', 'kotlin', 'c', 'cpp', 'xml', 'toml', 'text'],
		});
	}
	return highlighterPromise;
}

function escapeHtml(s: string): string {
	return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function parseFrontmatter(source: string): { data: Record<string, unknown>; body: string } {
	const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
	if (!match) return { data: {}, body: source };
	const body = source.slice(match[0].length);
	try {
		const parsed = YAML.parse(match[1]);
		const data = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
		return { data, body };
	} catch {
		// Fall back to single-line key: value pairs when an unquoted scalar contains ": ".
		const data: Record<string, unknown> = {};
		for (const line of match[1].split(/\r?\n/)) {
			const m = line.match(/^(\w+):\s*(.*)$/);
			if (m) data[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
		}
		return { data, body };
	}
}

function parseCodeTitle(meta?: string | null): string | undefined {
	if (!meta) return undefined;
	const quoted = meta.match(/title=(?:"([^"]+)"|'([^']+)')/);
	if (quoted) return quoted[1] ?? quoted[2];
	const bare = meta.match(/title=(\S+)/);
	return bare?.[1];
}

/** A code block's Shiki HTML alone, with the colors of both themes. */
export async function highlightPre(code: string, lang: string): Promise<string> {
	const hl = await getHighlighter();
	const normalized = (lang || 'text').toLowerCase();
	const loaded = hl.getLoadedLanguages();
	let effectiveLang = normalized;
	if (!loaded.includes(effectiveLang)) {
		try {
			await hl.loadLanguage(effectiveLang as never);
		} catch {
			effectiveLang = 'text';
		}
	}
	return hl.codeToHtml(code, {
		lang: effectiveLang,
		themes: { dark: 'github-dark-default', light: 'github-light-default' },
		defaultColor: false,
	});
}

/** Render a code block with Shiki dual themes inside the site's expressive-code frame. */
export async function highlightCode(code: string, lang: string, options?: { title?: string; copyLabel?: string; copiedLabel?: string }): Promise<string> {
	const shikiHtml = await highlightPre(code, lang);
	const title = options?.title;
	const copyLabel = escapeHtml(options?.copyLabel ?? 'Copy to clipboard');
	const copiedLabel = escapeHtml(options?.copiedLabel ?? 'Copied!');
	const titleHtml = title ? `<figcaption class="header"><span class="title">${escapeHtml(title)}</span></figcaption>` : '';
	const frameClass = title ? 'frame has-title' : 'frame';
	return `<div class="expressive-code not-content"><figure class="${frameClass}">${titleHtml}${shikiHtml}<div class="copy"><button type="button" title="${copyLabel}" aria-label="${copyLabel}" data-copy-code="${escapeHtml(code)}" data-copied-label="${copiedLabel}"></button></div></figure></div>`;
}

function extractText(node: any): string {
	if (!node) return '';
	if (typeof node.value === 'string') return node.value;
	if (Array.isArray(node.children)) return node.children.map(extractText).join('');
	return '';
}

function walkTree(node: any, fn: (n: any, parent: any, index: number) => void, parent: any = null, index = 0) {
	fn(node, parent, index);
	if (Array.isArray(node?.children)) {
		for (let i = 0; i < node.children.length; i++) {
			walkTree(node.children[i], fn, node, i);
		}
	}
}

export async function renderMarkdown(
	body: string,
	options: { filePath?: string; lang: Lang; base?: string; docsRoot?: string; prefix?: string; repo?: string },
): Promise<RenderedMarkdown> {
	const base = options.base ?? '/';
	const ui = docsUI[isLang(options.lang) ? options.lang : 'en'];
	const headings: Heading[] = [];
	const slugger = new GithubSlugger();
	const codeReplacements = new Map<string, string>();
	let codeCounter = 0;

	const linkRewriter = options.filePath ? docLinks({ base, root: options.docsRoot, prefix: options.prefix, repo: options.repo })({ fileURL: pathToFileURL(options.filePath) }) : null;
	const liveWords = LIVE_STATUS[options.lang] ?? LIVE_STATUS.en;

	const tree = unified().use(remarkParse).use(remarkGfm).use(remarkDirective).parse(body);

	// Collect async code highlights while transforming links, live previews, and asides.
	const codeTasks: Promise<void>[] = [];

	function transformMdast(node: any) {
		if (!node || !Array.isArray(node.children)) return;
		const nextChildren: any[] = [];
		for (const child of node.children) {
			if (child.type === 'link' && linkRewriter) {
				linkRewriter.link(child, {
					setProperty(target: any, key: string, value: string) {
						target[key] = value;
					},
				});
			}

			if (child.type === 'image' && linkRewriter?.image) {
				linkRewriter.image(child, {
					setProperty(target: any, key: string, value: string) {
						target[key] = value;
					},
				});
			}

			if (child.type === 'containerDirective' && ['note', 'tip', 'caution', 'danger'].includes(child.name)) {
				const kind = child.name as keyof typeof ASIDE_ICONS;
				let customTitle: string | undefined;
				if (child.children?.[0]?.data?.directiveLabel) {
					customTitle = extractText(child.children.shift());
				}
				const title = customTitle || ui.asides[kind];
				transformMdast(child);
				const data = (child.data ??= {});
				data.hName = 'aside';
				data.hProperties = { className: ['starlight-aside', `starlight-aside--${kind}`], 'aria-label': title };
				const titleNode = {
					type: 'html',
					value: `<p class="starlight-aside__title" aria-hidden="true"><svg aria-hidden="true" class="starlight-aside__icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">${ASIDE_ICONS[kind]}</svg>${escapeHtml(title)}</p>`,
				};
				const contentWrap = {
					type: 'paragraph',
					data: { hName: 'div', hProperties: { className: ['starlight-aside__content'] } },
					children: child.children,
				};
				child.children = [titleNode, contentWrap];
				nextChildren.push(child);
				continue;
			}

			if (child.type === 'code') {
				if (child.lang === 'go') {
					const live = parseLive(child.meta);
					if (live) {
						const param = live.kind === 'preview' ? `data-demo="${escapeHtml(live.demo!)}"` : `data-program="${programId(child.value)}"`;
						nextChildren.push({
							type: 'html',
							value: `<div class="live live--${live.kind} not-content" data-live="${base}live/" ${param} data-loading="${escapeHtml(liveWords.loading)}" data-failed="${escapeHtml(liveWords.failed)}" style="--live-height: ${live.height}px"></div><script type="module" src="${base}live/boxes.js"></script>`,
						});
					}
				}
				const token = `<!--NSGO_CODE_${codeCounter++}-->`;
				const title = parseCodeTitle(child.meta);
				codeTasks.push(
					highlightCode(child.value, child.lang ?? 'text', { title, copyLabel: ui.copy, copiedLabel: ui.copied }).then((rendered) => {
						codeReplacements.set(token, rendered);
					}),
				);
				nextChildren.push({ type: 'html', value: token });
				continue;
			}

			if (child.type === 'heading') {
				const text = extractText(child).trim();
				const slug = slugger.slug(text);
				child.data = { ...(child.data ?? {}), hProperties: { id: slug } };
				if (child.depth >= 2 && child.depth <= 3) {
					headings.push({ depth: child.depth, slug, text });
				}
			}

			transformMdast(child);
			nextChildren.push(child);
		}
		node.children = nextChildren;
	}

	transformMdast(tree);
	await Promise.all(codeTasks);

	// Convert mdast -> hast -> HTML, wrapping h2-h6 in Starlight heading wrappers.
	const hast = await unified()
		.use(remarkRehype, { allowDangerousHtml: true })
		.run(tree);

	// Wrap headings h2..h6 with .sl-heading-wrapper and .sl-anchor-link.
	walkTree(hast, (node: any, parent: any, index: number) => {
		if (
			parent &&
			Array.isArray(parent.children) &&
			node.type === 'element' &&
			/^h[2-6]$/.test(node.tagName) &&
			node.properties?.id
		) {
			const id = String(node.properties.id);
			const headingText = extractText(node).trim();
			parent.children[index] = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['sl-heading-wrapper', `level-${node.tagName}`] },
				children: [
					node,
					{
						type: 'element',
						tagName: 'a',
						properties: { className: ['sl-anchor-link'], href: `#${id}` },
						children: [
							{
								type: 'raw',
								value: `<span aria-hidden="true" class="sl-anchor-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">${kitIconPaths.link}</svg></span><span class="sr-only">Section titled ${escapeHtml(headingText)}</span>`,
							},
						],
					},
				],
			};
		}
	});

	const rawHast = await unified().use(rehypeRaw).run(hast);
	let html = String(unified().use(rehypeStringify).stringify(rawHast as any));
	for (const [token, rendered] of codeReplacements) {
		html = html.replace(token, rendered);
	}
	return { html, headings };
}
