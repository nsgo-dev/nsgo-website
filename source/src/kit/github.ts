import { execFileSync } from 'node:child_process';

/** The token GitHub's API and private clones take: the workflow's, or the GitHub CLI's locally. */
export function token(): string | undefined {
	const env = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;
	if (env) return env;
	try {
		return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || undefined;
	} catch {
		return undefined;
	}
}
