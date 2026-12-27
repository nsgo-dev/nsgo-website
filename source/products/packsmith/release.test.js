import { expect, test } from 'bun:test';
import { publishedRelease } from './release';
import { packsmithWithRelease } from './product';

const repo = 'https://github.com/nsgo-dev/packsmith';
const tag = 'v12.34.56';
const asset = (suffix) => ({
	name: `packsmith-12.34.56-${suffix}`,
	state: 'uploaded',
	browser_download_url: `${repo}/releases/download/${tag}/packsmith-12.34.56-${suffix}`,
});
const mac = asset('macos-universal.dmg');
const windows = asset('windows-x64-setup.exe');
const release = { tag_name: tag, draft: false, prerelease: false, assets: [windows, asset('macos-universal.dmg.sha256'), mac] };

test('published installers lead the home page in platform order, independent of upload order', () => {
	const latest = publishedRelease(release);
	expect(latest.tag).toBe(tag);
	const home = packsmithWithRelease(latest).home;
	expect(home.status).toBeUndefined();
	expect(home.actions.map((a) => a.href)).toEqual([mac.browser_download_url, windows.browser_download_url]);
});

test('only a published stable release can supply a version', () => {
	for (const change of [{ draft: true }, { prerelease: true }, { tag_name: 'v1.0.0-beta.1' }, { tag_name: 'nightly' }]) {
		expect(publishedRelease({ ...release, ...change })).toBeUndefined();
	}
});

test('missing or mismatched installers fall back to GitHub Latest without guessing a file URL', () => {
	for (const assets of [[], [mac], [mac, { ...windows, state: 'new' }], [mac, { ...windows, browser_download_url: 'https://example.invalid/setup.exe' }]]) {
		const latest = publishedRelease({ ...release, assets });
		expect(latest.tag).toBe(tag);
		expect(packsmithWithRelease(latest).home.actions[0].href).toBe(`${repo}/releases/latest`);
	}
	const fallback = packsmithWithRelease().home;
	expect(fallback.status).toBe('macOS · Windows x64');
	expect(fallback.actions[0].href).toBe(`${repo}/releases/latest`);
});
