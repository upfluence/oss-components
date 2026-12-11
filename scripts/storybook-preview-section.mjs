// Writes the Storybook preview's row in the "🚀 Preview deployments" block of a PR description. Same block, markers and
// table as the apps' out-of-tree previews (upfluence/private-actions `out-of-tree-preview/section`), so both can share
// it, and a link text ending in "preview", which Linear surfaces on the issue.
import { execFileSync } from 'node:child_process';

const HEADER = '### 🚀 Preview deployments';
const HOST = 'upfluence/oss-components';
const DOMAIN = 'storybook.upfluence.co';

const STATUSES = {
  pending: () => ['⏳ Pending', '—', '—'],
  ready: (url, now) => [
    '✅ Ready',
    `[Deployment Preview](${url})`,
    `${now.toISOString().slice(0, 16).replace('T', ' ')} UTC`
  ],
  failed: () => ['❌ Failed', '—', '—']
};

function section(sha, cells) {
  return [
    '#### Storybook',
    '',
    `Commit: ${sha.slice(0, 7)}`,
    '',
    '| Stage | Status | Deployment | Deployed At (UTC) |',
    '| --- | --- | --- | --- |',
    `| storybook-upfluence-co | ${cells.join(' | ')} |`
  ].join('\n');
}

function merge(description, pr, body) {
  const containerStart = `<!-- out-of-tree-preview:container:${pr} -->`;
  const containerEnd = `<!-- out-of-tree-preview:container-end:${pr} -->`;
  const sectionStart = `<!-- out-of-tree-preview:section:${HOST}:${pr} -->`;
  const sectionEnd = `<!-- out-of-tree-preview:section-end:${HOST}:${pr} -->`;
  const block = `${sectionStart}\n${body}\n${sectionEnd}`;

  const start = description.indexOf(containerStart);
  const end = start === -1 ? -1 : description.indexOf(containerEnd, start);
  if (end === -1) {
    const separator = description.trim() ? '\n\n' : '';
    return `${description.trimEnd()}${separator}${containerStart}\n${HEADER}\n\n${block}\n${containerEnd}\n`;
  }

  const inner = description.slice(start + containerStart.length, end);
  const from = inner.indexOf(sectionStart);
  const to = from === -1 ? -1 : inner.indexOf(sectionEnd, from);
  const updated =
    to === -1 ? `${inner.trimEnd()}\n\n${block}\n` : inner.slice(0, from) + block + inner.slice(to + sectionEnd.length);
  return description.slice(0, start) + containerStart + updated + description.slice(end);
}

const status = process.argv[2];
const { GITHUB_REPOSITORY: repository, PR: pr, SHA: sha, PREVIEW_FOLDER: folder } = process.env;
if (!STATUSES[status] || !repository || !pr || !sha || !folder)
  throw new Error(
    'Usage: GITHUB_REPOSITORY= PR= SHA= PREVIEW_FOLDER= storybook-preview-section.mjs <pending|ready|failed>'
  );

const endpoint = `repos/${repository}/pulls/${pr}`;
const current = execFileSync('gh', ['api', endpoint, '--jq', '.body // ""'], { encoding: 'utf8' });
const description = current.replace(/\n$/, '');
const cells = STATUSES[status](`https://${DOMAIN}/${folder}/`, new Date());
execFileSync('gh', ['api', '-X', 'PATCH', endpoint, '-F', 'body=@-'], {
  input: merge(description, pr, section(sha, cells)),
  stdio: ['pipe', 'ignore', 'inherit']
});
console.log(`Storybook preview of #${pr}: ${cells[0]}.`);
