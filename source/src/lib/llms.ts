import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fromMarkdown } from 'mdast-util-from-markdown';
import type { Lang } from '../kit/config';
import { docGroups, orderedPages, type DocPage } from '../kit/docs-pages';
import { parseFrontmatter } from '../kit/markdown';

// The English docs as Markdown for language models: /llms.txt lists the
// pages, /llms-full.txt holds them all and /docs/<id>.md holds one. Links
// are absolute, to other pages' Markdown and to the repository on GitHub,
// and code blocks lose the site's marks (`preview=`, `program`).

const defaultSite = 'https://nsgo.dev';
const defaultRepo = 'https://github.com/nsgo-dev/nsgo';
const defaultLinks = {
  releases: `${defaultRepo}/releases`,
  architecture: `${defaultRepo}/blob/main/ARCHITECTURE.md`,
};

export interface LlmsProduct {
  name: string;
  description: string;
  site?: string;
  /** Product path prefix, e.g. '' for the root product or 'game/' for NSGo Game. */
  prefix?: string;
  repo: string;
  intro?: string[];
  optional?: string[];
}

const nsgoProduct: LlmsProduct = {
  name: 'NSGo',
  description:
    'A cross-platform native UI engine with a Go backend: app logic, the reactive graph and layout run in Go, and each platform draws with its own native views, on iOS, Android, macOS, Windows, Linux, the web, tvOS and watchOS, and, experimentally, on HarmonyOS, mini programs and mini games.',
  site: defaultSite,
  prefix: '',
  repo: defaultRepo,
  intro: [
    `Use the latest version (\`go get github.com/nsgo-dev/nsgo@latest\`) and read its source, \`go list -m -f '{{.Dir}}' github.com/nsgo-dev/nsgo\`, when checking a signature. Each page below is Markdown; ${defaultSite}/llms-full.txt holds them all.`,
    `Coding agents can install NSGo's skill, which keeps an app on NSGo's conventions: \`bunx skills add nsgo-dev/nsgo\`.`,
  ],
  optional: [
    `- [Live demo](${defaultSite}/gallery/): every component, running in the browser`,
    `- [Releases](${defaultLinks.releases})`,
    `- [Architecture](${defaultLinks.architecture}): how the engine works, for contributors`,
  ],
};

export interface DocEntry {
  data: { title: string; description?: string };
  body: string;
  filePath: string;
}

/** A page with its raw Markdown entry on disk. */
export interface Doc {
  page: DocPage;
  entry: DocEntry;
}

/** The Markdown copy of a page by its file below en/, such as https://nsgo.dev/docs/testing.md. */
export function markdownUrl(file: string, site = defaultSite, prefix = ''): string {
  const origin = site.replace(/\/$/, '');
  return `${origin}/${prefix}docs/${file === 'index' ? file : file.replace(/\/index$/, '')}.md`;
}

/** The English docs of dir, NSGo's docs folder, in the sidebar's order. */
export function llmsDocs(docsDir: string): Doc[] {
  return orderedPages(docsDir, 'en').map((page) => {
    const filePath = path.join(docsDir, 'en', `${page.file}.md`);
    const source = readFileSync(filePath, 'utf8');
    const { data, body } = parseFrontmatter(source);
    return {
      page,
      entry: {
        data: {
          title: String(data.title ?? page.title),
          description: typeof data.description === 'string' ? data.description : page.description,
        },
        body,
        filePath,
      },
    };
  });
}

