import { token } from '../../src/kit/github';
import { parseStableVersion } from '../../src/lib/version';
import { repo } from './product';

export interface Release {
	tag: string;
	installers?: { mac: string; windows: string };
}

interface GitHubRelease {
	tag_name: string;
	draft: boolean;
	prerelease: boolean;
	assets: { name: string; state: string; browser_download_url: string }[];
}

export function publishedRelease(data: GitHubRelease): Release | undefined {
	const tag = data.tag_name;
	if (data.draft || data.prerelease || !tag?.startsWith('v') || !parseStableVersion(tag)) return undefined;
	const installer = (suffix: string) => {
		const name = `packsmith-${tag.slice(1)}-${suffix}`;
		const url = `${repo}/releases/download/${tag}/${name}`;
		return data.assets.find((a) => a.name === name && a.state === 'uploaded' && a.browser_download_url === url)?.browser_download_url;
	};
	const mac = installer('macos-universal.dmg');
	const windows = installer('windows-x64-setup.exe');
	return mac && windows ? { tag, installers: { mac, windows } } : { tag };
}

// A tag exists throughout signing and notarization, before either installer is available.
export async function loadPacksmithRelease(): Promise<Release | undefined> {
	const auth = token();
	try {
		const response = await fetch('https://api.github.com/repos/nsgo-dev/packsmith/releases/latest', {
			headers: auth ? { Authorization: `Bearer ${auth}` } : {},
			signal: AbortSignal.timeout(10000),
		});
		if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
		return publishedRelease(await response.json() as GitHubRelease);
	} catch (error) {
		console.warn('[packsmith] Using the latest release page:', error instanceof Error ? error.message : String(error));
		return undefined;
	}
}
