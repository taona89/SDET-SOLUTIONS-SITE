// Collects the latest published CI results from the project repos:
//   src/data/mobile.json   pass counts and run links shown on the site
//   public/shots/          the scenario screenshots
//   public/reports/        full Allure reports (built here, not committed; needs Java)
// The first two are committed, so the site also builds without running this.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OWNER = 'https://github.com/taona89';
const TMP = path.resolve('.results');
fs.rmSync(TMP, { recursive: true, force: true });

const clone = (repo, branch, dir) =>
  execFileSync('git', ['clone', '-q', '--depth', '1', '--branch', branch, `${OWNER}/${repo}`, dir], { stdio: 'inherit' });

// ALLURE_NO_ANALYTICS keeps Allure's own Google Analytics tag out of the reports.
const report = (inputs, name) =>
  execFileSync('npx', ['allure', 'generate', ...inputs, '--clean', '-o', `public/reports/${name}`], {
    stdio: 'inherit',
    env: { ...process.env, ALLURE_NO_ANALYTICS: '1' },
  });

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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
  const branch = execFileSync('git', ['ls-remote', '--heads', `${OWNER}/${repo}`, 'ci-results'], { encoding: 'utf8' });
  if (!branch) {
    console.warn(`${repo} has published no results yet: its report is left out`);
    continue;
  }
  clone(repo, 'ci-results', dir);
  report([path.join(dir, 'allure-results')], name);
}
