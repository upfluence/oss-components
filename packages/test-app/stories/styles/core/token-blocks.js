import { ColorItem, ColorPalette } from '@storybook/addon-docs/blocks';
import { Fragment, createElement as h } from 'react';

import file from '@upfluence/oss-components/tokens.json';

const EXTENSION = 'com.upfluence.oss-components';
const ALIAS = /^\{(.+)\}$/;

const at = (path) => path.split('.').reduce((group, key) => group[key], file);
const px = ({ value, unit }) => (value ? `${value}${unit}` : '0');

function colorCss(value) {
  const path = ALIAS.exec(value)?.[1];
  if (path) return resolve(at(path));

  const { hex, alpha = 1 } = value;
  if (alpha === 1) return hex;
  return `${hex}${Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0')}`;
}

const FORMATTERS = {
  color: colorCss,
  dimension: px,
  fontFamily: (value) =>
    [value]
      .flat()
      .map((family) => (family.includes(' ') ? `'${family}'` : family))
      .join(', '),
  shadow: (layers) =>
    [layers]
      .flat()
      .map((l) => `${[l.offsetX, l.offsetY, l.blur, l.spread].map(px).join(' ')} ${colorCss(l.color)}`)
      .join(', ')
};

function resolve({ $type, $value }) {
  const path = ALIAS.exec($value)?.[1];
  return path ? resolve(at(path)) : (FORMATTERS[$type]?.($value) ?? String($value));
}

function flatten(group) {
  return Object.entries(group).flatMap(([key, child]) => {
    if (key.startsWith('$')) return [];
    if (!child.$type) return flatten(child);

    const alias = ALIAS.exec(child.$value)?.[1];
    return {
      name: child.$extensions[EXTENSION].cssVariable,
      type: child.$type,
      css: resolve(child),
      alias: alias && `--${alias.replaceAll('.', '-')}`
    };
  });
}

const all = [
  ...flatten(file),
  ...Object.entries(file.$extensions[EXTENSION].cssOnly).map(([name, css]) => ({
    name,
    css,
    type: css.includes('gradient(') ? 'color' : 'cssOnly'
  }))
];

// `*` is one segment, so that `--color-primary-*` leaves `--color-primary-gradient-*` out. `**` is any number of them.
function matches(name, pattern) {
  return new RegExp(`^${pattern.replaceAll(/\*+/g, (stars) => (stars === '*' ? '[^-]+' : '.+'))}$`).test(name);
}

export function pick(...patterns) {
  return patterns.flatMap((pattern) => all.filter(({ name }) => matches(name, pattern)));
}

const OWNERS = [
  ['colors', /^--(color-|font-color-|primary-gradient-)/],
  ['typography', /^--font-/],
  ['variables', /./]
];

// The tokens of a page that none of its sections lists.
function others(page, ...patterns) {
  const listed = new Set(pick(...patterns.flat()).map(({ name }) => name));
  return all.filter(({ name }) => OWNERS.find(([, own]) => own.test(name))[0] === page && !listed.has(name));
}

// The app's styles color every `code` in pink, this keeps Storybook's look.
const CODE = {
  background: '#f7f9fc',
  border: '1px solid #ecf0f5',
  borderRadius: 3,
  color: '#2e3338',
  padding: '1px 5px',
  whiteSpace: 'nowrap'
};
const code = (text) => text && h('code', { style: CODE }, text);

export function Scales({ of }) {
  return h(
    ColorPalette,
    null,
    of.map(({ title, description, tokens }) => {
      const isScale = tokens.endsWith('*');
      const label = (name) => (isScale ? name.slice(tokens.length - 1) : name);

      return h(ColorItem, {
        key: tokens,
        title,
        subtitle: h(Fragment, null, description, isScale && h('div', null, code(tokens))),
        colors: Object.fromEntries(pick(tokens).map(({ name, css }) => [label(name), css]))
      });
    })
  );
}

const BOX = { width: 56, height: 32, borderRadius: 4 };
const TEXT = 'The quick brown fox';

function Sample({ name, type, css }) {
  const box = (style) => h('div', { style: { ...BOX, ...style } });
  const text = (style, content = TEXT) =>
    h('span', { style: { fontFamily: 'var(--font-family-stack)', fontSize: 16, ...style } }, content);

  if (type === 'color') return box({ background: css, border: '1px solid #0000001a' });
  if (type === 'shadow') return box({ background: '#fff', boxShadow: css, margin: '8px 0' });
  if (name === '--font-family-fa') return text({ fontFamily: css, fontWeight: 900 }, '\uf005 \uf004 \uf015');
  if (type === 'fontFamily') return text({ fontFamily: css });
  if (type === 'fontWeight') return text({ fontWeight: css });
  if (name.startsWith('--font-size-')) return text({ fontSize: css });
  if (name.endsWith('-line-height'))
    return h(
      'div',
      { style: { fontFamily: 'var(--font-family-stack)', lineHeight: css, maxWidth: 170 } },
      `${TEXT} jumps over a lazy dog`
    );
  if (name.startsWith('--border-radius-'))
    return box({ borderRadius: css, background: 'var(--color-gray-200)', border: '1px solid var(--color-gray-500)' });
  if (type === 'dimension') return h('div', { style: { width: css, height: 12, background: 'var(--color-gray-500)' } });
  return null;
}

export function TokenTable({ tokens, classFor }) {
  const columns = [
    ['Token', ({ name }) => code(name)],
    ['Preview', (token) => h(Sample, token)],
    ['Value', ({ css }) => css],
    tokens.some(({ alias }) => alias) && ['Points to', ({ alias }) => code(alias)],
    classFor && ['Class', ({ name }) => code(classFor(name))]
  ].filter(Boolean);

  return h(
    'table',
    { style: { width: '100%' } },
    h('thead', null, h('tr', null, ...columns.map(([title]) => h('th', { style: { textAlign: 'left' } }, title)))),
    h(
      'tbody',
      null,
      tokens.map((token) => h('tr', { key: token.name }, ...columns.map(([, cell]) => h('td', null, cell(token)))))
    )
  );
}

export function Others({ page, except }) {
  const tokens = others(page, ...except);

  return (
    tokens.length > 0 &&
    h(
      Fragment,
      null,
      h('h2', null, 'Others'),
      h('p', null, 'Tokens that no section above lists yet.'),
      h(TokenTable, { tokens })
    )
  );
}
