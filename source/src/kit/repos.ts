// The products' docs live in their own repositories: before the site builds,
// each repository is cloned shallow and sparse into .cache/repos/, holding
// only its docs folder and what else the site reads from it, at its latest
// release, or its branch's latest commit while it has none. A build fetches
// them again; the dev server reuses a clone it has.
// NSGO_WEBSITE_REPOS names a folder of local checkouts, as
// <folder>/<owner>/<name>, read in place instead.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { pickLatestVersion } from '../lib/version';
import type { ProductOptions, SiteOptions } from './config';
import { token } from './github';
import { repoOf } from './resolve';

export interface DocsSource {
	owner: string;
	name: string;
	branch: string;
	/** The docs folder in the repository, as docs/public. */
	dir: string;
}

/** Where a product's docs come from, or undefined for a product without docs. */
export function docsSourceOf(product: ProductOptions): DocsSource | undefined {
	if (product.docs === false) return undefined;
	const docs = product.docs ?? {};
	const { owner, name } = repoOf(docs.repo ?? product.repo);
	return {
		owner,
		name,
		branch: docs.branch ?? product.branch ?? 'main',
		dir: (docs.dir ?? 'docs/public').replace(/^\/+|\/+$/g, ''),
	};
}

function localCheckout(source: DocsSource): string | undefined {
	const repos = process.env.NSGO_WEBSITE_REPOS;
	if (!repos) return undefined;
	const dir = path.resolve(repos, source.owner, source.name);
	return existsSync(dir) ? dir : undefined;
}

function cloneDir(rootDir: string, source: DocsSource): string {
	return path.join(rootDir, '.cache', 'repos', source.owner, source.name);
}

/** A product's docs repository on disk: the local checkout, or the clone. */
export function repoDirOf(product: ProductOptions, rootDir: string): string | undefined {
	const source = docsSourceOf(product);
	return source && (localCheckout(source) ?? cloneDir(rootDir, source));
}

/** The folder of a product's docs on disk, holding a folder per language. */
export function docsDirOf(product: ProductOptions, rootDir: string): string | undefined {
	const source = docsSourceOf(product);
	const dir = repoDirOf(product, rootDir);
	return source && dir && path.join(dir, source.dir);
}

/** Among fetchDocs's folders, holds the whole repository, as building its code needs. */
export const WHOLE_REPO = '.';

function git(args: string[], cwd?: string): string {
	const auth = token();
	// The token goes to this command alone, never into the clone's config.
	const header = auth ? ['-c', `http.https://github.com/.extraHeader=Authorization: Basic ${Buffer.from(`x-access-token:${auth}`).toString('base64')}`] : [];
	return execFileSync('git', [...header, ...args], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

/**
 * The tag of a repository's latest release, from what `git ls-remote
 * --tags` or `git show-ref` prints: the highest vX.Y.Z. Prereleases and
 * tags of anything else the repository publishes do not count.
 */
export function releaseTag(refs: string): string | undefined {
	const tags = [...refs.matchAll(/\srefs\/tags\/(v\S+)$/gm)].map((match) => match[1]);
	return pickLatestVersion(tags) ?? undefined;
}

/** The tag or branch a product's docs are at, for links to its files: the clone's release, else its branch. */
export function docsRefOf(source: DocsSource, rootDir: string): string {
	if (localCheckout(source)) return source.branch;
	try {
		return releaseTag(git(['show-ref', '--tags'], cloneDir(rootDir, source))) ?? source.branch;
	} catch {
		// show-ref fails when there are no tags.
		return source.branch;
	}
}

/** The latest stable release tag (vX.Y.Z) of a product's repository on disk, or undefined when it has none. */
export function releaseOf(product: ProductOptions, rootDir: string): string | undefined {
	const dir = repoDirOf(product, rootDir);
	if (!dir) return undefined;
	try {
		return releaseTag(git(['show-ref', '--tags'], dir));
	} catch {
		// show-ref fails when the clone is missing or has no tags.
		return undefined;
	}
}

/**
 * Clones or updates every product's docs repository. refresh fetches a
 * clone that is there already; without it only missing clones and folders
 * are made. folders names what else to hold of a repository, by product id,
 * where WHOLE_REPO is all of it.
 */
export function fetchDocs(
	site: SiteOptions,
	rootDir: string,
	{ refresh, folders = {} }: { refresh: boolean; folders?: Record<string, string[]> },
): void {
	// Vite loads its config more than once a build, each time anew; fetch once a process.
	if (process.env.NSGO_WEBSITE_DOCS_FETCHED) return;
	process.env.NSGO_WEBSITE_DOCS_FETCHED = '1';
	// One clone a repository, holding every docs folder products read from it.
	const byRepo = new Map<string, { source: DocsSource; dirs: Set<string> }>();
	for (const product of site.products) {
		const source = docsSourceOf(product);
		if (!source || localCheckout(source)) continue;
		const key = `${source.owner}/${source.name}@${source.branch}`;
		const entry = byRepo.get(key) ?? { source, dirs: new Set() };
		for (const dir of [source.dir, ...(folders[product.id] ?? [])]) entry.dirs.add(dir);
		byRepo.set(key, entry);
	}
	for (const { source, dirs } of byRepo.values()) {
		const dir = cloneDir(rootDir, source);
		const label = `${source.owner}/${source.name}`;
		const url = `https://github.com/${label}.git`;
		const latest = () => releaseTag(git(['ls-remote', '--tags', url])) ?? source.branch;
		try {
			if (!existsSync(path.join(dir, '.git'))) {
				mkdirSync(path.dirname(dir), { recursive: true });
				git(['clone', '--quiet', '--depth', '1', '--filter=blob:none', '--sparse', '--branch', latest(), url, dir]);
			} else if (refresh) {
				const ref = latest();
				// The tag is kept, as docsRefOf reads it.
				git(['fetch', '--quiet', '--depth', '1', '--force', 'origin', ref === source.branch ? ref : `refs/tags/${ref}:refs/tags/${ref}`], dir);
				git(['reset', '--quiet', '--hard', 'FETCH_HEAD'], dir);
			} else if (!dirs.has(WHOLE_REPO) && [...dirs].every((d) => existsSync(path.join(dir, d)))) {
				continue;
			}
			git(dirs.has(WHOLE_REPO) ? ['sparse-checkout', 'disable'] : ['sparse-checkout', 'set', ...dirs], dir);
			console.log(`[docs] ${label}@${docsRefOf(source, rootDir)}: ${[...dirs].join(', ')}`);
		} catch (error) {
			const message = error instanceof Error && 'stderr' in error ? String((error as { stderr: unknown }).stderr).trim() : String(error);
			throw new Error(`nsgo-website: could not fetch the docs of ${label}: ${message}`);
		}
	}
}