/** A page as Markdown: its title, description and body. */
export function pageMarkdown(doc: Doc, product: Pick<LlmsProduct, 'site' | 'prefix' | 'repo'> = nsgoProduct): string {
  const { title, description } = doc.entry.data;
  const head = [`# ${title}`];
  if (description) head.push(`> ${description}`);
  const rel = doc.entry.filePath.replace(/^.*docs\/public\//, '');
  return `${head.join('\n\n')}\n\n${rewrite(doc.entry.body ?? '', rel, product).trim()}\n`;
}

/** /<prefix>llms.txt: what the product is, then every page by group. */
export function llmsIndex(docsDir: string, langs: Lang[], product: LlmsProduct = nsgoProduct): string {
  const site = (product.site ?? defaultSite).replace(/\/$/, '');
  const prefix = product.prefix ?? '';
  const { pages, groups } = docGroups(docsDir, langs);
  const rawSections = [
    ...(pages.length > 0 ? [{ title: 'Overview', pages }] : []),
    ...groups.map((group) => ({ title: group.label.en ?? '', pages: group.pages })),
  ];
  const sections = rawSections.map((group) => {
    const items = group.pages.map(
      ({ file, title, description }) => `- [${title}](${markdownUrl(file, site, prefix)})${description ? `: ${description}` : ''}`,
    );
    return `## ${group.title}\n\n${items.join('\n')}`;
  });
  const intro =
    product.intro ?? [
      `Each page below is Markdown; ${site}/${prefix}llms-full.txt holds them all.`,
    ];
  const optional = product.optional ?? [`- [Releases](${product.repo.replace(/\/$/, '')}/releases)`];
  return [
    `# ${product.name}`,
    `> ${product.description}`,
    intro.join('\n\n'),
    ...sections,
    ['## Optional', '', ...optional].join('\n'),
  ].join('\n\n') + '\n';
}

/** /<prefix>llms-full.txt: every page, each after its URL. */
export function llmsFull(docs: Doc[], product: Pick<LlmsProduct, 'name' | 'site' | 'prefix' | 'repo'> = nsgoProduct): string {
  const site = (product.site ?? defaultSite).replace(/\/$/, '');
  const prefix = product.prefix ?? '';
  const pages = docs.map(
    (doc) => `---\n\nSource: ${markdownUrl(doc.page.file, site, prefix)}\n\n${pageMarkdown(doc, product).trimEnd()}`,
  );
  return `# ${product.name} documentation\n\n${pages.join('\n\n')}\n`;
}

/** rewrite makes the links of file, such as en/authoring/index.md, absolute and drops its code blocks' marks. */
function rewrite(source: string, file: string, product: Pick<LlmsProduct, 'site' | 'prefix' | 'repo'>): string {
  const edits: { start: number; end: number; text: string }[] = [];
  const visit = (node: any) => {
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (node.type === 'code' && start !== undefined && node.meta) {
      // Keep the fence and the language, as GitHub shows them.
      const line = source.slice(start, source.indexOf('\n', start));
      const fence = line.match(/^\s*(`{3,}|~{3,})\S*/);
      if (fence) edits.push({ start, end: start + line.length, text: fence[0] });
      return;
    }
    if ((node.type === 'link' || node.type === 'image' || node.type === 'definition') && start !== undefined) {
      const url = absolute(node.url, file, product);
      if (url !== node.url) {
        const text = source.slice(start, end);
        const at = text.lastIndexOf(node.url);
        if (at >= 0) edits.push({ start: start + at, end: start + at + node.url.length, text: url });
      }
    }
    node.children?.forEach(visit);
  };
  visit(fromMarkdown(source));
  let out = source;
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    out = out.slice(0, edit.start) + edit.text + out.slice(edit.end);
  }
  return out;
}

/** absolute turns a link in file, below docs/public/, into a URL. */
function absolute(href: string, from: string, product: Pick<LlmsProduct, 'site' | 'prefix' | 'repo'>): string {
  const site = (product.site ?? defaultSite).replace(/\/$/, '');
  const prefix = product.prefix ?? '';
  const repo = product.repo.replace(/\/$/, '');
  if (/^[a-z]+:|^#|^\/\//i.test(href)) return href;
  if (href.startsWith('/')) return `${site}${href}`;
  const [target, hash] = href.split('#');
  const file = resolve(`docs/public/${from}`, target);
  const anchor = hash ? `#${hash}` : '';
  if (file.startsWith('docs/public/en/') && file.endsWith('.md')) {
    return `${markdownUrl(file.slice('docs/public/en/'.length, -'.md'.length), site, prefix)}${anchor}`;
  }
  return `${repo}/blob/main/${file}${anchor}`;
}

/** resolve joins a relative path to the directory of the file at from. */
function resolve(from: string, relative: string): string {
  const parts = from.split('/').slice(0, -1);
  for (const part of relative.split('/')) {
    if (part === '..') parts.pop();
    else if (part !== '.' && part !== '') parts.push(part);
  }
  return parts.join('/');
}
