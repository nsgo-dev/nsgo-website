// Reads community Markdown posts from docs/community/ on disk, grouped and
// resolved per language via community-core.ts.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from '../kit/markdown';
import { SITE_LANGS, type SiteLang } from '../locales';
import {
	COMMUNITY_CATEGORIES,
	resolveCommunityPosts,
	type CommunityCategory,
	type CommunityEntryLike,
	type CommunityMediaValue,
	type ResolvedCommunityPost,
} from './community-core';

export type CommunityEntry = CommunityEntryLike;
export type CommunityPost = ResolvedCommunityPost<CommunityEntry>;

const CATEGORY_SET = new Set<string>(COMMUNITY_CATEGORIES);
const SITE_LANG_SET = new Set<string>(SITE_LANGS);
const repoRoot = fileURLToPath(new URL('../../../', import.meta.url));

function parseMediaField(raw: unknown): CommunityMediaValue | undefined {
	if (typeof raw === 'string') {
		const trimmed = raw.trim();
		return trimmed || undefined;
	}
	if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
		const map: Partial<Record<SiteLang, string>> = {};
		let count = 0;
		for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
			if (SITE_LANG_SET.has(k) && typeof v === 'string' && v.trim()) {
				map[k as SiteLang] = v.trim();
				count += 1;
			}
		}
		return count > 0 ? map : undefined;
	}
	return undefined;
}

/** Read all Markdown entries from docs/community/<lang>/ on disk. */
export function loadCommunityEntries(rootDir = repoRoot): CommunityEntry[] {
	const baseDir = path.join(rootDir, 'docs', 'community');
	const entries: CommunityEntry[] = [];
	if (!existsSync(baseDir)) return entries;

	for (const lang of SITE_LANGS) {
		const langDir = path.join(baseDir, lang);
		if (!existsSync(langDir)) continue;
		for (const file of readdirSync(langDir, { recursive: true, encoding: 'utf8' })) {
			if (!/\.mdx?$/.test(file)) continue;
			const rel = file.split(path.sep).join('/');
			if (path.basename(rel).startsWith('_')) continue;
			const fullPath = path.join(langDir, file);
			const source = readFileSync(fullPath, 'utf8');
			const { data, body } = parseFrontmatter(source);
			const slug = rel.replace(/\.mdx?$/, '').replace(/\/index$/, '');
			const categoryRaw = String(data.category ?? 'article');
			const category: CommunityCategory = CATEGORY_SET.has(categoryRaw) ? (categoryRaw as CommunityCategory) : 'article';
			const date = data.date instanceof Date ? data.date : new Date(String(data.date ?? '1970-01-01'));
			const tags = Array.isArray(data.tags) ? data.tags.map(String) : [];
			entries.push({
				id: `${lang}/${slug}`,
				body,
				filePath: fullPath,
				data: {
					title: String(data.title ?? slug),
					description: String(data.description ?? ''),
					date,
					category,
					author: String(data.author ?? 'NSGo Team'),
					authorUrl: typeof data.authorUrl === 'string' ? data.authorUrl : undefined,
					tags,
					version: typeof data.version === 'string' ? data.version : undefined,
					cover: parseMediaField(data.cover),
					video: parseMediaField(data.video),
					draft: Boolean(data.draft),
				},
			});
		}
	}

	return entries;
}

/** All published community posts for `lang`, with English fallback when untranslated. */
export async function getCommunityPosts(lang: SiteLang, rootDir = repoRoot): Promise<CommunityPost[]> {
	return resolveCommunityPosts(loadCommunityEntries(rootDir), lang);
}
