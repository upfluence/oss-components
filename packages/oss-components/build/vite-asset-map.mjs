import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

import MagicString from 'magic-string';

import assetMapHTML from './asset-map-html.cjs';

const { PREFIX, injectManifest } = assetMapHTML;

const DEFAULT_EXTENSIONS = ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp', 'avif', 'ico'];
const SKIPPED_MODULES = /\.(?:css|less|sass|scss|styl|html)(?:$|\?)/;

function isAbsoluteURL(url) {
  return /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(url);
}

function prefixFor(base, relativeBase) {
  if (isAbsoluteURL(base)) return { prepend: base, rootURL: '/' };
  if (base.startsWith('/')) return { prepend: '', rootURL: base };
  if (relativeBase) return { prepend: '', rootURL: './' };
  throw new Error(
    `${PREFIX} Set Vite's base to an absolute path or URL; a relative base ("${base}") breaks nested routes.`
  );
}

function hashedFileName(fileName, source) {
  const hash = createHash('sha256').update(source).digest('hex').slice(0, 16);
  const extension = path.posix.extname(fileName);
  return `${fileName.slice(0, fileName.length - extension.length)}-${hash}${extension}`;
}

function publicFiles(directory, relative = '') {
  return fs.readdirSync(path.join(directory, relative)).flatMap((entry) => {
    const file = path.posix.join(relative, entry);
    return fs.statSync(path.join(directory, file)).isDirectory() ? publicFiles(directory, file) : [file];
  });
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// The addon public assets @embroider/vite copies to the output, read the same way it does.
function addonPublicFiles(root) {
  const require = createRequire(path.join(root, 'package.json'));
  let core;
  try {
    core = require('@embroider/core');
  } catch {
    return [];
  }
  if (typeof core.ResolverLoader !== 'function') {
    throw new Error(`${PREFIX} @embroider/core no longer exports ResolverLoader, addon public assets can't be listed.`);
  }

  let resolver;
  try {
    resolver = new core.ResolverLoader(root).resolver;
  } catch (error) {
    throw new Error(`${PREFIX} Can't read Embroider's resolver config to list addon public assets.`, { cause: error });
  }
  return resolver.options.engines.flatMap((engine) =>
    engine.activeAddons.flatMap((addon) => {
      const pkg = resolver.packageCache.ownerOfFile(addon.root);
      if (!pkg?.isV2Addon()) return [];
      return Object.entries(pkg.meta['public-assets'] ?? {}).map(([file, url]) => [
        path.posix.resolve('/', url).slice(1),
        path.join(pkg.root, file)
      ]);
    })
  );
}

function lessPublicURLs(lookup) {
  return {
    install(less, pluginManager) {
      pluginManager.addVisitor({
        isReplacing: true,
        run(root) {
          return new less.visitors.Visitor(this).visit(root);
        },
        visitUrl(node) {
          const file = typeof node.value?.value === 'string' && lookup(node.value.value);
          if (file) node.value.value = file + (node.value.value.match(/[?#].*$/)?.[0] ?? '');
          return node;
        }
      });
    }
  };
}

/**
 * Fills the `upfluence:asset-map` meta of every HTML entry with the consumer's asset manifest.
 *
 * - `vite` (dev server): an empty, disabled map rooted at Vite's `base`.
 * - `vite build`: app `public/` files and addon public assets matching `extensions` get a content-hashed copy
 *   next to their stable one, and the map points each logical name to its hashed copy. An absolute `base`
 *   (CDN) becomes the manifest's `prepend`. Stable root-relative URLs to those files in JS and templates are
 *   rewritten to the hashed copies, and `url()`s in Less to any public file are handed to Vite, which hashes them
 *   and serves them from `base`, as broccoli-asset-rev does in classic builds.
 * - `relativeBase: true` accepts a relative `base` (Storybook) and resolves everything relative to the document.
 *
 * @param {{ extensions?: string[], relativeBase?: boolean }} [options]
 * @returns {import('vite').Plugin}
 */
export function assetMap({ extensions = DEFAULT_EXTENSIONS, relativeBase = false } = {}) {
  const fingerprinted = new Set(extensions.map((extension) => extension.replace(/^\./, '').toLowerCase()));
  const matches = (file) => fingerprinted.has(path.posix.extname(file).slice(1).toLowerCase());
  let config;
  let hashed;
  let stableFiles = new Map();
  let fingerprintedNames = new Map();
  let stableURLs;

  function hashedName(logical) {
    if (!fingerprintedNames.has(logical)) {
      fingerprintedNames.set(logical, hashedFileName(logical, fs.readFileSync(stableFiles.get(logical))));
    }
    return fingerprintedNames.get(logical);
  }

  function builtURL(logical) {
    const { prepend, rootURL } = prefixFor(config.base, relativeBase);
    return `${(prepend || rootURL).replace(/\/+$/, '')}/${hashedName(logical)}`;
  }

  function hashedAssets(bundle) {
    if (hashed) return hashed;
    const sources = new Map();
    for (const output of Object.values(bundle)) {
      if (output.type === 'asset' && !output.originalFileNames?.length && matches(output.fileName)) {
        sources.set(output.fileName, output.source);
      }
    }
    for (const logical of stableFiles.keys()) {
      if (matches(logical)) sources.set(logical, fs.readFileSync(stableFiles.get(logical)));
    }
    hashed = [...sources].map(([logical, source]) => ({ logical, fileName: hashedFileName(logical, source), source }));
    return hashed;
  }

  return {
    name: 'upfluence-asset-map',

    config(_config, { command }) {
      if (command !== 'build') return;
      const lookup = (url) => stableFiles.get(url.split(/[?#]/)[0].replace(/^\//, '')) ?? null;
      return {
        css: {
          preprocessorOptions: { less: { plugins: [lessPublicURLs((url) => url.startsWith('/') && lookup(url))] } }
        }
      };
    },

    configResolved(resolved) {
      config = resolved;
      if (config.command === 'build') prefixFor(config.base, relativeBase);
    },

    buildStart() {
      if (config.command !== 'build') return;
      stableFiles = new Map(addonPublicFiles(config.root));
      if (config.build.copyPublicDir !== false && config.publicDir && fs.existsSync(config.publicDir)) {
        for (const file of publicFiles(config.publicDir)) stableFiles.set(file, path.join(config.publicDir, file));
      }
      fingerprintedNames = new Map();
      const urls = [...stableFiles.keys()].filter(matches).sort((a, b) => b.length - a.length);
      stableURLs = urls.length
        ? new RegExp(`(?<=["'\`(])/(${urls.map(escapeRegExp).join('|')})(?![\\w./-])`, 'g')
        : null;
    },

    transform: {
      order: 'post',
      handler(code, id) {
        if (config.command !== 'build' || !stableURLs || SKIPPED_MODULES.test(id)) return;
        stableURLs.lastIndex = 0;
        if (!stableURLs.test(code)) return;
        stableURLs.lastIndex = 0;

        const output = new MagicString(code);
        for (const match of code.matchAll(stableURLs)) {
          output.overwrite(match.index, match.index + match[0].length, builtURL(match[1]));
        }
        return { code: output.toString(), map: output.generateMap({ hires: 'boundary', source: id }) };
      }
    },

    renderStart() {
      hashed = undefined;
    },

    generateBundle(_options, bundle) {
      for (const { fileName, source } of hashedAssets(bundle)) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },

    transformIndexHtml: {
      order: 'post',
      handler(html, { path: htmlPath, bundle }) {
        const manifest =
          config.command === 'build'
            ? {
                assets: Object.fromEntries(hashedAssets(bundle).map(({ logical, fileName }) => [logical, fileName])),
                ...prefixFor(config.base, relativeBase),
                enabled: true
              }
            : { assets: {}, prepend: '', rootURL: config.base, enabled: false };
        return injectManifest(html, manifest, htmlPath.replace(/^\/+/, ''));
      }
    }
  };
}
