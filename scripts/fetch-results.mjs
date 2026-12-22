// Collects the latest published CI results from the project repos:
//   src/data/ci.json       whether each project's CI passes
//   src/data/mobile.json   pass counts and run links shown on the site
//   public/shots/          the scenario screenshots
//   public/sources.txt     id of what was collected; the deploy workflow compares it
//   public/reports/        full Allure reports (built here, not committed; needs Java)
// The JSON and screenshots are committed, so the site also builds without running this.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { OWNER, ciStatus, publishedBranch, sourcesId } from './sources.mjs';

const TMP = path.resolve('.results');
fs.rmSync(TMP, { recursive: true, force: true });

const clone = (repo, branch, dir) =>
  execFileSync('git', ['clone', '-q', '--depth', '1', '--branch', branch, `${OWNER}/${repo}`, dir], { stdio: 'inherit' });

function report(inputs, name) {
  const out = `public/reports/${name}`;
  execFileSync('npx', ['allure', 'generate', ...inputs, '--clean', '-o', out], { stdio: 'inherit' });
  // Allure adds its own Google Analytics to every report. Visitors here did not ask for that.
  const page = path.join(out, 'index.html');
  const html = fs
    .readFileSync(page, 'utf8')
    .replace(/<script\b[^>]*googletagmanager[^>]*><\/script>/g, '')
    .replace(/<script>(?:(?!<\/script>)[\s\S])*?gtag\((?:(?!<\/script>)[\s\S])*<\/script>/g, '');
  const { to } = JSON.parse(fs.readFileSync('src/data/visits.json', 'utf8'));
  const measure = to ? `<script defer src="../../visits.js" data-to="${to}"></script></body>` : '</body>';
  if (/googletagmanager|gtag\(/.test(html)) throw new Error(`Analytics left in ${page}`);
  if (!html.includes('</body>')) throw new Error(`${page} has no </body>`);
  fs.writeFileSync(page, html.replace('</body>', measure));
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const ci = ciStatus();
fs.writeFileSync('src/data/ci.json', JSON.stringify(ci, null, 2) + '\n');
fs.writeFileSync('public/sources.txt', sourcesId(ci) + '\n');

const mobile = {};
const inputs = [];
for (const platform of ['android', 'ios']) {
  const dir = path.join(TMP, platform);
  clone('wdio-mobile-api-demo', `ci-${platform}-results`, dir);

  const results = path.join(dir, 'allure-results', platform);
  inputs.push(results);
  const tests = fs
    .readdirSync(results)
    .filter((f) => f.endsWith('-result.json'))
    .map((f) => JSON.parse(fs.readFileSync(path.join(results, f), 'utf8')));
  if (tests.length === 0) throw new Error(`No ${platform} results found`);

  const run = fs.readFileSync(path.join(dir, 'RUN.txt'), 'utf8').trim();
  mobile[platform] = {
    passed: tests.filter((t) => t.status === 'passed').length,
    total: tests.length,
    date: new Date(Math.max(...tests.map((t) => t.stop))).toISOString().slice(0, 10),
    device: run.split(' on ').slice(1).join(' on ').replace(/^an Android emulator: /, ''),
    url: `${OWNER}/wdio-mobile-api-demo/actions/runs/${run.match(/^Run (\d+)/)[1]}`,
  };

  const out = `public/shots/${platform}`;
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(path.join(dir, 'screenshots')).filter((f) => f.startsWith('PASS__'))) {
    await sharp(path.join(dir, 'screenshots', f))
      .resize({ width: 520 })
      .webp({ quality: 82 })
      .toFile(path.join(out, `${slug(f.slice(6, -4))}.webp`));
  }
}
fs.writeFileSync('src/data/mobile.json', JSON.stringify(mobile, null, 2) + '\n');
report(inputs, 'mobile');

// These repos publish a ci-results branch from their default branch. One without it is left out.
for (const [repo, name] of [
  ['playwright_boilerplate', 'playwright'],
  ['wdio_boilerplate', 'webdriverio'],
  ['swagger-to-postman-mcp', 'swagger-to-postman'],
]) {
  const dir = path.join(TMP, name);
  if (!publishedBranch(repo, 'ci-results')) {
    console.warn(`${repo} has published no results yet: its report is left out`);
    continue;
  }
  clone(repo, 'ci-results', dir);
  report([path.join(dir, 'allure-results')], name);
}
