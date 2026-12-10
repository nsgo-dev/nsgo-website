// Downloads, decompresses and compiles the gallery's WebAssembly module once.
// Shared by gallery-frame.html (so switching platforms reuses the compiled
// module without downloading or compiling again) and standalone app.html.

import { ZSTDDecoder } from './zstddec.mjs';
import { download, PausedError } from './gallery-download.js';
import { openStore } from './gallery-store.js';

let decoder;

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 MB';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function decompress(buffer, wasmSize) {
  const head = new Uint8Array(buffer, 0, Math.min(4, buffer.byteLength));
  // A host may already have decoded the file. Decompress only when
  // the zstd frame magic is still there.
  if (head[0] !== 0x28 || head[1] !== 0xb5 || head[2] !== 0x2f || head[3] !== 0xfd) {
    return Promise.resolve(new Uint8Array(buffer));
  }
  decoder = decoder || new ZSTDDecoder();
  return decoder.init().then(() => decoder.decode(new Uint8Array(buffer), wasmSize));
}

function whenVisible() {
  return new Promise((resolve) => {
    function check() {
      if (document.visibilityState !== 'hidden') {
        document.removeEventListener('visibilitychange', check);
        window.removeEventListener('online', check);
        resolve();
      }
    }
    document.addEventListener('visibilitychange', check);
    window.addEventListener('online', check);
    check();
  });
}

// loadModule fetches the compressed wasm (resuming across reloads or hidden
// tabs), decodes it and compiles a reusable WebAssembly.Module.
export function loadModule({ url, expected, wasmSize, onProgress = () => {} }) {
  if (typeof WebAssembly === 'undefined') {
    return Promise.reject(new Error('This browser cannot run WebAssembly.'));
  }

  onProgress('prepare', 2, 0, expected, 'Preparing WebAssembly…');

  const store = openStore();
  let controller = null;
  let progress = { loaded: 0, total: expected };

  // An abort keeps the received bytes in the store, so the next
  // attempt asks the server for the rest.
  const onVisibility = () => {
    if (document.visibilityState === 'hidden' && controller) controller.abort();
  };
  document.addEventListener('visibilitychange', onVisibility);

  function fetchApp() {
    controller = new AbortController();
    return download({
      url,
      expected,
      store,
      signal: controller.signal,
      isHidden: () => document.visibilityState === 'hidden',
      onProgress: (loaded, total) => {
        progress = { loaded, total };
        const percent = 2 + 63 * Math.min(1, loaded / total);
        const detail =
          loaded <= total
            ? formatBytes(loaded) + ' of ' + formatBytes(total) + ' downloaded'
            : formatBytes(loaded) + ' downloaded';
        onProgress('download', percent, loaded, total, detail);
      },
    }).finally(() => {
      controller = null;
    });
  }

  function downloadWithResume() {
    if (store) store.pruneExcept(url).catch(() => {});
    function attempt() {
      return fetchApp().catch((error) => {
        if (!(error instanceof PausedError)) throw error;
        const percent = 2 + 63 * Math.min(1, progress.loaded / progress.total);
        onProgress(
          'paused',
          percent,
          progress.loaded,
          progress.total,
          'Paused. The download continues when you return.',
        );
        return whenVisible().then(() => {
          onProgress('download', percent, progress.loaded, progress.total, 'Resuming the download…');
          return attempt();
        });
      });
    }
    return attempt();
  }

  return downloadWithResume()
    .then((bytes) => {
      onProgress('decompress', 67, expected, expected, 'Decompressing the engine…');
      return decompress(bytes.buffer, wasmSize).then((raw) => {
        onProgress('decompress', 77, expected, expected, 'Decompressed ' + formatBytes(raw.byteLength));
        return raw;
      });
    })
    .then((raw) => {
      onProgress('compile', 79, expected, expected, 'Compiling ' + formatBytes(raw.byteLength) + ' of WebAssembly…');
      return WebAssembly.compile(raw).then((module) => ({ module, total: expected }));
    })
    .finally(() => {
      document.removeEventListener('visibilitychange', onVisibility);
    });
}
