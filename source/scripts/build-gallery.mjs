// Builds the gallery for the web and puts it in public/gallery/ for the
// site's demo links at /gallery/: the tool's site, its wasm compressed
// (web-build.mjs), behind gallery-loader.html, which reports its download,
// decompression, compilation and start progress and is written to
// app.html. index.html is gallery-frame.html, which compiles the wasm once
// and runs app.html in a frame drawn as the platform the visitor chooses.
// loader.html, the gallery's old address, redirects to /gallery/.
//
// public/gallery/ is generated: do not edit it.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toSvg } from 'kubai-icons';
import monitorIcon from 'kubai-icons/icons/monitor';
import moonIcon from 'kubai-icons/icons/moon';
import sunIcon from 'kubai-icons/icons/sun';
import { buildWeb, fetchNsgo, website } from './web-build.mjs';
import { gallery } from '../src/gallery.ts';
import { kitIconPaths } from '../src/kit/icon-paths.ts';
import { locales } from '../src/kit/locales.ts';
import { SITE_LANGS } from '../src/locales.ts';

const galleryDir = path.join(website, 'public', 'gallery');

// emitModule writes a browser script into the gallery under its content
// hash. A cached HTML page then never pairs with a newer module.
function emitSource(name, source) {
  const hash = createHash('sha256').update(source).digest('hex').slice(0, 10);
  const file = name.replace(/\.js$/, `-${hash}.js`);
  mkdirSync(galleryDir, { recursive: true });
  writeFileSync(path.join(galleryDir, file), source);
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

// Match the main header's theme menu colors (src/kit/components/shell/choices.ts).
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

const repo = await fetchNsgo();
rmSync(galleryDir, { recursive: true, force: true });

console.log('Building the gallery for the web...');
const app = await buildWeb({ repo, app: 'examples/gallery', name: 'Gallery', output: galleryDir });
const icon =
  readFileSync(path.join(galleryDir, 'index.html'), 'utf8').match(/<link rel="icon" href="([^"]+)">/)?.[1] ?? '';

const downloader = emitModule('gallery-download.js');
const store = emitModule('gallery-store.js');
const engine = emitModule('gallery-engine.js', (source) =>
  source.replaceAll('./gallery-download.js', downloader).replaceAll('./gallery-store.js', store),
);
const iconsScript = await bundleIcons();
copyFileSync(fileURLToPath(import.meta.resolve('zstddec')), path.join(galleryDir, 'zstddec.mjs'));

writeFileSync(
  path.join(galleryDir, 'app.html'),
  readFileSync(path.join(website, 'scripts', 'gallery-loader.html'), 'utf8')
    .replaceAll('__EXEC__', app.exec)
    .replaceAll('__STREAM__', app.stream)
    .replaceAll('__RESOURCES__', JSON.stringify(app.resources ?? {}))
    .replaceAll('__STREAM_SIZE__', String(app.streamSize))
    .replaceAll('__WASM_SIZE__', String(app.wasmSize))
    .replaceAll('__ENGINE__', engine)
    .replaceAll('__ICON__', icon)
    .replaceAll('__URL__', gallery),
);
writeFileSync(
  path.join(galleryDir, 'index.html'),
  readFileSync(path.join(website, 'scripts', 'gallery-frame.html'), 'utf8')
    .replaceAll('__ICON__', icon)
    .replaceAll('__URL__', gallery)
    .replaceAll('__IMAGE__', new URL('/share/en.png', gallery).href)
    .replaceAll('__STREAM__', app.stream)
    .replaceAll('__STREAM_SIZE__', String(app.streamSize))
    .replaceAll('__WASM_SIZE__', String(app.wasmSize))
    .replaceAll('__ENGINE__', engine)
    .replaceAll('__ICONS_SCRIPT__', iconsScript)
    .replaceAll('__THEME_LOCALES__', JSON.stringify(themeLocales))
    .replaceAll('__ICON_AUTO_18__', renderKubai('monitor', monitorIcon, 18))
    .replaceAll('__ICON_LIGHT_18__', renderKubai('sun', sunIcon, 18))
    .replaceAll('__ICON_DARK_18__', renderKubai('moon', moonIcon, 18))
    .replaceAll('__ICON_AUTO_16__', renderKubai('monitor', monitorIcon, 16))
    .replaceAll('__ICON_LIGHT_16__', renderKubai('sun', sunIcon, 16))
    .replaceAll('__ICON_DARK_16__', renderKubai('moon', moonIcon, 16))
    .replaceAll('__ICON_CHECK__', checkIcon),
);
writeFileSync(
  path.join(galleryDir, 'loader.html'),
  '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="./">' +
    '<script>location.replace("./" + location.search + location.hash)</script>\n',
);
