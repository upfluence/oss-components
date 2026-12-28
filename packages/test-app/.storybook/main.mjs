import { locateEmbroiderWorkingDir } from '@embroider/core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import remarkGfm from 'remark-gfm';

import { assetMap } from '@upfluence/oss-components/build/vite-asset-map.mjs';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const appHeadContent = [
  '<meta name="upfluence:asset-map" content="__UPFLUENCE_ASSET_MAP__" />',
  '<link rel="stylesheet" href="/@embroider/virtual/vendor.css" />',
  '<link rel="stylesheet" href="https://uweb.s3.us-east-1.amazonaws.com/fa-current/css/all.min.css" />',
  '<link rel="stylesheet" href="/app/styles/app.less" />',
  '<script src="/@embroider/virtual/vendor.js"></script>',
  '</head>'
].join('');

// ember-storybook drops Embroider's content-for plugin, so the preview gets the app's head here: the config the app
// reads at boot, the asset map, and Embroider's vendor and app assets. As a `pre` hook, `vite build` bundles them.
function appHead() {
  return {
    name: 'test-app:head',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const contentFor = JSON.parse(
          fs.readFileSync(path.join(locateEmbroiderWorkingDir(appRoot), 'content-for.json'), 'utf8')
        );
        return html.replace('</head>', `${contentFor['/index.html'].head}${appHeadContent}`);
      }
    }
  };
}

// The stories colocated in the addon import `storybook/test`. Under Embroider an addon may only import its dependencies
// and peerDependencies, so the import is resolved here, from the test-app. A `resolve.alias` would cover the build but
// not Vite's dependency scan.
function storybookTestFromTestApp() {
  const file = fileURLToPath(import.meta.resolve('storybook/test'));

  return {
    name: 'test-app:storybook-test',
    enforce: 'pre',
    resolveId: (source) => (source === 'storybook/test' ? file : null)
  };
}

// Babel compiles the stories' `hbs` templates to Glimmer's wire format, which drops their text. Keep it, keyed by the
// compiled template, so the preview can show each story's code.
function storyHbsSource() {
  return {
    name: 'test-app:story-hbs-source',
    enforce: 'pre',
    transform(code, id) {
      if (!/\.stories\.(?:g?js|gts)$/.test(id.split('?')[0]) || !code.includes('hbs`')) return null;

      const wrapped = code.replaceAll(
        /\bhbs`([^`]*)`/g,
        (template, text) => `__hbsSource(${template}, ${JSON.stringify(text)})`
      );

      return `${wrapped}
function __hbsSource(template, source) {
  (globalThis.__storyHbsSources ??= new WeakMap()).set(template, source);
  return template;
}
`;
    }
  };
}

// ember-storybook 0.7.0 keys the stories outside this project as `./../…` where Storybook says `../…`, so their docs pages
// can't find the component's signature. Remove once fixed upstream.
function storyDataPaths() {
  return {
    name: 'test-app:story-data-paths',
    transform: (code, id) => (id === '\0virtual:ember-storybook' ? code.replaceAll('"./../', '"../') : null)
  };
}

export default {
  framework: 'ember-storybook',

  stories: [
    '../stories/**/*.mdx',
    '../stories/**/*.stories.@(js|ts)',
    '../../oss-components/src/**/*.stories.@(js|ts|gjs|gts)'
  ],

  addons: [
    '@storybook/addon-links',
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } }
    },
    '@storybook/addon-designs'
  ],

  staticDirs: [{ from: '../../oss-components/dist/tokens.json', to: '/tokens.json' }],

  viteFinal: async (config) => {
    const { mergeConfig } = await import('vite');
    const resolveStorybookTest = storybookTestFromTestApp();

    return mergeConfig(
      {
        ...config,
        plugins: [
          resolveStorybookTest,
          storyHbsSource(),
          storyDataPaths(),
          // Storybook builds with a relative base, so the same build works from any folder (`/v5.2/`, PR previews).
          ...config.plugins
            .flat(Infinity)
            .map((p) => (p?.name === 'upfluence-asset-map' ? assetMap({ relativeBase: true }) : p))
        ]
      },
      { optimizeDeps: { rolldownOptions: { plugins: [resolveStorybookTest] } }, plugins: [appHead()] }
    );
  }
};
