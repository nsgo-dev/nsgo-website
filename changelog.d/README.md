# Changelog fragments

Each change a visitor of the site can notice adds one kebab-case Markdown file here, such as `community-rss-feeds.md`, instead of editing `CHANGELOG.md`.

```markdown
### Added

- Add RSS feeds for community posts. (#12 by @alice)
```

- Use only `###` headings of Keep a Changelog types: `Added`, `Changed`, `Deprecated`, `Removed`, `Fixed`, `Security`.
- Write one short clause per bullet, starting with a verb, and credit each pull request's author.
- Leave out refactors, tests, CI, tooling and docs-only changes.

A release folds these files into `CHANGELOG.md` and deletes them.
