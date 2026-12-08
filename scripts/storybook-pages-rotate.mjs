// Rewrites gh-pages as a rolling window: one commit per kept release (the tree its deploy left, without PR previews),
// then the current tree. Every deploy commit keeps its whole Storybook build reachable, so without this the branch
// only grows. Release deploys mark their final commit with a `Docs-Version: v<version>` line.
import { execFileSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const DOCS_VERSION = /^Docs-Version: (v\S+)$/m;
const PREVIEWS = 'pr-preview';
const LOG_FORMAT = {
  sha: '%H',
  authorName: '%an',
  authorEmail: '%ae',
  authorDate: '%aI',
  committerName: '%cn',
  committerEmail: '%ce',
  committerDate: '%cI',
  message: '%B'
};

function git(cwd, args, { input, env } = {}) {
  return execFileSync('git', args, { cwd, input, env: { ...process.env, ...env }, encoding: 'utf8' }).trim();
}

function releaseCommits(cwd, ref, keep) {
  const fields = Object.keys(LOG_FORMAT);
  const seen = new Set();

  return git(cwd, ['log', `--format=${Object.values(LOG_FORMAT).join('%x1f')}%x1e`, ref])
    .split('\x1e')
    .map((record) => record.replace(/^\n/, '').split('\x1f'))
    .filter((values) => values.length === fields.length)
    .map((values) => Object.fromEntries(fields.map((field, index) => [field, values[index]])))
    .map((commit) => ({ ...commit, version: DOCS_VERSION.exec(commit.message)?.[1] }))
    .filter(({ version }) => version && !seen.has(version) && seen.add(version))
    .slice(0, keep)
    .reverse();
}

function treeWithout(cwd, tree, name, replacement) {
  const entries = git(cwd, ['ls-tree', tree])
    .split('\n')
    .filter((line) => line && line.split('\t')[1] !== name);
  if (replacement) entries.push(`040000 tree ${replacement}\t${name}`);
  return git(cwd, ['mktree'], { input: `${entries.join('\n')}\n` });
}

function currentTree(cwd, ref, openPRs) {
  const tree = git(cwd, ['rev-parse', `${ref}^{tree}`]);
  const hasPreviews = git(cwd, ['ls-tree', tree, PREVIEWS]) !== '';
  if (!openPRs || !hasPreviews) return { tree, removedPreviews: [] };

  const previews = git(cwd, ['ls-tree', `${tree}:${PREVIEWS}`])
    .split('\n')
    .filter(Boolean);
  const kept = previews.filter((line) => openPRs.includes(Number(/\tpr-(\d+)$/.exec(line)?.[1])));
  const removedPreviews = previews.filter((line) => !kept.includes(line)).map((line) => line.split('\t')[1]);
  if (!removedPreviews.length) return { tree, removedPreviews };

  const previewTree = kept.length ? git(cwd, ['mktree'], { input: `${kept.join('\n')}\n` }) : undefined;
  return { tree: treeWithout(cwd, tree, PREVIEWS, previewTree), removedPreviews };
}

function rotate({ cwd, ref, keep, openPRs }) {
  const head = git(cwd, ['rev-parse', ref]);
  let parent;
  let parentTree;

  const versions = releaseCommits(cwd, ref, keep).map((commit) => {
    parentTree = treeWithout(cwd, commit.sha, PREVIEWS);
    parent = git(cwd, ['commit-tree', parentTree, ...(parent ? ['-p', parent] : []), '-F', '-'], {
      input: commit.message,
      env: {
        GIT_AUTHOR_NAME: commit.authorName,
        GIT_AUTHOR_EMAIL: commit.authorEmail,
        GIT_AUTHOR_DATE: commit.authorDate,
        GIT_COMMITTER_NAME: commit.committerName,
        GIT_COMMITTER_EMAIL: commit.committerEmail,
        GIT_COMMITTER_DATE: commit.committerDate
      }
    });
    return commit.version;
  });

  const { tree, removedPreviews } = currentTree(cwd, ref, openPRs);
  const parents = parent ? [parent] : [];
  const alreadyRotated =
    head === parent ||
    (git(cwd, ['rev-parse', `${head}^{tree}`]) === tree &&
      git(cwd, ['rev-list', '--parents', '-n', '1', head]).split(' ').slice(1).join(' ') === parents.join(' '));

  let rotated = head;
  if (!alreadyRotated) {
    rotated =
      tree === parentTree
        ? parent
        : git(cwd, ['commit-tree', tree, ...parents.flatMap((sha) => ['-p', sha]), '-F', '-'], {
            input: `Keep the last ${keep} Storybook releases in the gh-pages history\n`
          });
  }

  return { head, rotated, versions, removedPreviews };
}

const { values } = parseArgs({
  options: {
    keep: { type: 'string' },
    'open-prs': { type: 'string' },
    remote: { type: 'string', default: 'origin' },
    branch: { type: 'string', default: 'gh-pages' },
    push: { type: 'boolean', default: false }
  }
});
const keep = Number(values.keep);
if (!Number.isInteger(keep) || keep < 1) {
  throw new Error('Usage: storybook-pages-rotate.mjs --keep <n> [--open-prs 1,2] [--push]');
}

const cwd = process.cwd();
const ref = `refs/remotes/${values.remote}/${values.branch}`;
const openPRs =
  values['open-prs'] === undefined ? undefined : values['open-prs'].split(',').filter(Boolean).map(Number);
const { head, rotated, versions, removedPreviews } = rotate({ cwd, ref, keep, openPRs });

const before = git(cwd, ['rev-list', '--count', head]);
const after = git(cwd, ['rev-list', '--count', rotated]);
console.log(`Releases kept: ${versions.join(', ') || 'none'}. Commits: ${before} → ${after}.`);
if (removedPreviews.length) console.log(`Previews of closed PRs removed: ${removedPreviews.join(', ')}.`);

if (rotated === head) {
  console.log(`${values.branch} is already rotated.`);
} else if (values.push) {
  git(cwd, [
    'push',
    `--force-with-lease=refs/heads/${values.branch}:${head}`,
    values.remote,
    `${rotated}:refs/heads/${values.branch}`
  ]);
  console.log(`Pushed ${rotated} to ${values.branch}.`);
} else {
  console.log(`Dry run: ${rotated} was not pushed (pass --push).`);
}
