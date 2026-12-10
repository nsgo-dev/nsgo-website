import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, test } from 'bun:test';
import { releaseOf, releaseTag } from './repos.ts';
import { releaseStatus } from './resolve.ts';

const refs = (...tags) => tags.map((tag) => `${'0'.repeat(40)}\trefs/tags/${tag}\n`).join('');

function makeRepo(dir, tags = []) {
	mkdirSync(dir, { recursive: true });
	const git = (...args) =>
		execFileSync('git', args, {
			cwd: dir,
			env: { ...process.env, GIT_AUTHOR_NAME: 'test', GIT_AUTHOR_EMAIL: 'test@example.com', GIT_COMMITTER_NAME: 'test', GIT_COMMITTER_EMAIL: 'test@example.com' },
			stdio: 'ignore',
		});
	git('init', '-q');
	git('commit', '--allow-empty', '-q', '-m', 'init');
	for (const tag of tags) git('tag', tag);
}

describe('releaseTag', () => {
	test('takes the highest release, not a prerelease or another tag', () => {
		expect(releaseTag(refs('ffmpeg-9.0.2-5', 'v0.9.0', 'v0.10.0', 'v0.10.0^{}', 'v0.11.0-nightly.20261208'))).toBe('v0.10.0');
	});

	test('has none for a repository without releases', () => {
		expect(releaseTag('')).toBeUndefined();
		expect(releaseTag(refs('ffmpeg-9.0.2-5', 'v0.1.0-rc.1', '0.2.0'))).toBeUndefined();
	});
});

describe('releaseOf', () => {
	test('reads the latest stable release tag from a product clone and returns undefined when unreleased', () => {
		const root = mkdtempSync(path.join(os.tmpdir(), 'nsgo-website-repos-'));
		const prev = process.env.NSGO_WEBSITE_REPOS;
		delete process.env.NSGO_WEBSITE_REPOS;
		try {
			const released = { id: 'game', repo: 'https://github.com/nsgo-dev/nsgo-game' };
			const unreleased = { id: 'tsx', repo: 'https://github.com/nsgo-dev/nsgo-tsx' };
			const prereleaseOnly = { id: 'rich', repo: 'https://github.com/nsgo-dev/nsgo-rich' };
			const noDocs = { id: 'nodocs', repo: 'https://github.com/nsgo-dev/nsgo-nodocs', docs: false };

			makeRepo(path.join(root, '.cache', 'repos', 'nsgo-dev', 'nsgo-game'), ['v0.4.3', 'v0.5.0', 'v0.6.0-rc.1']);
			makeRepo(path.join(root, '.cache', 'repos', 'nsgo-dev', 'nsgo-tsx'));
			makeRepo(path.join(root, '.cache', 'repos', 'nsgo-dev', 'nsgo-rich'), ['v0.1.0-rc.1']);

			expect(releaseOf(released, root)).toBe('v0.5.0');
			expect(releaseOf(unreleased, root)).toBeUndefined();
			expect(releaseOf(prereleaseOnly, root)).toBeUndefined();
			expect(releaseOf(noDocs, root)).toBeUndefined();
		} finally {
			if (prev === undefined) delete process.env.NSGO_WEBSITE_REPOS;
			else process.env.NSGO_WEBSITE_REPOS = prev;
			rmSync(root, { recursive: true, force: true });
		}
	});

	test('reads the latest stable release tag from origin when a shallow branch clone has no local tags', () => {
		const root = mkdtempSync(path.join(os.tmpdir(), 'nsgo-website-repos-remote-'));
		const prev = process.env.NSGO_WEBSITE_REPOS;
		delete process.env.NSGO_WEBSITE_REPOS;
		try {
			const upstream = path.join(root, 'upstream');
			makeRepo(upstream, ['v0.5.1', 'v0.6.0-rc.1']);
			// Advance main past the tag so a shallow clone of main carries no local tags.
			const git = (cwd, ...args) =>
				execFileSync('git', args, {
					cwd,
					env: { ...process.env, GIT_AUTHOR_NAME: 'test', GIT_AUTHOR_EMAIL: 'test@example.com', GIT_COMMITTER_NAME: 'test', GIT_COMMITTER_EMAIL: 'test@example.com' },
					stdio: 'ignore',
				});
			git(upstream, 'commit', '--allow-empty', '-q', '-m', 'docs update on main');
			const cloneDir = path.join(root, '.cache', 'repos', 'nsgo-dev', 'nsgo-game');
			mkdirSync(path.dirname(cloneDir), { recursive: true });
			git(root, 'clone', '--quiet', '--depth', '1', `file://${upstream}`, cloneDir);

			const product = { id: 'game', repo: 'https://github.com/nsgo-dev/nsgo-game' };
			expect(releaseOf(product, root)).toBe('v0.5.1');
		} finally {
			if (prev === undefined) delete process.env.NSGO_WEBSITE_REPOS;
			else process.env.NSGO_WEBSITE_REPOS = prev;
			rmSync(root, { recursive: true, force: true });
		}
	});
});

describe('releaseStatus', () => {
	test('formats a released tag without leading v and links to its GitHub release', () => {
		expect(releaseStatus('v0.5.0', 'https://github.com/nsgo-dev/nsgo-game/', 'In development')).toEqual({
			label: '0.5.0',
			href: 'https://github.com/nsgo-dev/nsgo-game/releases/tag/v0.5.0',
		});
	});

	test('falls back to localized in-development label linking to the GitHub repo when unreleased', () => {
		expect(releaseStatus(undefined, 'https://github.com/nsgo-dev/nsgo-tsx', '开发中')).toEqual({
			label: '开发中',
			href: 'https://github.com/nsgo-dev/nsgo-tsx',
		});
	});
});
