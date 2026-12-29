// Runs after a deployment: waits until the live site serves this build, then opens every page.
// Usage: node scripts/check-live.mjs <address> <build id>
import { pages } from './pages.mjs';

const [address, build] = process.argv.slice(2);
const site = address.replace(/\/?$/, '/');
const get = (path) => fetch(`${site}${path}?check=${Date.now()}`, { cache: 'no-store', signal: AbortSignal.timeout(20_000) });
const wait = (seconds) => new Promise((done) => setTimeout(done, seconds * 1000));

let live = '';
for (let attempt = 0; attempt < 30 && live !== build; attempt++) {
  if (attempt) await wait(10);
  try {
    const res = await get('version.txt');
    live = res.ok ? (await res.text()).trim() : `status ${res.status}`;
  } catch (error) {
    live = error.message;
  }
}
if (live !== build) {
  console.error(`The live site does not serve build ${build}. Last answer: ${live}`);
  process.exit(1);
}

let broken = 0;
for (const page of pages) {
  const res = await get(page ? `${page}/` : '');
  const ok = res.ok && /<h1[\s>]/.test(await res.text());
  console.log(`${ok ? 'ok    ' : 'BROKEN'} ${res.status} /${page}`);
  if (!ok) broken++;
}
process.exit(broken ? 1 : 0);
