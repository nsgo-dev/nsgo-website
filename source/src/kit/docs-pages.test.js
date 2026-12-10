import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, test } from 'bun:test';
import game from '../../products/game/product.ts';
import { llmsDocs, llmsFull, llmsIndex, markdownUrl } from '../lib/llms.ts';
import { docSchemas, frontMatterSidebar } from './docs-pages.ts';

function writeDoc(dir, rel, content) {
	const full = path.join(dir, rel);
	mkdirSync(path.dirname(full), { recursive: true });
	writeFileSync(full, content, 'utf8');
}

describe('frontMatterSidebar', () => {
	test('groups and orders pages from front matter with translated group names', () => {
		const dir = mkdtempSync(path.join(os.tmpdir(), 'nsgo-website-docs-'));
		try {
			writeDoc(dir, 'en/index.md', '---\ntitle: Intro\ngroup: Getting Started\norder: 1\n---\nHello\n');
			writeDoc(dir, 'en/getting-started.md', '---\ntitle: Quick Start\ngroup: Getting Started\norder: 2\n---\nStart\n');
			writeDoc(dir, 'en/package-catalog.md', '---\ntitle: Packages\ngroup: Reference\norder: 200\n---\nCatalog\n');
			writeDoc(dir, 'zh/index.md', '---\ntitle: 简介\ngroup: 快速开始\norder: 1\n---\n你好\n');
			writeDoc(dir, 'zh/package-catalog.md', '---\ntitle: 包目录\ngroup: 参考\norder: 200\n---\n目录\n');

			const sidebar = frontMatterSidebar(dir, ['en', 'zh', 'ja'], {
				'Getting Started': { ja: 'はじめに' },
				Reference: { ja: 'リファレンス' },
			});
			expect(sidebar).toEqual([
				{ label: { en: 'Getting Started', zh: '快速开始', ja: 'はじめに' }, items: ['docs', 'docs/getting-started'] },
				{ label: { en: 'Reference', zh: '参考', ja: 'リファレンス' }, items: ['docs/package-catalog'] },
			]);
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});

	test('returns an empty sidebar when the docs directory is missing', () => {
		expect(frontMatterSidebar('/nonexistent/nsgo-website-docs', ['en', 'zh'])).toEqual([]);
	});

	test('NSGo Game reads its sidebar from front matter instead of a hand-written list', () => {
		expect(game.docs).toBeTruthy();
		expect(game.docs && 'sidebar' in game.docs ? game.docs.sidebar : undefined).toBeUndefined();
		expect(game.docs && 'groups' in game.docs ? Object.keys(game.docs.groups ?? {}).length : 0).toBeGreaterThan(0);
	});
});

describe('docSchemas', () => {
	test('collects only .json and .yaml schema files and ignores go.mod and directories', () => {
		const dir = mkdtempSync(path.join(os.tmpdir(), 'nsgo-website-schemas-'));
		try {
			writeDoc(dir, 'schemas/game.v2.json', '{"$id":"https://nsgo.games/schemas/game.v2.json"}');
			writeDoc(dir, 'schemas/accounts-openapi.v1.yaml', 'openapi: 3.1.0\n');
			writeDoc(dir, 'schemas/go.mod', 'module example.com/schemas\n');
			mkdirSync(path.join(dir, 'schemas', 'nested'), { recursive: true });

			const schemas = docSchemas(dir);
			expect(schemas.map((s) => ({ name: s.name, contentType: s.contentType }))).toEqual([
				{ name: 'accounts-openapi.v1.yaml', contentType: 'application/yaml; charset=utf-8' },
				{ name: 'game.v2.json', contentType: 'application/json; charset=utf-8' },
			]);
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});

	test('returns empty when schemas directory or docs directory is missing', () => {
		expect(docSchemas(undefined)).toEqual([]);
		expect(docSchemas('/nonexistent/nsgo-website-docs')).toEqual([]);
	});
});

describe('llms for prefixed products', () => {
	test('emits llms.txt and llms-full.txt with product prefix URLs and rewritten links', () => {
		const dir = mkdtempSync(path.join(os.tmpdir(), 'nsgo-website-llms-'));
		const docsDir = path.join(dir, 'docs', 'public');
		try {
			writeDoc(
				docsDir,
				'en/index.md',
				'---\ntitle: Introduction\ndescription: Engine intro\ngroup: Getting Started\norder: 1\n---\nSee [Start](getting-started.md) and [README](../../../README.md).\n',
			);
			writeDoc(
				docsDir,
				'en/getting-started.md',
				'---\ntitle: Getting Started\ngroup: Getting Started\norder: 2\n---\nRun `go tool nsgo dev`.\n',
			);

			const product = {
				name: 'NSGo Game',
				description: 'A pure-Go 2D and 3D game engine.',
				site: 'https://nsgo.dev',
				prefix: 'game/',
				repo: 'https://github.com/nsgo-dev/nsgo-game',
			};
			expect(markdownUrl('getting-started', product.site, product.prefix)).toBe('https://nsgo.dev/game/docs/getting-started.md');

			const index = llmsIndex(docsDir, ['en', 'zh'], product);
			expect(index).toContain('# NSGo Game');
			expect(index).toContain('https://nsgo.dev/game/llms-full.txt');
			expect(index).toContain('- [Introduction](https://nsgo.dev/game/docs/index.md): Engine intro');
			expect(index).toContain('- [Getting Started](https://nsgo.dev/game/docs/getting-started.md)');

			const full = llmsFull(llmsDocs(docsDir), product);
			expect(full).toContain('# NSGo Game documentation');
			expect(full).toContain('Source: https://nsgo.dev/game/docs/index.md');
			expect(full).toContain('[Start](https://nsgo.dev/game/docs/getting-started.md)');
			expect(full).toContain('[README](https://github.com/nsgo-dev/nsgo-game/blob/main/README.md)');
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
	});
});
