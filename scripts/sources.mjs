// What the site shows comes from these repos: CI status and published test results.
//   node scripts/sources.mjs   prints an id that changes when any of it changes
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

export const OWNER = 'https://github.com/taona89';

export const projects = {
  mobile: { repo: 'wdio-mobile-api-demo', branch: 'main', workflows: ['android.yml', 'ios.yml'], results: ['ci-android-results', 'ci-ios-results'] },
  'swagger-to-postman': { repo: 'swagger-to-postman-mcp', branch: 'master', workflows: ['ci.yml'], results: ['ci-results'] },
  webdriverio: { repo: 'wdio_boilerplate', branch: 'wdio_boilerplate', workflows: ['wdio.yml'], results: ['ci-results'] },
  playwright: { repo: 'playwright_boilerplate', branch: 'master', workflows: ['playwright.yml'], results: ['ci-results'] },
};

/** Latest finished run of a workflow on the default branch, or null. CI_ANY_BRANCH=1 also counts pull requests. */
function latestRun({ repo, branch }, workflow) {
  const query = process.env.CI_ANY_BRANCH ? '' : `&branch=${branch}`;
  try {
    const out = execFileSync(
      'gh',
      ['api', `repos/taona89/${repo}/actions/workflows/${workflow}/runs?per_page=1&status=completed${query}`],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
    );
    const run = JSON.parse(out).workflow_runs[0];
    return run ? { passed: run.conclusion === 'success', url: run.html_url, date: run.run_started_at.slice(0, 10) } : null;
  } catch (e) {
    if (/HTTP 404/.test(e.stderr)) return null; // the repo has no such workflow
    throw e;
  }
}

/** CI status per project: null for a project without CI. */
export function ciStatus() {
  return Object.fromEntries(
    Object.entries(projects).map(([id, p]) => {
      const runs = p.workflows.map((w) => latestRun(p, w)).filter(Boolean);
      if (runs.length === 0) return [id, null];
      const shown = runs.find((r) => !r.passed) ?? runs[0];
      return [id, { ...shown, passed: runs.every((r) => r.passed) }];
    }),
  );
}

export const publishedBranch = (repo, branch) =>
  execFileSync('git', ['ls-remote', '--heads', `${OWNER}/${repo}`, branch], { encoding: 'utf8' }).trim();

export function sourcesId(ci = ciStatus()) {
  const heads = Object.values(projects).flatMap((p) => p.results.map((b) => publishedBranch(p.repo, b)));
  return createHash('sha256').update(JSON.stringify([ci, heads])).digest('hex').slice(0, 16);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log(sourcesId());
