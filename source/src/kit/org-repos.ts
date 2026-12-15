// Public repositories of the site's GitHub organization, fetched once per build
// for the Projects page; falls back to an empty list when GitHub cannot answer.
import { token } from './github';

export interface OrgRepo {
	name: string;
	url: string;
	homepage?: string;
	description?: string;
	stars: number;
	language?: string;
	topics: string[];
}

export interface GitHubOrgRepoResponse {
	name: string;
	html_url: string;
	homepage?: string | null;
	description?: string | null;
	stargazers_count?: number;
	language?: string | null;
	topics?: string[];
	archived?: boolean;
	fork?: boolean;
}

const normalizeRepoUrl = (url: string) => url.trim().replace(/\/+$/, '').toLowerCase();

const normalizeHomepage = (url?: string | null): string | undefined => {
	const trimmed = url?.trim();
	if (!trimmed) return undefined;
	return /^https?:\/\//i.test(trimmed) ? trimmed : undefined;
};

/** Filter, normalize and sort raw GitHub org repositories, omitting configured products and internal/archived/forked repos. */
export function filterOrgRepos(raw: GitHubOrgRepoResponse[], excludeUrls: Iterable<string> = []): OrgRepo[] {
	const excluded = new Set([...excludeUrls].map(normalizeRepoUrl));
	return raw
		.filter((r) => !r.archived && !r.fork && !r.name.startsWith('.') && !excluded.has(normalizeRepoUrl(r.html_url)))
		.map((r) => ({
			name: r.name,
			url: r.html_url.replace(/\/+$/, ''),
			homepage: normalizeHomepage(r.homepage),
			description: r.description?.trim() || undefined,
			stars: typeof r.stargazers_count === 'number' ? r.stargazers_count : 0,
			language: r.language?.trim() || undefined,
			topics: Array.isArray(r.topics) ? r.topics : [],
		}))
		.sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));
}

async function fetchOrgRepos(owner: string): Promise<GitHubOrgRepoResponse[]> {
	const auth = token();
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		...(auth ? { Authorization: `Bearer ${auth}` } : {}),
	};
	const all: GitHubOrgRepoResponse[] = [];
	for (let page = 1; page <= 5; page++) {
		const res = await fetch(`https://api.github.com/orgs/${owner}/repos?type=public&per_page=100&page=${page}`, { headers });
		if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
		const batch = (await res.json()) as GitHubOrgRepoResponse[];
		all.push(...batch);
		if (batch.length < 100) break;
	}
	return all;
}

const cache = new Map<string, Promise<GitHubOrgRepoResponse[]>>();

/** Public repositories of an organization, excluding any already listed in excludeUrls. */
export async function loadOrgRepos(owner: string, excludeUrls: Iterable<string> = []): Promise<OrgRepo[]> {
	let pending = cache.get(owner);
	if (!pending) {
		pending = fetchOrgRepos(owner).catch((error: unknown) => {
			console.warn(`[org-repos] skipped: ${error instanceof Error ? error.message : String(error)}`);
			return [];
		});
		cache.set(owner, pending);
	}
	return filterOrgRepos(await pending, excludeUrls);
}
