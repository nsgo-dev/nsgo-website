// The docs' pages in the sidebar's order, read from their front matter: each
// page's `order` places it and its `group`, in the page's language, names the
// sidebar group it is in. Pages without a group come before the groups.
// Runs in Node, at build time.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import type { Lang, SidebarItem, Text } from './config';

export interface DocPage {
	/** The page's path below its language, without .md, such as ui/button or authoring/index. */
	file: string;
	/** Its slug on the site: docs, docs/ui/button, docs/authoring. */
	slug: string;
	title: string;
	description?: string;
	group?: string;
	order: number;
}

/** The fields of a page's front matter, whose values are single lines. */
function frontMatter(source: string): Record<string, string> {
	const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
	if (!match) return {};
	return Object.fromEntries(
		match[1]
			.split(/\r?\n/)
			.map((line) => line.match(/^(\w+):\s*(.*)$/))
			.filter((m): m is RegExpMatchArray => m !== null)
			.map(([, key, value]) => [key, value.replace(/^(['"])(.*)\1$/, '$2')]),
	);
}

/** A language's pages, by their path below it. */
function pagesOf(dir: string, lang: string): Map<string, DocPage> {
	const langDir = path.join(dir, lang);
	const pages = new Map<string, DocPage>();
	if (!existsSync(langDir)) return pages;
	for (const name of readdirSync(langDir, { recursive: true, encoding: 'utf8' })) {
		if (!name.endsWith('.md')) continue;
		const file = name.split(path.sep).join('/').replace(/\.md$/, '');
		if (path.posix.basename(file).startsWith('_')) continue;
		const data = frontMatter(readFileSync(path.join(langDir, name), 'utf8'));
		const page = file.replace(/(^|\/)index$/, '');
		pages.set(file, {
			file,
			slug: page ? `docs/${page}` : 'docs',
			title: data.title ?? file,
			description: data.description,
			group: data.group,
			order: Number(data.order ?? 1000),
		});
	}
	return pages;
}

/** The first language's pages in the sidebar's order. */
export function orderedPages(dir: string, lang: Lang): DocPage[] {
	return [...pagesOf(dir, lang).values()].sort((a, b) => a.order - b.order || a.file.localeCompare(b.file));
}

export interface DocGroup {
	/** In the first language, and the others the pages or the settings name it in. */
	label: Partial<Record<Lang, string>>;
	pages: DocPage[];
}

/**
 * The pages without a group, then each group in the order of its first page.
 * A group's name in another language is the one most of its pages there
 * give, else the one names gives.
 */
export function docGroups(dir: string, langs: Lang[], names: Record<string, Text> = {}): { pages: DocPage[]; groups: DocGroup[] } {
	const [first, ...others] = langs;
	const translated = new Map(others.map((lang) => [lang, pagesOf(dir, lang)]));
	const pages: DocPage[] = [];
	const groups: DocGroup[] = [];
	const counts = new Map<string, Map<Lang, Map<string, number>>>();
	for (const page of orderedPages(dir, first)) {
		if (!page.group) {
			pages.push(page);
			continue;
		}
		let group = groups.find((g) => g.label[first] === page.group);
		if (!group) {
			const given = names[page.group];
			group = { label: { ...(typeof given === 'object' ? given : {}), [first]: page.group }, pages: [] };
			groups.push(group);
		}
		group.pages.push(page);
		for (const lang of others) {
			const name = translated.get(lang)?.get(page.file)?.group;
			if (!name || name === page.group) continue;
			let byLang = counts.get(page.group);
			if (!byLang) counts.set(page.group, (byLang = new Map()));
			let n = byLang.get(lang);
			if (!n) byLang.set(lang, (n = new Map()));
			n.set(name, (n.get(name) ?? 0) + 1);
		}
	}
	for (const group of groups) {
		for (const [lang, n] of counts.get(group.label[first]!) ?? []) {
			const top = [...n.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
			if (top) group.label[lang] = top;
		}
	}
	return { pages, groups };
}

/** The sidebar the front matter gives. */
export function frontMatterSidebar(dir: string, langs: Lang[], names?: Record<string, Text>): SidebarItem[] {
	const { pages, groups } = docGroups(dir, langs, names);
	return [...pages.map((page) => page.slug), ...groups.map((group) => ({ label: group.label, items: group.pages.map((page) => page.slug) }))];
}

export interface DocSchemaFile {
	/** File name under schemas/, e.g. 'game.v2.json' or 'accounts-openapi.v1.yaml'. */
	name: string;
	fullPath: string;
	contentType: string;
}

const SCHEMA_MIME: Record<string, string> = {
	'.json': 'application/json; charset=utf-8',
	'.yaml': 'application/yaml; charset=utf-8',
};

/** Schema files (*.json, *.yaml) in <docsDir>/schemas/, ignoring non-schema files like go.mod. */
export function docSchemas(docsDir: string | undefined): DocSchemaFile[] {
	if (!docsDir) return [];
	const schemasDir = path.join(docsDir, 'schemas');
	if (!existsSync(schemasDir)) return [];
	return readdirSync(schemasDir, { withFileTypes: true })
		.filter((entry) => entry.isFile() && Object.hasOwn(SCHEMA_MIME, path.extname(entry.name).toLowerCase()))
		.map((entry) => ({
			name: entry.name,
			fullPath: path.join(schemasDir, entry.name),
			contentType: SCHEMA_MIME[path.extname(entry.name).toLowerCase()],
		}))
		.sort((a, b) => a.name.localeCompare(b.name));
}
