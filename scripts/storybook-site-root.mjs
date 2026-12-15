// Prepares the whole storybook.upfluence.co tree from a gh-pages checkout: the last version folders and the PR previews
// as they are, and a root rebuilt from them. Anything else (older versions, an older root build) is left out.
import fs from 'node:fs';
import path from 'node:path';

const DOMAIN = 'storybook.upfluence.co';
const VERSION_FOLDER = /^v(\d+)\.(\d+)$/;
const KEPT_VERSIONS = 10;
const PREVIEWS = 'pr-preview';

function newestFirst(a, b) {
  const [, aMajor, aMinor] = VERSION_FOLDER.exec(a).map(Number);
  const [, bMajor, bMinor] = VERSION_FOLDER.exec(b).map(Number);
  return bMajor - aMajor || bMinor - aMinor;
}

function versions(site) {
  return fs
    .readdirSync(site, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && VERSION_FOLDER.test(entry.name))
    .map(({ name }) => {
      const file = path.join(site, name, 'docs-version.json');
      if (!fs.existsSync(file)) throw new Error(`${name}/docs-version.json is missing: was ${name}/ deployed by hand?`);
      return { version: name, title: JSON.parse(fs.readFileSync(file, 'utf8')).title };
    })
    .sort((a, b) => newestFirst(a.version, b.version))
    .map((entry, index) => ({ ...entry, aliases: index === 0 ? ['latest'] : [] }));
}

// Keeps old links and embeds working: `/?path=…` and `/iframe.html?id=…` land on the same story in the latest version.
function redirect(target) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Upfluence OSS components</title>
    <meta name="robots" content="noindex" />
    <script>
      location.replace('${target}' + location.search + location.hash);
    </script>
    <noscript><meta http-equiv="refresh" content="0; url=${target}" /></noscript>
  </head>
  <body>
    <a href="${target}">Upfluence OSS components</a>
  </body>
</html>
`;
}

// Links to a version that left the site land on the newest version of the same major, else the latest.
function notFound(folders) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Upfluence OSS components</title>
    <meta name="robots" content="noindex" />
    <script>
      const folders = ${JSON.stringify(folders)};
      const match = /^\\/(v(\\d+)[^/]*)\\/(.*)$/.exec(location.pathname);
      if (match && !folders.includes(match[1])) {
        const target = folders.find((folder) => folder.startsWith('v' + match[2] + '.')) || folders[0];
        location.replace('/' + target + '/' + match[3] + location.search + location.hash);
      }
    </script>
  </head>
  <body>
    <p>This page doesn't exist. <a href="/">Open the latest Storybook</a>.</p>
  </body>
</html>
`;
}

function buildSiteRoot(site, output) {
  const all = versions(site);
  if (!all.length) throw new Error(`No version folder (v<major>.<minor>/) in ${site}.`);
  const entries = all.slice(0, KEPT_VERSIONS);
  const folders = entries.map(({ version }) => version);
  const latest = folders[0];

  fs.mkdirSync(output);
  for (const folder of [...folders, PREVIEWS])
    if (fs.existsSync(path.join(site, folder)))
      fs.cpSync(path.join(site, folder), path.join(output, folder), { recursive: true });

  const files = {
    'index.html': redirect(`${latest}/`),
    'iframe.html': redirect(`${latest}/iframe.html`),
    'versions.json': `${JSON.stringify(entries, null, 2)}\n`,
    '404.html': notFound(folders),
    CNAME: `${DOMAIN}\n`,
    '.nojekyll': '',
    'robots.txt': `User-agent: *\nDisallow: /${PREVIEWS}/\n`
  };
  // `/v5/` stays a stable link to the newest 5.x version.
  for (const folder of folders) {
    const major = folder.split('.')[0];
    files[`${major}/index.html`] ??= redirect(`../${folder}/`);
    files[`${major}/iframe.html`] ??= redirect(`../${folder}/iframe.html`);
  }
  for (const [file, contents] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(output, file)), { recursive: true });
    fs.writeFileSync(path.join(output, file), contents);
  }

  return { entries, dropped: all.slice(KEPT_VERSIONS) };
}

const [site, output] = process.argv.slice(2);
if (!site || !output) throw new Error('Usage: storybook-site-root.mjs <gh-pages checkout> <output directory>');

const { entries, dropped } = buildSiteRoot(site, output);
console.log(
  `Root redirects to ${entries[0].version}/. Versions: ${entries.map((entry) => `${entry.version} (${entry.title})`).join(', ')}.`
);
if (dropped.length)
  console.log(`Dropped (over ${KEPT_VERSIONS} versions): ${dropped.map((entry) => entry.version).join(', ')}.`);
