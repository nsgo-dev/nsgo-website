// Builds NSGo Game's playable examples for the web and writes the standalone
// interactive demo hub into public/game/demo/, served at /game/demo/.
// Each example's wasm is zstd-compressed (level 19) and loaded on demand with
// resumable streaming via gallery-engine.js.
//
//   bun run game-demo             # build all examples + hub
//   bun run game-demo caverun     # rebuild one example + hub
//
// public/game/ is generated: do not edit it.
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toSvg } from 'kubai-icons';
import monitorIcon from 'kubai-icons/icons/monitor';
import moonIcon from 'kubai-icons/icons/moon';
import sunIcon from 'kubai-icons/icons/sun';
import { gameDemo } from '../src/gallery.ts';
import { kitIconPaths } from '../src/kit/icon-paths.ts';
import { locales } from '../src/kit/locales.ts';
import { SITE_LANGS } from '../src/locales.ts';
import { GAME_EXAMPLES } from '../products/game/lib/examples.ts';
import { buildWeb, fetchProductRepo, website } from './web-build.mjs';

const demoDir = path.join(website, 'public', 'game', 'demo');

function emitSource(name, source) {
	const hash = createHash('sha256').update(source).digest('hex').slice(0, 10);
	const file = name.replace(/\.js$/, `-${hash}.js`);
	mkdirSync(demoDir, { recursive: true });
	writeFileSync(path.join(demoDir, file), source);
	return `./${file}`;
}

function emitModule(name, transform = (s) => s) {
	return emitSource(name, transform(readFileSync(path.join(website, 'scripts', name), 'utf8')));
}

async function bundleIcons() {
	const result = await Bun.build({
		entrypoints: [path.join(website, 'scripts', 'gallery-icons.js')],
		target: 'browser',
		minify: true,
	});
	if (!result.success) throw new AggregateError(result.logs, 'Bundling scripts/gallery-icons.js failed');
	return emitSource('gallery-icons.js', await result.outputs[0].text());
}

const themeColors = { monitor: '#0ea5e9', sun: '#f59e0b', moon: '#6366f1' };

function renderKubai(name, icon, size) {
	return toSvg(icon, {
		size,
		color: themeColors[name],
		attrs: { 'data-kubai': name },
	});
}

const checkIcon = `<svg class="check" viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">${kitIconPaths['approve-check']}</svg>`;

const themeLocales = SITE_LANGS.map((code) => ({
	code,
	tag: locales[code].tag,
	theme: locales[code].ui.theme,
}));

const gameRepo = await fetchProductRepo('game');
const requested = process.argv.slice(2);
const validIds = new Set(GAME_EXAMPLES.map((e) => e.id));
const unknown = requested.filter((id) => !validIds.has(id));
if (unknown.length) {
	throw new Error(`Unknown game demo example(s): ${unknown.join(', ')}; known: ${[...validIds].join(', ')}`);
}
const toBuild = requested.length ? new Set(requested) : validIds;

if (requested.length === 0) {
	rmSync(demoDir, { recursive: true, force: true });
}
mkdirSync(demoDir, { recursive: true });

// Copy brand icons into demoDir for standalone serving.
copyFileSync(path.join(website, 'products', 'game', 'public', 'favicon.svg'), path.join(demoDir, 'favicon.svg'));
copyFileSync(path.join(website, 'products', 'game', 'public', 'icon.png'), path.join(demoDir, 'icon.png'));
copyFileSync(fileURLToPath(import.meta.resolve('zstddec')), path.join(demoDir, 'zstddec.mjs'));

const downloader = emitModule('gallery-download.js');
const store = emitModule('gallery-store.js');
const engine = emitModule('gallery-engine.js', (source) =>
	source.replaceAll('./gallery-download.js', downloader).replaceAll('./gallery-store.js', store),
);
const iconsScript = await bundleIcons();
const loaderTemplate = readFileSync(path.join(website, 'scripts', 'game-demo-loader.html'), 'utf8');

// buildExample builds an example and writes its page, and returns its
// manifest entry.
async function buildExample(example) {
	const exOutput = path.join(demoDir, example.id);
	let app;
	if (toBuild.has(example.id) || !existsSync(path.join(exOutput, 'nsgo.json'))) {
		console.log(`Building NSGo Game demo "${example.title}" (${example.id}) for the web...`);
		const exampleDir = path.join(gameRepo, 'examples', example.id);
		app = await buildWeb({ repo: exampleDir, app: '.', name: example.title, output: exOutput });
	} else {
		app = JSON.parse(readFileSync(path.join(exOutput, 'nsgo.json'), 'utf8'));
	}

	writeFileSync(
		path.join(exOutput, 'app.html'),
		loaderTemplate
			.replaceAll('__ID__', example.id)
			.replaceAll('__TITLE__', example.title)
			.replaceAll('__EXEC__', app.exec)
			.replaceAll('__STREAM__', app.stream)
			.replaceAll('__RESOURCES__', JSON.stringify(app.resources ?? {}))
			.replaceAll('__STREAM_SIZE__', String(app.streamSize))
			.replaceAll('__WASM_SIZE__', String(app.wasmSize))
			.replaceAll('__ENGINE__', `../${engine.slice(2)}`)
			.replaceAll('__URL__', `${gameDemo}?example=${example.id}`),
	);

	return {
		...example,
		stream: app.stream,
		streamSize: app.streamSize,
		wasmSize: app.wasmSize,
	};
}

// The first compiles the packages every example shares, then the others build
// side by side.
const [first, ...others] = GAME_EXAMPLES;
const manifest = [await buildExample(first), ...(await Promise.all(others.map(buildExample)))];

const exampleTabs = manifest
	.map((ex, idx) => {
		const badge = ex.id === 'lantern3d' ? '<span class="tag-3d">3D</span>' : '';
		return `<input type="radio" name="example" id="ex-${ex.id}" value="${ex.id}"${idx === 0 ? ' checked' : ''}><label for="ex-${ex.id}">${ex.title}${badge}</label>`;
	})
	.join('\n        ');

writeFileSync(
	path.join(demoDir, 'index.html'),
	readFileSync(path.join(website, 'scripts', 'game-demo-frame.html'), 'utf8')
		.replaceAll('__URL__', gameDemo)
		.replaceAll('__IMAGE__', new URL('/game/share/en.png', gameDemo).href)
		.replaceAll('__ENGINE__', engine)
		.replaceAll('__ICONS_SCRIPT__', iconsScript)
		.replaceAll('__EXAMPLE_TABS__', exampleTabs)
		.replaceAll('__EXAMPLES__', JSON.stringify(manifest))
		.replaceAll('__THEME_LOCALES__', JSON.stringify(themeLocales))
		.replaceAll('__ICON_AUTO_18__', renderKubai('monitor', monitorIcon, 18))
		.replaceAll('__ICON_LIGHT_18__', renderKubai('sun', sunIcon, 18))
		.replaceAll('__ICON_DARK_18__', renderKubai('moon', moonIcon, 18))
		.replaceAll('__ICON_AUTO_16__', renderKubai('monitor', monitorIcon, 16))
		.replaceAll('__ICON_LIGHT_16__', renderKubai('sun', sunIcon, 16))
		.replaceAll('__ICON_DARK_16__', renderKubai('moon', moonIcon, 16))
		.replaceAll('__ICON_CHECK__', checkIcon),
);

console.log(`NSGo Game demo hub ready at public/game/demo/ (${manifest.length} examples)`);
