import ember from 'eslint-plugin-ember/recommended';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import {
  buildConfiguration,
  DEFAULT_NODE_FILES,
  emberCompatibilityDisables,
  typescript
} from '@upfluence/w-conf/eslint';

// w-conf doesn't handle `.gts` yet: lint them like `.ts`, through ember-eslint-parser, with the same compatibility
// disables (this block comes after w-conf's). Move to w-conf with the 0.5 migration.
const gts = {
  name: 'oss-components/gts',
  files: ['**/*.gts'],
  extends: [
    ...tseslint.configs.recommended,
    { ...tseslint.configs.eslintRecommended, files: undefined },
    ember.configs.gts
  ],
  languageOptions: {
    parser: ember.parser,
    parserOptions: { ecmaVersion: 'latest', sourceType: 'module', extraFileExtensions: ['.gts'] },
    globals: globals.browser
  },
  rules: {
    ...typescript[0].rules,
    ...emberCompatibilityDisables,
    'ember/no-empty-glimmer-component-classes': 'off'
  }
};

export default defineConfig(
  ...buildConfiguration(
    {
      ignores: [
        '**/node_modules/**',
        '**/dist/**',
        '**/declarations/**',
        '**/coverage/**',
        '**/tmp/**',
        '**/storybook-static/**',
        '**/.node_modules.ember-try/**'
      ],
      testFiles: ['packages/test-app/tests/**/*-test.{js,ts}'],
      nodeFiles: [
        ...DEFAULT_NODE_FILES,
        '**/*.config.mjs',
        '**/.template-lintrc.js',
        '**/.storybook/main.mjs',
        'packages/*/config/**/*.js',
        'packages/*/ember-cli-build.js',
        'packages/*/testem.js',
        'packages/*/linters/**/*.js'
      ]
    },
    { files: ['**/*.mjs'], languageOptions: { sourceType: 'module' } },
    gts,
    {
      files: ['packages/oss-components/src/**/*.stories.{js,gts}'],
      rules: { 'ember/no-test-support-import': 'off' }
    },
    {
      name: 'oss-components/eslint-wave-2-pending',
      rules: {
        // TODO(eslint-wave-2): re-enable, 8 reports left (no autofix)
        'unicorn/prefer-early-return': 'off',
        // TODO(eslint-wave-2): re-enable, 1 report left (no autofix)
        eqeqeq: 'off',
        // TODO(eslint-wave-2): re-enable, 2 reports left (suggestions only, no autofix)
        'unicorn/prefer-array-flat-map': 'off',
        // TODO(eslint-wave-2): re-enable, 2 reports left (test-app has no engines, so Node 16 is assumed)
        'n/no-unsupported-features/node-builtins': 'off',
        // TODO(eslint-wave-2): re-enable, 184 reports left (renames, done on the review branch)
        'unicorn/name-replacements': 'off'
      }
    }
  )
);
