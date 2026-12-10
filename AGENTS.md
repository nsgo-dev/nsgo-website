# NSGo Website

The source of nsgo.dev, built with SolidJS, TanStack Start and UI SDK. Read [ARCHITECTURE.md](ARCHITECTURE.md) before coding.

## Principles

- Keep `source/src/kit/` free of product facts; a product's content goes in its `source/products/<id>/`, and its docs stay in its own repository.
- Add every interface word in all site languages in the same change.
- Never commit the generated `source/public/gallery/`, `source/public/live/`, `source/public/game/`, `source/.cache/` or `source/dist/`.

## Working with the user

- Confirm with the user before choosing an answer to an [open question](ARCHITECTURE.md#open-questions).
- Ask before changing dependencies, the settings' shape or the license.
- Commit and push only when asked. Changes to NSGo itself belong in the nsgo repository.

## Verification

Run the commands in [README Development](README.md#development); all must pass. After visual changes, look at the pages in a browser in light and dark and on a phone width.

## Documentation

- Update a document only when a fact its reader needs changes.
- Avoid secondary labels and descriptions that restate a heading or value; let the layout explain.
- Write only what code and comments cannot show: purpose, boundaries and reasons, not names, fields, defaults or step-by-step behavior.
- Keep each document within its budget; check its size after editing it and trim it before handing off when it is over.
- Record completed user-visible outcomes as one-clause bullets with references crediting each pull request's author, such as `(#12 by @alice)`, in a kebab-case fragment under `changelog.d/` headed by its Keep a Changelog type, never directly in `CHANGELOG.md`.
- Do not write roadmap files; track planned work in GitHub Issues.
- Repair documents you touch instead of only appending to them.
- Keep `README.md` and `docs/readme/README.zh-CN.md` equivalent; everything else, including code comments, is English.
- Keep documentation on the code branch and reconcile it during merges.
