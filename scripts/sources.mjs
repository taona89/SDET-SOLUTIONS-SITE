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

const api = (route) =>
  JSON.parse(execFileSync('gh', ['api', `repos/taona89/${route}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64e6 }));

/**
 * Did the run reach a verdict? GitHub also marks a run as failed when it had no machine for
 * one of the jobs and cancelled it. No test failed then, so that run says nothing.
 */
const decided = (repo, run) =>
  run.conclusion === 'success' ||
  api(`${repo}/actions/runs/${run.id}/jobs?per_page=100`).jobs.some((j) => ['failure', 'timed_out'].includes(j.conclusion));

/** Latest run of a workflow on the default branch that reached a verdict, or null. */
function latestRun({ repo, branch }, workflow) {
  try {
    const { workflow_runs } = api(`${repo}/actions/workflows/${workflow}/runs?per_page=5&status=completed&branch=${branch}`);
    const run = workflow_runs.find((r) => decided(repo, r));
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
