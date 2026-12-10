# Consumer-owned asset maps

OSS provides an `asset-map` service/helper implementation through its v2 `app-js` registrations, plus two explicitly imported build utilities: a classic (Broccoli) wrapper and a Vite plugin. No build integration is activated by OSS addon hooks.

## Ownership

- The consuming app builds and fingerprints its complete asset output, including assets supplied by addons.
- `injectAssetMap` (classic) wraps that final build tree, or the `assetMap` Vite plugin hooks into the consumer's Vite build, and injects the consumer's completed manifest into its HTML.
- OSS publishes runtime code, not a manifest or environment-specific URLs.
- OSS's `app-js` service and helper mappings register the implementation in the consumer, including the test app. Each service instance owns its URL table.

## Classic app setup

In the consuming app's `ember-cli-build.js`:

```js
const { injectAssetMap } = require('@upfluence/oss-components/build/classic-asset-map.cjs');

// Inside the existing EmberApp configuration:
fingerprint: {
  generateAssetMap: true,
  assetMapPath: 'assets/upfluence-asset-map.json',
  // Keep the consumer's existing enabled, prepend, and extensions settings.
}

// Instead of returning app.toTree() directly:
return injectAssetMap(app.toTree(), {
  fingerprint: app.options.fingerprint,
  rootURL: app.project.config(app.env).rootURL
});
```

The utility runs on the Node versions listed in this package's `engines` (20, 22 and 24). An explicit manifest path avoids ambiguity between broccoli-asset-rev's fingerprinting passes. Default fingerprinted asset-map filenames are also supported: the final manifest is identified through references to earlier manifests, not directory order.

Add this marker to `app/index.html` and `tests/index.html`:

```html
<meta name="upfluence:asset-map" content="__UPFLUENCE_ASSET_MAP__" />
```

No consumer-local service/helper re-exports are needed: OSS supplies them through v2 `app-js` mappings. Resolution and manifest validation live alongside the service in `packages/oss-components/src/services/asset-map.ts`.

Remove `ember-cli-ifa` and its `ifa` environment configuration in the same consumer change. Existing template helpers and `assetMap.resolve(path)` calls stay unchanged.

The wrapper rejects an IFA meta tag, including one injected by an active transitive dependency. Missing/invalid production manifests, ambiguous manifests, or missing HTML markers fail the build. Development builds with fingerprinting disabled receive an empty map and the consumer's rootURL; no production CDN prefix is applied.

## Vite app setup

Apps built with `@embroider/vite` (`compatBuild(app, buildOnce)` in `ember-cli-build.js`) can't use the classic wrapper: Vite, not Broccoli, emits the final HTML and assets. They add the plugin to `vite.config.mjs` instead:

```js
import { assetMap } from '@upfluence/oss-components/build/vite-asset-map.mjs';

export default defineConfig({
  // The CDN goes in Vite's base; asset-map reads its prefix from there.
  base: process.env.CDN_URL || '/',
  plugins: [classicEmberSupport(), ember(), assetMap() /* , babel(...) */]
});
```

Keep `ember-cli-build.js` returning `compatBuild(app, buildOnce)` without `injectAssetMap`. The EmberApp `fingerprint` options and `autoImport.publicAssetURL` no longer apply under Vite. Keep the same `<meta name="upfluence:asset-map" content="__UPFLUENCE_ASSET_MAP__" />` marker in the root `index.html` and in `tests/index.html`. Tested with Vite 8. The workspace test app uses this setup (`packages/test-app/vite.config.mjs`). Its Storybook swaps in `assetMap({ relativeBase: true })`, because Storybook builds with a relative base so one build can be served from any folder.

**Prefix.** Vite's `base` is the single source for the asset-map prefix, so asset-map URLs stay in step with the JS/CSS URLs Vite writes:

| `base`                                        | `prepend` | `rootURL` |
| --------------------------------------------- | --------- | --------- |
| Absolute URL (`https://cdn.example.com/app/`) | `base`    | `/`       |
| Path (`/`, `/plugin/`)                        | `''`      | `base`    |
| Relative (`''`, `./`)                         | rejected  | rejected  |
| Relative, with `relativeBase: true`           | `''`      | `./`      |

A relative base produces document-relative URLs, which break on nested routes, so `vite build` fails on it. `relativeBase: true` accepts it for hosts that never change the document path, such as Storybook's preview iframe.

**Dev server (`vite`).** Every HTML page gets an empty, disabled map (`{ assets: {}, prepend: '', rootURL: base, enabled: false }`): Vite serves `public/` and `@embroider/vite` serves addon public assets at stable paths under `base`, so every name resolves to `base` + logical path without warnings.

**`vite build`.** Vite copies `public/` verbatim and `@embroider/vite` emits addon public assets under their stable public path (`@upfluence/oss-components/assets/...`), so neither is fingerprinted by Vite. To keep classic cache-busting, the plugin:

