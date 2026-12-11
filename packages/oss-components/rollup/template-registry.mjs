import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const APP_JS_ENTRY = /^\.\/(components|helpers|modifiers)\/(.+)\.js$/;

function angleBracketName(name) {
  return name
    .split('/')
    .map((segment) =>
      segment
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('')
    )
    .join('::');
}

function render(appJS) {
  const entries = Object.keys(appJS)
    .sort()
    .map((key) => key.match(APP_JS_ENTRY))
    .filter(Boolean)
    .flatMap(([, kind, name]) => {
      const type = `typeof import('./${kind}/${name}').default`;
      const keys = kind === 'components' ? [angleBracketName(name), name] : [name];

      return keys.map((key) => `  '${key}': ${type};`);
    });

  return [
    '// Generated from ember-addon.app-js by rollup/template-registry.mjs.',
    'export default interface OSSComponentsRegistry {',
    ...entries,
    '}',
    ''
  ].join('\n');
}

export default function templateRegistry(declarationsDir) {
  const target = path.join(declarationsDir, 'template-registry.d.ts');

  return {
    name: 'template-registry',
    writeBundle: {
      // Must come after addon.declarations(): its writeBundle awaits `glint --declaration`, which writes the same dir.
      sequential: true,
      handler() {
        return Promise.all([readFile('package.json', 'utf8'), readFile(target, 'utf8').catch(() => null)]).then(
          ([manifest, current]) => {
            const content = render(JSON.parse(manifest)['ember-addon']?.['app-js'] ?? {});
            if (content === current) return;

            return mkdir(declarationsDir, { recursive: true }).then(() => writeFile(target, content));
          }
        );
      }
    }
  };
}
