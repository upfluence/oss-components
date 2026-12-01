import { buildConfiguration } from '@upfluence/w-conf/prettier';

const config = buildConfiguration({
  sortImport: {
    packages: ['@upfluence/oss-components', 'test-app']
  }
});

const sortImports = config.overrides.find((override) =>
  override.options.plugins?.includes('@trivago/prettier-plugin-sort-imports')
);

// w-conf doesn't handle `.gts` yet: parse it with the template-tag plugin and keep sorting imports, which needs the
// sort plugin last. Move to w-conf with the 0.5 migration.
export default {
  ...config,
  overrides: [
    ...config.overrides,
    {
      files: '*.gts',
      options: {
        ...sortImports.options,
        plugins: ['prettier-plugin-ember-template-tag', '@trivago/prettier-plugin-sort-imports'],
        templateSingleQuote: false
      }
    }
  ]
};
