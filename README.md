<div align="center">
  <img src=".github/assets/logo.svg" width="96" height="96" alt="">
  <h1>@upfluence/oss-components</h1>
  <p>Shared branded Ember components, helpers, modifiers, services, translations, and LESS styles.</p>

[![ci](https://github.com/upfluence/oss-components/actions/workflows/ci.yml/badge.svg)](https://github.com/upfluence/oss-components/actions/workflows/ci.yml)
[![Coverage](https://sonarqube.upfluence.co/api/project_badges/measure?project=oss-components&metric=coverage&token=sqb_aca5da52bb5343d80618b453f40f77c534a000fa)](https://sonarqube.upfluence.co/dashboard?id=oss-components)
[![Maintainability Rating](https://sonarqube.upfluence.co/api/project_badges/measure?project=oss-components&metric=sqale_rating&token=sqb_aca5da52bb5343d80618b453f40f77c534a000fa)](https://sonarqube.upfluence.co/dashboard?id=oss-components)
[![Quality Gate Status](https://sonarqube.upfluence.co/api/project_badges/measure?project=oss-components&metric=alert_status&token=sqb_aca5da52bb5343d80618b453f40f77c534a000fa)](https://sonarqube.upfluence.co/dashboard?id=oss-components)
[![Code Smells](https://sonarqube.upfluence.co/api/project_badges/measure?project=oss-components&metric=code_smells&token=sqb_aca5da52bb5343d80618b453f40f77c534a000fa)](https://sonarqube.upfluence.co/dashboard?id=oss-components)

[Compatibility](#compatibility) •
[Installation and styles](#installation-and-styles) •
[Development](#development) •
[Packaging and release](#packaging-and-release) •
[Storybook docs](#storybook-docs)

</div>

## Compatibility

- Ember.js v6.12 or above; classic apps also require ember-auto-import 2 and Webpack 5.
- Node.js v24 or above
- pnpm 10

Required peer dependencies: `ember-source` `^6.12.0`, `@glimmer/component` `^1.1.2 || ^2.0.0`, `@glimmer/tracking` `^1.1.2` and `ember-intl` `^6.4.0`.

Apps on Ember.js below 6.12 should stay on `3.x`.

## Installation and styles

Install `@upfluence/oss-components`. Import the umbrella stylesheet before application overrides:

```less
@import '@upfluence/oss-components/styles/oss-components.less';
```

The OSS styles import Bootstrap 3's LESS by bare name (`bootstrap/less/…`). Add `ossLessPaths()` to the app's LESS paths: pnpm keeps a package's dependencies next to it, not inside it, so the helper resolves Bootstrap from OSS's own location.

Classic apps (`ember-cli-build.js`):

```js
const { ossLessPaths } = require('@upfluence/oss-components/build/less-paths.cjs');

let app = new EmberApp(defaults, {
  lessOptions: {
    paths: [...ossLessPaths(), 'node_modules']
  }
});
```

Vite apps (`vite.config.mjs`), where Less 4 also needs Less 3 math:

```js
import { ossLessPaths } from '@upfluence/oss-components/build/less-paths.cjs';

export default defineConfig({
  css: {
    preprocessorOptions: {
      less: { math: 'always', paths: ossLessPaths() }
    }
  }
});
```

The entire LESS hierarchy, including variables and mixins, ships as raw LESS in `styles/` at the package root, next to `dist/` rather than inside it. `styles/oss-components.less` stays the complete stylesheet and the supported import, compiled by the consuming application. Component-level styles only cover rules that aren't in it: they're compiled into the addon's JavaScript and injected at runtime, with no setup on the consumer side.

FontAwesome is owned by the consuming app: install your licensed FontAwesome package, include its CSS before OSS styles, and serve its matching webfonts. OSS does not install or copy FontAwesome. The workspace test app demonstrates this integration.

### Breaking migration changes

- Change `/app/styles/...` imports to `/styles/...`.
- `styles/oss-components.less` no longer inlines FontAwesome Pro. Load your licensed FontAwesome CSS before the OSS styles and serve its webfonts (see [Installation and styles](#installation-and-styles)).
- Change `@upfluence/oss-components/addon/...` imports to canonical `@upfluence/oss-components/...` imports.
- Remove TypeScript `paths` mappings to this package's old `addon` and `addon-test-support` directories. Public exports resolve generated declarations directly.
- Import helpers from `/test-support` or its documented subpaths. Test consumers provide QUnit, qunit-dom, Sinon, and Ember test helpers.
- `@glimmer/component`, `@glimmer/tracking` and `ember-intl` are peer dependencies: the app owns the single copy of each. OSS no longer brings its own, which broke apps on `@glimmer/component` 2. Declare them in your app if it doesn't already.
- Sanitize HTML with `sanitizeHtml` from `@upfluence/oss-components/utils/sanitize-config` rather than importing `dompurify` yourself. OSS adds its hooks (safe `target="_blank"` links, no `url()` in `style`) to its own DOMPurify copy, and an app's `dompurify` import resolves to a different one under ember-auto-import, so those hooks no longer apply to it.
- `/test-support` imports `sinon`, an optional peer that now requires 15.2.0 or later: older releases point bundlers at Sinon's Node build, which fails under Vite and webpack 5. Add a compatible `sinon` to your devDependencies, since package managers don't install optional peers.
- The consumer app namespace re-exports OSS components, helpers, modifiers, services, and instance-initializers, default exports only. Import utils and named helper exports (such as `formatMoneyHelper`) from `@upfluence/oss-components/...`, not from your app's `utils/` or `helpers/`.
- `components/o-s-s/private/base-modal` and `modifiers/install-scroll-reached-modifier` are internal and no longer importable.
- `OSS::Icon` no longer maps enum names to icons: pass the FontAwesome class (`fa-laptop-code`, not `LaptopCode`). `components/o-s-s/iconName.enum` is removed.

### Consumer-owned asset maps

Follow [Consumer-owned asset maps](docs/asset-map.md). The consuming app explicitly calls `injectAssetMap` from `@upfluence/oss-components/build/classic-asset-map.cjs` (classic builds) or adds the `assetMap` plugin from `@upfluence/oss-components/build/vite-asset-map.mjs` (Vite builds); addon hooks do not activate either. Remove competing ember-cli-ifa registrations when adopting this adapter.

### Glint template registry

`.gts` and `.gjs` files import OSS components, helpers and modifiers directly, with no setup. `.hbs` templates checked by Glint 1 (`ember-loose` environment) resolve them by name through Glint's registry: extend the one OSS generates rather than declaring OSS entries yourself.

```ts
import type OSSComponentsRegistry from '@upfluence/oss-components/template-registry';

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry extends OSSComponentsRegistry {}
}
```

It lists every component, helper and modifier the app namespace re-exports: components as both `OSS::Button` and `o-s-s/button`, helpers and modifiers by their dashed name. Drop your own OSS entries when you adopt it: an entry declared in your `Registry` silently wins over the generated one, so a leftover copy keeps its stale types. To override an entry on purpose, extend `Omit<OSSComponentsRegistry, 'enable-tooltip'>` and declare yours. Components still written in JavaScript accept no arguments until they're converted to TypeScript with a signature. Glint 2 doesn't check `.hbs` templates, so the registry only matters while an app runs Glint 1 on them.

## Patterns

Patterns attach a UX behavior to an existing action, such as asking for confirmation before running it. Import them from `@upfluence/oss-components/patterns/...` and see the [Patterns docs in Storybook](https://storybook.upfluence.co/?path=/docs/patterns-confirmation--docs) (source in [`packages/test-app/stories/patterns`](packages/test-app/stories/patterns)).

## Development

This is a pnpm workspace with the published addon in `packages/oss-components` and its demo, tests, and Storybook in `packages/test-app`.

Component stories stay colocated with their implementations in the addon's `src/components` directory. Storybook discovers them from the test app alongside the general guides in `packages/test-app/stories`; addon imports inside stories use the compiled package's public paths. Stories are excluded from runtime entrypoints, declaration generation, and the published package.

```sh
pnpm install
pnpm build
pnpm start
```

`pnpm start` runs Rollup watch and Ember serve through pnpm's native parallel runner. `pnpm storybook` builds the addon and test app before opening Storybook on port 6006. `pnpm build-storybook` produces `packages/test-app/storybook-static`.

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm test:coverage
pnpm test:ember-compatibility
pnpm --filter @upfluence/oss-components build:analyze
```

Git hooks remain opt-in through `make enable_pre_hook`. No install or default Make target installs them.

### Component styles

Components can import their own styles for rules that aren't in the global bundle, such as a new component's. Rollup compiles the LESS with `rollup-plugin-styles` (the same setup as hypermarket), inlines the CSS into the component's JavaScript, and appends it to `<head>` the first time the module loads.

```ts
// src/components/o-s-s/pill.ts
import './pill.less';
```

- Put the `.less` next to the component and import it from its `.ts` or `.js`. A template-only component needs a backing module to hold the import.
- Use the `var(--…)` tokens for values.
- `styles/oss-components.less` stays complete: never move or copy rules from `styles/` into a component's `.less`. Component styles are for new styles only.
- `url()` is not processed: reference assets by their public path (`/@upfluence/oss-components/assets/…`).
- Injected `<style>` tags come after the app's CSS, so a component rule beats an app override of equal specificity. Keep selectors low-specificity.

### Generators

Run these commands from the workspace root:

```sh
pnpm generate component o-s-s/example-card
pnpm generate helper format-example
pnpm generate modifier track-example --blueprint function
pnpm generate service example
pnpm generate util example
pnpm destroy component o-s-s/example-card --dry-run
```

Add `--dry-run` to either command to preview the file paths. Components get paired `.ts` and `.hbs` files and a colocated story. Rendering tests go in the test app's `tests/integration` directory. Services and utilities get unit tests. Helpers and modifiers default to classes and accept `--blueprint function`.

Rollup discovers the generated modules and adds them to the [Glint template registry](#glint-template-registry). Wildcard exports provide the compiled JavaScript and declarations under the canonical package paths. The pnpm lockfile pins the generator branch's resolved commit. Run `pnpm -w update @upfluence/ember-blueprints` to pick up a newer commit from that branch.

## Packaging and release

`prepack` builds JavaScript and declarations. Verify with `npm pack --dry-run` from `packages/oss-components`. Runtime exports, styles, public assets, translations, the asset-map build adapters (the classic wrapper and the Vite plugin), the Glint template registry, and the template lint plugin are included; stories and test-app files are excluded.

Release versioning uses root `pnpm exec release-it major`; tagged CI publishes from the addon package to GitHub Packages after checks and both Ember scenarios pass. Use `pnpm exec release-it major --dry-run --ci` to inspect the release workflow. The migration itself does not publish or change versions.

Use a packed package or verified local links for consumer validation. Do not commit machine-local links or restore old stylesheet paths as compatibility shims.

## Storybook docs

[storybook.upfluence.co](https://storybook.upfluence.co) serves one folder per minor, starting with 5.x, and keeps the last 10. A stable tag deploys its Storybook to `v<major>.<minor>/` when it is the newest patch of its minor (`scripts/storybook-deploy-target.mjs`); prereleases don't deploy. The same run rebuilds the root (`scripts/storybook-site-root.mjs`): `/` redirects to the latest version and `/v<major>/` to the newest one of that major, keeping the story, and `/versions.json` feeds the version switcher in the toolbar. A link to a version that left the site lands on the newest one of its major.

PR previews follow the apps' convention: add the `actions/fe-deploy-preview` label to a PR from this repository, and its Storybook is deployed to `/pr-preview/pr-<number>/` and the label is removed. Its status and link show in the PR description's "🚀 Preview deployments" block, like the apps' out-of-tree previews. Re-add the label to refresh the preview after new pushes. Closing the PR removes the preview.

The same build is served from every folder: Storybook builds with a relative base, and `assetMap({ relativeBase: true })` rewrites the stable `/@upfluence/…` and `/assets/…` URLs in Less, components and stories to document-relative hashed copies. A URL assembled at runtime still goes through the `asset-map` helper or service.

The docs, preview and rotation workflows push to `gh-pages` with `PAT_TOKEN`, the `upfluence-bot` account's token. A ruleset restricts updates and deletions of `gh-pages` to that account and repository admins: a push with `GITHUB_TOKEN` is refused, so a tag cut from a commit older than this setup, whose CI replaced the whole branch, fails instead of wiping the site.
