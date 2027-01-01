// The products' docs live in their own repositories: before the site builds,
// each repository is cloned shallow and sparse into .cache/repos/, holding
// only its docs folder and what else the site reads from it, at its branch's
// latest commit. A build fetches them again; the dev server reuses a clone it
// has.
// NSGO_WEBSITE_REPOS names a folder of local checkouts, as
// <folder>/<owner>/<name>, read in place instead.
import { execFile, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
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

/** git's arguments with the token, which goes to this command alone, never into the clone's config. */
function withToken(args: string[]): string[] {
	const auth = token();
	return auth ? ['-c', `http.https://github.com/.extraHeader=Authorization: Basic ${Buffer.from(`x-access-token:${auth}`).toString('base64')}`, ...args] : args;
}

function git(args: string[], cwd?: string): string {
	return execFileSync('git', withToken(args), { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

async function gitAsync(args: string[], cwd?: string): Promise<void> {
	await promisify(execFile)('git', withToken(args), { cwd });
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

/** The branch a product's docs are at, for links to its files. */
export function docsRefOf(source: DocsSource): string {
	return source.branch;
}

/** The latest stable release tag (vX.Y.Z) of a product's repository, or undefined when it has none. */
export function releaseOf(product: ProductOptions, rootDir: string): string | undefined {
	const dir = repoDirOf(product, rootDir);
	if (!dir) return undefined;
	try {
		return releaseTag(git(['ls-remote', '--tags', 'origin'], dir));
	} catch {
		try {
			return releaseTag(git(['show-ref', '--tags'], dir));
		} catch {
			// show-ref fails when the clone is missing or has no tags.
			return undefined;
		}
	}
}

/** The fetch of this process, which every later caller waits for. */
let fetching: Promise<void> | undefined;

/**
 * Clones or updates every product's docs repository, all at once. refresh fetches a
 * clone that is there already; without it only missing clones and folders
 * are made. folders names what else to hold of a repository, by product id,
 * where WHOLE_REPO is all of it.
 */
export function fetchDocs(
	site: SiteOptions,
	rootDir: string,
	options: { refresh: boolean; folders?: Record<string, string[]> },
): Promise<void> {
	// Vite loads its config more than once a build, each time anew; fetch once a process, and not in the processes it starts.
	if (process.env.NSGO_WEBSITE_DOCS_FETCHED) return Promise.resolve();
	fetching ??= fetchRepos(site, rootDir, options).then(() => {
		process.env.NSGO_WEBSITE_DOCS_FETCHED = '1';
	});
	return fetching;
}

async function fetchRepos(
	site: SiteOptions,
	rootDir: string,
	{ refresh, folders = {} }: { refresh: boolean; folders?: Record<string, string[]> },
): Promise<void> {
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
	const fetchRepo = async ({ source, dirs }: { source: DocsSource; dirs: Set<string> }) => {
		const dir = cloneDir(rootDir, source);
		const label = `${source.owner}/${source.name}`;
		const url = `https://github.com/${label}.git`;
		try {
			if (!existsSync(path.join(dir, '.git'))) {
				mkdirSync(path.dirname(dir), { recursive: true });
				await gitAsync(['clone', '--quiet', '--depth', '1', '--filter=blob:none', '--sparse', '--branch', source.branch, url, dir]);
			} else if (refresh) {
				await gitAsync(['fetch', '--quiet', '--depth', '1', 'origin', source.branch], dir);
				await gitAsync(['reset', '--quiet', '--hard', 'FETCH_HEAD'], dir);
			} else if (!dirs.has(WHOLE_REPO) && [...dirs].every((d) => existsSync(path.join(dir, d)))) {
				return;
			}
			await gitAsync(dirs.has(WHOLE_REPO) ? ['sparse-checkout', 'disable'] : ['sparse-checkout', 'set', ...dirs], dir);
			console.log(`[docs] ${label}@${docsRefOf(source)}: ${[...dirs].join(', ')}`);
		} catch (error) {
			const message = error instanceof Error && 'stderr' in error ? String((error as { stderr: unknown }).stderr).trim() : String(error);
			throw new Error(`nsgo-website: could not fetch the docs of ${label}: ${message}`);
		}
	};
	await Promise.all([...byRepo.values()].map(fetchRepo));
}
