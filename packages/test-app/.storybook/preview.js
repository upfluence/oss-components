import { emitTransformCode, useEffect } from 'storybook/preview-api';

import App from 'test-app/app';
import StorybookComponent from 'test-app/components/storybook';

import ComponentPage from './component-page.js';
import './styles/preview.less';

function dedent(text) {
  const lines = text
    .replace(/^\s*\n/, '')
    .trimEnd()
    .split('\n');
  const indent = Math.min(...lines.filter((line) => line.trim()).map((line) => line.match(/^ */)[0].length));

  return lines.map((line) => line.slice(indent)).join('\n');
}

// Strings and numbers become literals and unset args are dropped; objects, functions, helper arguments and strings an
// attribute can't hold (quotes, line breaks) stay `{{this.x}}`.
function fillIn(source, values) {
  const withAttributes = source.replaceAll(/\s+[@\w:.-]+=\{\{this\.(\w+)\}\}/g, (attribute, key) => {
    const value = values[key];

    if (value === undefined) return '';
    if (typeof value === 'string' && !/["\n]/.test(value)) return attribute.replace(`{{this.${key}}}`, `"${value}"`);
    if (typeof value === 'number' || typeof value === 'boolean') return attribute.replace(`this.${key}`, String(value));
    return attribute;
  });

  return dedent(
    withAttributes.replaceAll(/(?<!=)\{\{this\.(\w+)\}\}/g, (mustache, key) =>
      typeof values[key] === 'string' ? values[key] : mustache
    )
  );
}

// ember-storybook only builds snippets from `<template>` stories; show our `hbs` stories' templates, filled in with the
// values their render passes. Emitted after ember-storybook's own snippet, which it replaces.
function hbsSource(Story, context) {
  const story = Story();

  useEffect(() => {
    const rendered = context.originalStoryFn(context.args, context);
    const source = globalThis.__storyHbsSources?.get(rendered?.template);

    if (source) setTimeout(() => emitTransformCode(fillIn(source, rendered.context ?? context.args), context));
  });

  return story;
}

export const parameters = {
  ember: { app: App },
  docs: { codePanel: true, page: ComponentPage },
  actions: { argTypesRegex: '^on[A-Z].*' },
  backgrounds: { disabled: true },
  layout: 'centered',
  controls: { expanded: true },
  options: {
    storySort: {
      order: [
        'Getting Started',
        ['Introduction', 'Developer Guidelines'],
        'Core',
        ['Design Tokens', 'Typography', 'Variables', 'Colors', 'Flexbox'],
        'Helpers & Modifiers',
        'Components',
        'Wizard',
        'Deprecated',
        ['Typography', 'Icons', 'Variables']
      ]
    }
  }
};

// The stories return the legacy `{ template, context }` shape; the Storybook component renders it.
export const decorators = [
  hbsSource,
  (Story, { globals }) => ({ component: StorybookComponent, args: { story: Story(), globals } })
];

// ember-storybook 0.5.1 generates enum controls as `control: { type: 'select', options }`, but Storybook reads the
// options from `argType.options`: lift them so union-typed args get their select. Remove once fixed upstream.
export const argTypesEnhancers = [
  ({ argTypes }) =>
    Object.fromEntries(
      Object.entries(argTypes).map(([name, argType]) => [
        name,
        argType.options || !Array.isArray(argType.control?.options)
          ? argType
          : { ...argType, options: argType.control.options }
      ])
    )
];
