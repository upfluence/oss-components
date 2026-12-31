// @ts-check
import less from 'less';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/** @import { Plugin } from 'rollup' */
/** @typedef {{ $type: string, $value: unknown }} Token */
/** @typedef {Map<string, string>} Properties */

// rollup-plugin-styles declares its own `less` module, without `render`.
const lessCompiler = /** @type {LessStatic} */ (/** @type {unknown} */ (less));

const EXTENSION = 'com.upfluence.oss-components';
const ROOT_BLOCK = /:root\s*\{([^}]*)\}/g;
const DECLARATION = /--([\w-]+):\s*([^;]+);/g;
const ALIAS = /^var\(--([\w-]+)\)$/;
const HEX = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
const RGB = /^rgba?\((\d+)[\s,]+(\d+)[\s,]+(\d+)(?:[\s,/]+([\d.]+))?\)$/;
const DIMENSION = /^(?:calc\((\d+) \* 1px\)|(-?[\d.]+)px)$/;
const NUMBER = /^-?[\d.]+$/;
const SHADOW_LAYER = /^((?:-?[\d.]+(?:px)? ){2,4})(.+)$/;
const TOP_LEVEL_COMMA = /,\s*(?![^(]*\))/;

/** @param {string} name */
function reference(name) {
  return `{${name.replaceAll('-', '.')}}`;
}

/** @param {number} value */
function px(value) {
  return { value, unit: 'px' };
}

/** @param {string} value */
function channelsOf(value) {
  const hex = HEX.exec(value)?.[1];
  if (hex) {
    const digits = hex.length < 6 ? hex.replaceAll(/./g, '$&$&') : hex;
    return [...digits.matchAll(/../g)].map(([pair]) => parseInt(pair, 16));
  }

  const rgb = RGB.exec(value);
  return rgb && [...rgb.slice(1, 4).map(Number), Number(rgb[4] ?? 1) * 255];
}

/** @param {string} value */
function color(value) {
  const channels = channelsOf(value);
  if (!channels) return;

  const [red = 0, green = 0, blue = 0, alpha = 255] = channels;
  const ratio = (/** @type {number} */ channel) => Number((channel / 255).toFixed(3));

  return {
    colorSpace: 'srgb',
    components: [red, green, blue].map(ratio),
    ...(alpha < 255 && { alpha: ratio(alpha) }),
    hex: `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
  };
}

/**
 * @param {string} value
 * @param {Properties} properties
 */
function shadow(value, properties) {
  const layers = value.split(TOP_LEVEL_COMMA).map((layer) => {
    const [, lengths, colorValue] = SHADOW_LAYER.exec(layer) ?? [];
    if (!lengths || !colorValue) return;

    const parsedColor = parse('', colorValue, properties);
    if (parsedColor?.$type !== 'color') return;

    const [offsetX = 0, offsetY = 0, blur = 0, spread = 0] = lengths.trim().split(' ').map(parseFloat);
    return {
      color: parsedColor.$value,
      offsetX: px(offsetX),
      offsetY: px(offsetY),
      blur: px(blur),
      spread: px(spread)
    };
  });

  return layers.every(Boolean) ? layers : undefined;
}

/** @param {string} value */
function fontFamily(value) {
  const families = value.split(TOP_LEVEL_COMMA).map((family) => family.replaceAll(/^['"]|['"]$/g, ''));
  return families.length > 1 ? families : families[0];
}

/**
 * @param {string} name
 * @param {string} value
 * @param {Properties} properties
 * @returns {Token | undefined}
 */
function parse(name, value, properties) {
  const alias = ALIAS.exec(value)?.[1];
  if (alias) {
    const aliased = properties.get(alias);
    const target = aliased && parse(alias, aliased, properties);
    return target ? { $type: target.$type, $value: reference(alias) } : undefined;
  }

  if (name.startsWith('font-family-')) return { $type: 'fontFamily', $value: fontFamily(value) };
  if (NUMBER.test(value))
    return { $type: name.startsWith('font-weight-') ? 'fontWeight' : 'number', $value: Number(value) };

  const dimension = DIMENSION.exec(value);
  if (dimension) return { $type: 'dimension', $value: px(Number(dimension[1] ?? dimension[2])) };

  const parsedColor = color(value);
  if (parsedColor) return { $type: 'color', $value: parsedColor };

  const layers = shadow(value, properties);
  return layers && { $type: 'shadow', $value: layers };
}

/** @param {string} css */
function render(css) {
  /** @type {Properties} */
  const properties = new Map();
  for (const [, block = ''] of css.matchAll(ROOT_BLOCK))
    for (const [, name = '', value = ''] of block.matchAll(DECLARATION))
      properties.set(name, value.replaceAll(/\s+/g, ' '));

  /** @type {[string, Token][]} */
  const tokens = [];
  /**
   * What DTCG can't express: percentages, keywords, gradient angles and radial gradients.
   * @type {Record<string, string>}
   */
  const cssOnly = {};

  for (const [name, value] of properties) {
    const token = parse(name, value, properties);
    if (token) tokens.push([name, token]);
    else cssOnly[`--${name}`] = value;
  }

  /** @type {Record<string, any>} */
  const root = { $extensions: { [EXTENSION]: { cssOnly } } };
  for (const [name, token] of tokens) {
    const nested = tokens.find(([other]) => other.startsWith(`${name}-`));
    if (nested) throw new Error(`--${name} can't be both a token and the group of --${nested[0]} in tokens.json.`);

    const segments = name.split('-');
    const key = segments.pop() ?? name;
    const group = segments.reduce((parent, segment) => (parent[segment] ??= {}), root);
    group[key] = { ...token, $extensions: { [EXTENSION]: { cssVariable: `--${name}` } } };
  }

  return `${JSON.stringify(root, null, 2)}\n`;
}

/**
 * Exports the custom properties declared on `:root` as design tokens: https://www.designtokens.org/tr/2025.10/format/
 * @param {string} stylesheet
 * @returns {Plugin}
 */
export default function designTokens(stylesheet) {
  const filename = path.resolve(stylesheet);

  return {
    name: 'design-tokens',
    buildStart() {
      return readFile(filename, 'utf8')
        .then((source) => lessCompiler.render(source, { filename, math: 'always' }))
        .then(({ css, imports }) => {
          [filename, ...imports].forEach((file) => this.addWatchFile(file));
          this.emitFile({ type: 'asset', fileName: 'tokens.json', source: render(css) });
        });
    }
  };
}
