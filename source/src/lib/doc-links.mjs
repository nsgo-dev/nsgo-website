// Rewrites the relative .md links between docs and community pages, which
// work on GitHub, into the site's URLs: `testing.md#run` on a Chinese doc
// becomes /zh/docs/testing/#run, under the product's prefix as
// /zh/media/docs/testing/#run, and `nsgo-0-5-0.md` in a community post
// becomes /community/nsgo-0-5-0/. A product's docs are the files below root,
// one folder per language; without root, a file's place in docs/public/ or
// docs/community/ tells which it is. Given repo, the address of root on
// GitHub, a link to any other file of the repository leads there. A Sätteri
// mdast plugin.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const LANG = '[a-z]{2}(?:-[a-z]{2})?';

export function docLinks({ base, root, prefix = '', repo }) {
  return (context) => {
    const file = (context.fileURL ? fileURLToPath(context.fileURL) : '').split(path.sep).join('/');
    // The file's place as public/<lang>/<id> or community/<lang>/<id>.
    let place;
    if (root) {
      const rel = path.relative(root, file).split(path.sep).join('/');
      if (!rel.startsWith('..')) place = `public/${rel}`;
    } else {
      place = file.match(new RegExp(`docs/((?:public|community)/${LANG}/.*\\.md)$`))?.[1];
    }
    const match = place?.match(new RegExp(`^(public|community)/(${LANG})/(.*)\\.md$`));
    if (!match) return null;
    const [, rootKind, lang, id] = match;
    return {
      name: 'nsgo-doc-links',
      link(node, ctx) {
        const href = node.url;
        if (/^[a-z]+:|^\/|^#/i.test(href)) return;
        const [target, hash] = href.split('#');
        if (!target) return;
        const resolved = path.posix.normalize(path.posix.join(rootKind, lang, path.posix.dirname(id), target));
        const dest = target.endsWith('.md') && resolved.match(new RegExp(`^(public|community)/(${LANG})/(.*)\\.md$`));
        if (!dest) {
          // Another file of the repository, shown on GitHub.
          if (repo && rootKind === 'public') {
            const file = path.posix.join(new URL(repo).pathname, lang, path.posix.dirname(id), target);
            ctx.setProperty(node, 'url', `${new URL(repo).origin}${file}${hash ? `#${hash}` : ''}`);
          }
          return;
        }
        const [, destKind, destLang, destId] = dest;
        const section = destKind === 'public' ? `${prefix}docs` : 'community';
        const page = destId === 'index' ? `${section}/` : `${section}/${destId.replace(/\/index$/, '')}/`;
        ctx.setProperty(node, 'url', `${base}${destLang === 'en' ? '' : `${destLang}/`}${page}${hash ? `#${hash}` : ''}`);
      },
      image(node, ctx) {
        const src = node.url;
        if (!src || /^[a-z]+:|^\/|^#/i.test(src)) return;
        if (!repo || rootKind !== 'public') return;
        const parsed = new URL(repo);
        const file = path.posix.join(parsed.pathname, lang, path.posix.dirname(id), src);
        const raw = file.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
        if (raw && parsed.hostname === 'github.com') {
          ctx.setProperty(node, 'url', `https://raw.githubusercontent.com/${raw[1]}/${raw[2]}/${raw[3]}`);
        } else {
          ctx.setProperty(node, 'url', `${parsed.origin}${file}`);
        }
      },
    };
  };
}
