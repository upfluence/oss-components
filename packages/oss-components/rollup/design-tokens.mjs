import less from 'less';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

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

function reference(name) {
  return `{${name.replaceAll('-', '.')}}`;
}

function px(value) {
  return { value, unit: 'px' };
}

function channelsOf(value) {
  const hex = HEX.exec(value)?.[1];
  if (hex)
    return (hex.length < 6 ? [...hex].map((digit) => digit + digit) : hex.match(/../g)).map((c) => parseInt(c, 16));

  const rgb = RGB.exec(value);
  return rgb && [...rgb.slice(1, 4).map(Number), (rgb[4] ?? 1) * 255];
}

function color(value) {
  const channels = channelsOf(value);
  if (!channels) return;

  const [red, green, blue, alpha = 255] = channels;
  const ratio = (channel) => Number((channel / 255).toFixed(3));

  return {
    colorSpace: 'srgb',
    components: [red, green, blue].map(ratio),
    ...(alpha < 255 && { alpha: ratio(alpha) }),
    hex: `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, '0')).join('')}`
  };
}

function shadow(value, properties) {
  const layers = value.split(TOP_LEVEL_COMMA).map((layer) => {
    const [, lengths, colorValue] = SHADOW_LAYER.exec(layer) ?? [];
    const parsedColor = colorValue && parse('', colorValue, properties);
    if (parsedColor?.$type !== 'color') return;

    const [offsetX, offsetY, blur = 0, spread = 0] = lengths.trim().split(' ').map(parseFloat);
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

function fontFamily(value) {
  const families = value.split(TOP_LEVEL_COMMA).map((family) => family.replaceAll(/^['"]|['"]$/g, ''));
  return families.length > 1 ? families : families[0];
}

function parse(name, value, properties) {
  const alias = ALIAS.exec(value)?.[1];
  if (alias) {
    const target = properties.has(alias) && parse(alias, properties.get(alias), properties);
    return target && { $type: target.$type, $value: reference(alias) };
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

function render(css) {
  const properties = new Map(
    [...css.matchAll(ROOT_BLOCK)].flatMap(([, block]) =>
      [...block.matchAll(DECLARATION)].map(([, name, value]) => [name, value.replaceAll(/\s+/g, ' ')])
    )
  );
  const tokens = [];
  // What DTCG can't express: percentages, keywords, gradient angles and radial gradients.
  const cssOnly = {};

  for (const [name, value] of properties) {
    const token = parse(name, value, properties);
    if (token) tokens.push([name, token]);
    else cssOnly[`--${name}`] = value;
  }

  const root = { $extensions: { [EXTENSION]: { cssOnly } } };
  for (const [name, token] of tokens) {
    const nested = tokens.find(([other]) => other.startsWith(`${name}-`));
    if (nested) throw new Error(`--${name} can't be both a token and the group of --${nested[0]} in tokens.json.`);

    const segments = name.split('-');
    const key = segments.pop();
    const group = segments.reduce((parent, segment) => (parent[segment] ??= {}), root);
    group[key] = { ...token, $extensions: { [EXTENSION]: { cssVariable: `--${name}` } } };
  }

  return `${JSON.stringify(root, null, 2)}\n`;
}

// Exports the custom properties declared on `:root` as design tokens: https://www.designtokens.org/tr/2025.10/format/
export default function designTokens(stylesheet) {
  const filename = path.resolve(stylesheet);

  return {
    name: 'design-tokens',
    buildStart() {
      return readFile(filename, 'utf8')
        .then((source) => less.render(source, { filename, math: 'always' }))
        .then(({ css, imports }) => {
          [filename, ...imports].forEach((file) => this.addWatchFile(file));
          this.emitFile({ type: 'asset', fileName: 'tokens.json', source: render(css) });
        });
    }
  };
}
