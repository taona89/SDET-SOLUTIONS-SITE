import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import vm from 'node:vm';

const SITE = 'https://taona89.github.io/SDET-SOLUTIONS-SITE';

test.describe('visits.js', () => {
  /** Serves a small page at the live address, so nothing leaves the machine. */
  async function open(page, address, { automated = false } = {}) {
    await page.route('https://taona89.github.io/**', (route) =>
      route.request().url().includes('visits.js')
        ? route.fulfill({ contentType: 'text/javascript', body: fs.readFileSync('public/visits.js', 'utf8') })
        : route.fulfill({
            contentType: 'text/html',
            body: '<p id="visits-note">Measured</p><script defer src="/SDET-SOLUTIONS-SITE/visits.js" data-to="https://collect.test/"></script>',
          }),
    );
    await page.addInitScript((auto) => {
      if (!auto) Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false });
      navigator.sendBeacon = (to, body) => {
        const all = JSON.parse(localStorage.getItem('sent') || '[]');
        localStorage.setItem('sent', JSON.stringify([...all, { to, ...JSON.parse(body) }]));
        return true;
      };
    }, automated);
    await page.goto(address);
  }
  const sent = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('sent') || '[]'));

  test('sends the page, the time and the source, and keeps one visit across pages', async ({ page }) => {
    await open(page, `${SITE}/?from=LinkedIn`);
    await expect.poll(() => sent(page), { timeout: 8000 }).toHaveLength(1);
    await page.goto(`${SITE}/projects/playwright/`);
    await expect.poll(async () => (await sent(page)).filter((s) => s.page === '/projects/playwright'), { timeout: 8000 }).toHaveLength(1);
    const all = await sent(page);
    expect(all[0]).toMatchObject({ to: 'https://collect.test/', page: '/', from: 'linkedin', device: 'computer' });
    expect(all[0].seconds).toBeGreaterThanOrEqual(2);
    expect(new Set(all.map((s) => s.visit)).size).toBe(1);
    expect(new Set(all.map((s) => s.view)).size).toBe(2);
  });

  test('leaves out the owner', async ({ page }) => {
    await open(page, `${SITE}/?me=1`);
    await expect(page.getByText('not counted')).toBeVisible();
    await page.goto(`${SITE}/`);
    await page.waitForTimeout(3500);
    expect(await sent(page)).toEqual([]);
  });

  test('leaves out automated browsers', async ({ page }) => {
    await open(page, `${SITE}/`, { automated: true });
    await page.waitForTimeout(3500);
    expect(await sent(page)).toEqual([]);
  });
});

test.describe('Code.gs', () => {
  /** Runs the Google script with stand-ins for the Google services it uses. */
  function load({ mailFails = false } = {}) {
    const rows = [];
    const mails = [];
    const props = {};
    const cache = {};
    const triggers = [];
    const unquote = (v) => (typeof v === 'string' ? v.replace(/^'/, '') : v);
    const sheet = {
      appendRow: (r) => rows.push(r.map(unquote)),
      setFrozenRows() {},
      getDataRange: () => ({ getValues: () => rows.map((r) => [...r]) }),
      deleteRows: (at, n) => rows.splice(at - 1, n),
    };
    let made = false;
    const chain = (t) => new Proxy({}, { get: (_, k) => (...a) => (k === 'create' ? triggers.push(t) : ((t[k] = a[0]), chain(t))) });
    const env = {
      console, Date, JSON, Number, Object, Math, String,
      SpreadsheetApp: { getActiveSpreadsheet: () => ({ getUrl: () => 'https://sheet.test', getSheetByName: () => (made ? sheet : null), insertSheet: () => ((made = true), sheet) }) },
      LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
      CacheService: { getScriptCache: () => ({ get: (k) => cache[k] ?? null, put: (k, v) => (cache[k] = v) }) },
      PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] ?? null, setProperty: (k, v) => (props[k] = v) }) },
      ContentService: { createTextOutput: (t) => t },
      ScriptApp: { getProjectTriggers: () => [], deleteTrigger() {}, newTrigger: (fn) => chain({ fn }) },
      MailApp: { sendEmail: (m) => { if (mailFails) throw new Error('no mail'); mails.push(m); } },
      Utilities: {
        formatDate: (d, zone, f) => {
          const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: zone, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map((x) => [x.type, x.value]));
          return f === 'yyyy-MM-dd' ? d.toISOString().slice(0, 10) : `${p.day} ${p.month} ${p.hour}:${p.minute}`;
        },
      },
    };
    vm.createContext(env);
    vm.runInContext(fs.readFileSync('visits/Code.gs', 'utf8'), env);
    const post = (d) => env.doPost({ postData: { contents: typeof d === 'string' ? d : JSON.stringify(d) } });
    return { env, rows, mails, props, triggers, post };
  }
  const id = (n) => String(n).padStart(16, 'a');
  const view = (o) => ({ visit: id(1), view: id(2), page: '/', seconds: 5, from: 'linkedin', device: 'computer', ...o });

  test('schedules one report a day at 7:00 in South Africa', () => {
    const s = load();
    s.env.setup();
    expect(s.triggers).toEqual([expect.objectContaining({ fn: 'dailyReport', inTimezone: 'Africa/Johannesburg', atHour: 7, nearMinute: 0, everyDays: 1 })]);
    expect(s.mails[0].subject).toBe('Portfolio site: no visits');
  });

  test('reports every visit once, with the longest time per page view', () => {
    const s = load();
    s.post(view({ seconds: 3 }));
    s.post(view({ seconds: 70 }));
    s.post(view({ view: id(3), page: '/projects/playwright', seconds: 150 }));
    s.post(view({ visit: id(4), view: id(5), from: '', seconds: 20, device: 'phone or tablet' }));
    s.env.dailyReport();
    const [mail] = s.mails;
    expect(mail.to).toBe('taonagahadzikwa@gmail.com');
    expect(mail.subject).toBe('Portfolio site: 2 visits, 4 min 0 s');
    for (const part of ['Home: 2 views, 1 min 30 s', 'Playwright project: 1 view, 2 min 30 s', 'linkedin: 1', 'Direct or unknown: 1', '3 min 40 s, linkedin, computer']) expect(mail.body).toContain(part);
    s.env.dailyReport();
    expect(s.mails[1].subject).toBe('Portfolio site: no visits');
  });

  test('keeps the visits for the next report when an email fails', () => {
    const s = load({ mailFails: true });
    s.post(view());
    expect(() => s.env.dailyReport()).toThrow('no mail');
    expect(s.props.reportedUntil).toBeUndefined();
  });

  test('ignores junk', () => {
    const s = load();
    for (const bad of ['nonsense', view({ page: '/<script>' }), view({ page: 'constructor' }), view({ seconds: 999999 }), view({ seconds: '=1+1' }), view({ visit: '=IMPORTXML(1)' })]) s.post(bad);
    expect(s.rows).toHaveLength(0);
    s.post(view({ from: '=HYPERLINK("x")', device: '<b>' }));
    expect(s.rows[1].slice(3)).toEqual(['/', 5, '', 'computer']);
  });

  test('stops at the daily limit', () => {
    const s = load();
    for (let i = 0; i < 3005; i++) s.post(view());
    expect(s.rows).toHaveLength(3001);
  });
});