- picks app `public/` files and addon public assets whose extension is in `extensions` (default `png`, `jpg`, `jpeg`, `gif`, `svg`, `webp`, `avif`, `ico`; override with `assetMap({ extensions: [...] })`);
- emits a content-hashed copy next to each one, keeping the directory layout (`assets/images/logo.svg` → `assets/images/logo-<16 hex>.svg`);
- maps each logical name to its hashed copy (`enabled: true`);
- rewrites stable root-relative URLs to those files in JS and templates (`"/assets/images/logo.svg"`, `"/@upfluence/oss-components/assets/images/…"`) to the hashed copy, with the map's prefix;
- hands `url()`s to any public file in Less (images and fonts alike) to Vite, which hashes them and serves them from `base`.

So code keeps the stable URLs it uses on classic builds, where broccoli-asset-rev does the same job, and the `asset-map` helper or service is only needed for paths built at runtime. Bare logical names (`"assets/images/logo.svg"`, the helper's input) are left alone. Plain `.css` files are not rewritten: there, Vite only prefixes `url()`s to the app's own `public/` files with `base`, without a hash, and leaves addon URLs as written. Addon public assets come from Embroider's resolver, the same list `@embroider/vite` copies to the output.

This applies to every `vite build`, test builds (`vite build --mode development`) included: a test that compares a rendered URL with a stable path written in the same module still passes, since both strings are rewritten. The stable copies stay in the output for references the plugin doesn't see, like favicons in HTML. Assets Vite already fingerprints from module imports (`import url from './logo.svg'`) are not in the map; the importing module already has their URL. A public file whose extension isn't listed resolves to its stable path and warns as a missing entry in development-mode builds.

**Failures.** The Vite plugin shares the classic wrapper's HTML checks, in the dev server and in `vite build`: an `ember-cli-ifa:assetMap` meta (including one injected through `content-for`) fails, and every HTML entry must contain the placeholder exactly once.

## Resolution contract

- Logical names resolve to manifest output paths with the consumer's CDN prepend, or its rootURL when no prepend exists.
- Leading slashes on logical names are normalized.
- Already resolved URLs, external URLs, protocol-relative URLs, and data/blob URLs pass through.
- Empty helper input produces no URL.
- Missing entries fall back to the prefixed logical path and warn once per key per URL-table instance in development builds when fingerprinting is enabled.
- Reconfiguring a service with `configure(manifest)` updates consumers through tracked state.

Browser instances read the owning page's meta tag when instantiated. Non-browser integrations must supply a manifest through `configure()` before resolving any paths; this is not a complete FastBoot integration.

## Pilot and release sequencing

Only plugin-web is migrated in this pilot. Its installed OSS package must be replaced with this local implementation (or a newly published version) before the pilot can build. The existing registry version 3.99.9 does not contain the new build utility. Do not commit machine-local linking overrides.

For local integration, install a packed addon or verify a local link points to `packages/oss-components` and that `dist` exists. Do not commit local overrides. Reinstalling dependencies can replace local links. Before deploying, publish the updated OSS package and update plugin-web to that release; no release version was chosen in this change.

Adopting this OSS change is a dependency-contract change: its app re-exports register the owned adapter automatically, so every adopting consumer must remove IFA and configure the wrapper together. Unmigrated apps should stay on the older OSS release until migrated; adding IFA directly would create competing registrations. This pilot does not edit those other apps.

The OSS v2 package preserves the Node utility as an explicit package export, runtime modules as ordinary exports, and consumer registrations through `app-js` mappings. Classic consumers can keep using the wrapper; Vite consumers use the `assetMap` plugin (see [Vite app setup](#vite-app-setup)), which produces the same manifest shape without broccoli-asset-rev.

## Validation

```sh
pnpm test:asset-map-build
pnpm typecheck
pnpm build && pnpm --filter test-app test:ember --filter='asset-map' --launch=Chrome
```

Build tests exercise real broccoli-asset-rev output with app-owned and namespaced addon-owned assets, CDN prepend, hashed/default/custom manifests, disabled fingerprinting, repeated builds, and error paths. Vite tests run real Vite 8 builds and dev servers: app `public/` and addon public assets (emitted the way `@embroider/vite` does), Vite-imported assets left out, CDN `base`, the `extensions` option, stable URLs rewritten in modules and Less, rebuilds, and the same error paths plus relative bases. Ember tests cover the service, independent instances, helper output, and reactive configuration.

Before accepting the plugin-web pilot, run its development and production builds with the local/new OSS package, then check dynamically selected login images, branding logos, locked-state illustrations, profile empty-state images, and OSS upload/social badges. Verify CDN URLs point to actual emitted files.

In plugin-web, run the consumer browser test both normally and with fingerprinting enabled in the test environment:

```sh
pnpm exec ember test --filter='asset-map consumer' --launch=Chrome --test-port=0
CDN_URL=/ pnpm exec ember test --filter='asset-map consumer' --launch=Chrome --test-port=0
```

Build production separately with the intended CDN prefix. Using `--environment=production` for this isolated test also activates the app's normal production autoboot configuration; it is not the same as enabling fingerprinting in the test environment.
