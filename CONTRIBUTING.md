# Contributing to TEDI Angular

Thanks for helping improve `@tedi-design-system/angular`. This page covers what is specific to this repository. The full process (component tiers, Definition of Done, Gitflow, release process) is in the [TEDI wiki](https://github.com/TEDI-Design-System/general/wiki).

Everyone taking part is expected to follow the [Code of Conduct](https://github.com/TEDI-Design-System/.github/blob/main/CODE_OF_CONDUCT.md).

## Reporting issues

- **Bugs:** open an issue and pick the template that matches the component tier (TEDI-READY or community).
- **New components and feature ideas:** propose them in [Discussions](https://github.com/TEDI-Design-System/general/discussions).
- **Design or UX problems:** report them in the [design](https://github.com/TEDI-Design-System/design/issues) repository.
- **Accessibility problems:** use the "Accessibility issue" template.
- **Security vulnerabilities:** do not open a public issue. Report privately via [Security → Report a vulnerability](https://github.com/TEDI-Design-System/angular/security/advisories/new) or email info@tedi.ee. See the [security policy](https://github.com/TEDI-Design-System/.github/blob/main/SECURITY.md).
- **Questions:** ask in the [TEDI Slack](https://join.slack.com/t/tedisystem/shared_invite/zt-3hd8tnjf7-Z1smXI~ns0p8E2cxoFUKbQ). See [Getting help](https://github.com/TEDI-Design-System/.github/blob/main/SUPPORT.md) for other channels.

## Making a change

1. Open an issue first and describe what you plan to do. New components start as a [Discussion](https://github.com/TEDI-Design-System/general/discussions), where the API can be agreed before an issue is created.
2. Branch off `rc` (fork the repository if you don't have push access). Name the branch `<type>/<issue number>-<short-description>`, for example `feat/123-add-tooltip`.
3. Write commits in the [commit convention](https://github.com/TEDI-Design-System/general/wiki/Commit-convention) format with the issue number in the header. Releases are generated from commit messages, and a `commit-msg` hook checks the format.
4. Open a pull request against `rc`. Add `Closes #<issue number>` to the description so the issue closes on merge.

Maintainers and fork contributors have slightly different steps for test environments. See [Contributor workflow](https://github.com/TEDI-Design-System/general/wiki/Contributor-workflow).

## Local setup

Requires Node.js 24 (see `.nvmrc`).

```bash
npm install
npm run start          # Storybook on http://localhost:6006
npm run lint           # stylelint + Angular ESLint, with --fix
npm run test           # Jest
npm run test:coverage  # Jest with coverage (80% threshold)
npm run build          # library build into dist/
```

On Windows, enable symlinks before cloning. `.claude/skills/` links to `.agents/skills/`, and
without symlinks Claude Code doesn't find the repository's skills. Turn on Developer Mode, then:

```bash
git clone -c core.symlinks=true <repo-url>
```

In an existing clone, run `git config core.symlinks true`, delete the files under
`.claude/skills/` and run `git checkout -- .claude/skills`.

Components live in two tiers: `src/tedi/` (TEDI-READY, must meet the [Definition of Done](https://github.com/TEDI-Design-System/general/wiki/Definition-of-Done)) and `src/community/` (looser requirements).

## Visual tests

Chromatic snapshots each component through one hidden `VisualTest` story, at mobile and desktop width (`VISUAL_TEST_VIEWPORTS`). The docs stories themselves are not snapshotted. When you add a story to a component that has `VisualTest`, add a block for it there too. The block reuses the docs story through `visualTest()` from `.storybook/visual-test-story`, so later changes to the story reach Chromatic. Don't copy the story's markup.

`npm run test` fails when a docs story has no block. A story that only demonstrates behaviour (form integration, a controlled-state demo) opts out with `parameters: { visualTest: false }`. The full rules are in section 9 of [stories.md](.agents/skills/contributing/references/stories.md).

Chromatic builds once a pull request is approved, and again on `rc` after the merge. A change with no visual effect (ARIA attributes, logic, tests only) does not need either build: label the pull request `skip-chromatic` before approving it. Both builds are then skipped. Running the Chromatic workflow by hand still builds.

## Accessibility check

Every pull request to `rc` or `main` runs an automated accessibility check (axe, through the Storybook test runner) on all `src/tedi/` stories. Violations in components the pull request changes fail the check. Violations elsewhere are reported as warnings.

To run it locally:

```bash
npx playwright install --with-deps chromium
STORYBOOK_EXCLUDE_COMMUNITY=true npm run build:sb:chromatic
npm run test-storybook:ci
```

This runs the raw tests, so every violation fails, including ones outside the components you changed. Only CI separates failures from warnings.

A story with a known, tracked accessibility issue can be marked with `parameters: { a11y: { test: "todo" } }` so it warns instead of failing. Link the tracking issue in a comment next to it.

The automated check catches only part of the problems. TEDI-READY components also need manual testing (keyboard, screen reader, zoom), as listed in the Definition of Done.

## Angular version support

The library supports the three latest Angular majors (see [Supported versions](https://github.com/TEDI-Design-System/general/wiki/Supported-versions) in the wiki). It is built and tested against the base version pinned in `devDependencies`, and the `compatibility` job in CI installs the built package into a fresh app for every supported major to verify it is consumable.

When a new Angular major is released (e.g. v23):

1. **`package.json`** and **`src/package.json`** (the published manifest, whose peer ranges consumers install against): add `|| ^23.0.0` to every Angular peer dependency, and add the `ngx-quill` major that supports Angular 23 to the `ngx-quill` peer (each `ngx-quill` major supports a single Angular major; check its `peerDependencies` on npm).
2. **`.github/workflows/angular-test-and-lint.yml`**: add `23` to the `angular-version` matrix in the `compatibility` job.
3. **`README.md`**: update the supported versions under _Getting Started_.

When an Angular major reaches end-of-life (e.g. v20):

1. **`package.json`** and **`src/package.json`**: remove `^20.0.0 ||` from every Angular peer dependency, and drop the `ngx-quill` majors that only support Angular 20 from the `ngx-quill` peer.
2. **`.github/workflows/angular-test-and-lint.yml`**: remove `20` from the `angular-version` matrix in the `compatibility` job.
3. Bump `devDependencies` to the new minimum supported Angular version, so the library is always built and developed against a supported release.
4. **`README.md`**: update the supported versions under _Getting Started_.

## AI tooling

The repository ships a `contributing` skill for AI coding agents, available as `/contributing`. It covers creating components, tests, lint, accessibility audits and stories.
