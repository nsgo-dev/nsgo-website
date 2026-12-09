import { describe, expect, test } from 'bun:test';
import { pathToFileURL } from 'node:url';
import { docLinks } from './doc-links.mjs';

describe("docLinks for a product's docs", () => {
  test('rewrites pages under the product and other files to GitHub', () => {
    const plugin = docLinks({ base: '/', root: '/cache/docs', prefix: 'tsx/', repo: 'https://github.com/o/n/blob/main/docs' })({
      fileURL: pathToFileURL('/cache/docs/zh/guide/tsx.md'),
    });
    const rewritten = [];
    const ctx = { setProperty: (_node, _key, value) => rewritten.push(value) };

    for (const url of ['b.md#x', '../index.md', '../../../examples/tasks', 'img.png', 'https://x.y', '#top']) plugin.link({ url }, ctx);

    expect(rewritten).toEqual([
      '/zh/tsx/docs/guide/b/#x',
      '/zh/tsx/docs/',
      'https://github.com/o/n/blob/main/examples/tasks',
      'https://github.com/o/n/blob/main/docs/zh/guide/img.png',
    ]);
  });
});
