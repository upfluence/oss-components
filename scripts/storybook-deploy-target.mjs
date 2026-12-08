// Picks the storybook.upfluence.co folder a release tag deploys to: `v<major>.<minor>/` for the newest stable release of
// its minor, nothing otherwise (prereleases, older patches, majors before the versioned site).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const FIRST_VERSIONED_MAJOR = 5;
const SEMVER = /^v(\d+)\.(\d+)\.(\d+)(-[\w.-]+)?$/;

function parse(tag) {
  const match = SEMVER.exec(tag);
  return match && { major: Number(match[1]), minor: Number(match[2]), patch: Number(match[3]), stable: !match[4] };
}

function compare(a, b) {
  return a.major - b.major || a.minor - b.minor || a.patch - b.patch;
}

function deployTarget(tag, tags) {
  const release = parse(tag);
  const skip = (reason) => ({ folder: '', title: '', reason });

  if (!release) return skip('not a version tag');
  if (!release.stable) return skip('prerelease');
  if (release.major < FIRST_VERSIONED_MAJOR) return skip(`majors before ${FIRST_VERSIONED_MAJOR} have no docs folder`);

  const newest = tags
    .map(parse)
    .filter((other) => other?.stable && other.major === release.major && other.minor === release.minor)
    .reduce((a, b) => (compare(a, b) >= 0 ? a : b), release);
  if (compare(newest, release) > 0) {
    return skip(`v${newest.major}.${newest.minor}.${newest.patch} is newer in this minor`);
  }

  const minor = `${release.major}.${release.minor}`;
  return { folder: `v${minor}`, title: tag.slice(1), reason: `newest ${minor}.x release` };
}

const tag = process.argv[2];
if (!tag) throw new Error('Usage: storybook-deploy-target.mjs <tag>');

const tags = execFileSync('git', ['ls-remote', '--tags', '--refs', 'origin', 'refs/tags/v*'], { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
  .map((line) => line.split('refs/tags/')[1]);
const { folder, title, reason } = deployTarget(tag, tags);

console.log(folder ? `${tag} deploys to ${folder}/ (${reason}).` : `${tag} doesn't deploy: ${reason}.`);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `folder=${folder}\ntitle=${title}\n`);
