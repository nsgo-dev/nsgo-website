import { describe, expect, test } from 'bun:test';
import { releaseTag } from './repos.ts';

const refs = (...tags) => tags.map((tag) => `${'0'.repeat(40)}\trefs/tags/${tag}\n`).join('');

describe('releaseTag', () => {
	test('takes the highest release, not a prerelease or another tag', () => {
		expect(releaseTag(refs('ffmpeg-9.0.2-5', 'v0.9.0', 'v0.10.0', 'v0.10.0^{}', 'v0.11.0-nightly.20261208'))).toBe('v0.10.0');
	});

	test('has none for a repository without releases', () => {
		expect(releaseTag('')).toBeUndefined();
		expect(releaseTag(refs('ffmpeg-9.0.2-5', 'v0.1.0-rc.1', '0.2.0'))).toBeUndefined();
	});
});
