# Handlebars Rules

For additional linting, this project defines a set of custom linting rules that allow us to enforce our Design System
better.

## Installation

In your project's `.template-lintrc.js` configuration, you can add this plugin and enable its rules:

```javascript
'use strict';

module.exports = {
  extends: 'octane',

  plugins: ['@upfluence/oss-components/linters/handlebars'],

  rules: {
    'u-template-lint/no-bare-button': 'error'
  }
};
```

## Recommended configuration

The plugin also ships a `u-template-lint:recommended` configuration, on top of ember-template-lint's `recommended`. It
turns on `no-bare-strings`, so every text shown to users goes through a translation key.

```javascript
'use strict';

module.exports = {
  plugins: ['@upfluence/oss-components/linters/handlebars'],
  extends: 'u-template-lint:recommended'
};
```

Before generating todos, create the `.lint-todorc.js` configuration shown below to disable decay. Then record existing
bare strings as todos and commit the `.lint-todo` folder:

```bash
pnpm exec ember-template-lint . --update-todo
```

New bare strings then fail the lint, while the todos list what is left to translate. By default a todo turns into a
warning after 30 days and an error after 60, which would fail unrelated PRs on that date. Turn the decay off in a
`.lint-todorc.js` next to `.template-lintrc.js`:

```javascript
'use strict';

module.exports = {
  'ember-template-lint': {
    daysToDecay: {}
  }
};
```

## Rules list

<!--RULES_TABLE_START-->

| Name           | Description                                 |
| :------------- | :------------------------------------------ |
| no-bare-button | Warns against usage of raw `button` element |

<!--RULES_TABLE_END-->
