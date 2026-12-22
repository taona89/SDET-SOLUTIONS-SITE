/** @OnlyCurrentDoc  The script may only touch the spreadsheet it is attached to. */

// Stores visits to the portfolio site in this spreadsheet and emails one report each morning.
// How to set it up: visits/README.md in github.com/taona89/SDET-SOLUTIONS-SITE

const REPORT_TO = 'taonagahadzikwa@gmail.com';
const SITE = 'https://taona89.github.io/SDET-SOLUTIONS-SITE';
const ZONE = 'Africa/Johannesburg';
const HOUR = 7;
const KEEP_DAYS = 365;
const MAX_ROWS_PER_DAY = 3000; // the address is public, so junk must not fill the sheet
const COLUMNS = ['Time', 'Visit', 'Page view', 'Page', 'Seconds', 'Came from', 'Device'];

const PAGE_NAMES = {
  '/': 'Home',
  '/reports': 'Test reports',
  '/projects/playwright': 'Playwright project',
  '/projects/mobile': 'Mobile and API project',
  '/projects/swagger-to-postman': 'Swagger to Postman project',
  '/projects/webdriverio': 'WebdriverIO project',
  '/reports/playwright': 'Allure report: Playwright',
  '/reports/mobile': 'Allure report: Mobile',
  '/reports/swagger-to-postman': 'Allure report: Swagger to Postman',
  '/reports/webdriverio': 'Allure report: WebdriverIO',
};

/** Run this once, by hand. It asks for permission, sets the 7:00 schedule and sends a first report. */
function setup() {
  sheet_();
  ScriptApp.getProjectTriggers().forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('dailyReport').timeBased().inTimezone(ZONE).atHour(HOUR).nearMinute(0).everyDays(1).create();
  dailyReport();
}

/** Receives one page view from the site. */
function doPost(e) {
  try {
    const row = read_(e.postData.contents);
    if (row && underLimit_()) {
      const lock = LockService.getScriptLock();
      lock.waitLock(10000);
      try {
        sheet_().appendRow(row);
      } finally {
        lock.releaseLock();
      }
    }
  } catch (error) {
    console.warn(String(error));
  }
  return ContentService.createTextOutput('ok');
}

/** Checks every field strictly, because anyone can send to this address. Returns a row, or null. */
function read_(text) {
  if (text.length > 1000) return null;
  const d = JSON.parse(text);
  const id = /^[0-9a-f]{16}$/;
  if (!id.test(d.visit) || !id.test(d.view)) return null;
  if (!Object.prototype.hasOwnProperty.call(PAGE_NAMES, d.page)) return null;
  if (!Number.isInteger(d.seconds) || d.seconds < 1 || d.seconds > 14400) return null;
  const from = /^[a-z0-9][a-z0-9.-]{0,59}$/.test(d.from) ? d.from : '';
  const device = d.device === 'phone or tablet' ? 'phone or tablet' : 'computer';
  // The quote keeps ids such as 12345678e1234567 as text instead of a number
  return [new Date(), "'" + d.visit, "'" + d.view, d.page, d.seconds, "'" + from, device];
}

function underLimit_() {
  const cache = CacheService.getScriptCache();
  const key = 'rows-' + Utilities.formatDate(new Date(), ZONE, 'yyyy-MM-dd');
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 21600);
  return count <= MAX_ROWS_PER_DAY;
}

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName('Visits');
  if (!sheet) {
    sheet = book.insertSheet('Visits');
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Emails everything since the last report. Runs each morning. */
function dailyReport() {
  const store = PropertiesService.getScriptProperties();
  const now = new Date();
  const since = new Date(Number(store.getProperty('reportedUntil')) || now.getTime() - 24 * 3600 * 1000);
  const rows = sheet_().getDataRange().getValues().slice(1).filter((r) => r[0] > since && r[0] <= now);
  const report = summarise_(rows);

  MailApp.sendEmail({
    to: REPORT_TO,
    name: 'Portfolio site visits',
    subject: report.visits.length === 0 ? 'Portfolio site: no visits' : `Portfolio site: ${plural_(report.visits.length, 'visit')}, ${duration_(report.seconds)}`,
    body: text_(report, since, now),
    htmlBody: html_(report, since, now),
  });

  // Only after the email went out, so a failed morning is covered by the next one
  store.setProperty('reportedUntil', String(now.getTime()));
  removeOld_(now);
}

/** Turns rows into visits. A page view can be stored several times: the longest time is the right one. */
function summarise_(rows) {
  const visits = {};
  rows.forEach(([time, visit, view, page, seconds, from, device]) => {
    const v = (visits[visit] = visits[visit] || { start: time, from: from || '', device, views: {} });
    if (time < v.start) v.start = time;
    const known = v.views[view];
    if (!known) v.views[view] = { page, seconds: Number(seconds), time };
    else known.seconds = Math.max(known.seconds, Number(seconds));
  });

  const list = Object.values(visits)
    .map((v) => {
      const views = Object.values(v.views).sort((a, b) => a.time - b.time);
      return { ...v, views, seconds: views.reduce((sum, x) => sum + x.seconds, 0) };
    })
    .sort((a, b) => a.start - b.start);

  const pages = {};
  const sources = {};
  list.forEach((v) => {
    const source = v.from || 'Direct or unknown';
    sources[source] = (sources[source] || 0) + 1;
    v.views.forEach((x) => {
      const p = (pages[x.page] = pages[x.page] || { page: x.page, views: 0, seconds: 0 });
      p.views += 1;
      p.seconds += x.seconds;
    });
  });
  return {
    visits: list,
    seconds: list.reduce((sum, v) => sum + v.seconds, 0),
    pages: Object.values(pages).sort((a, b) => b.seconds - a.seconds),
    sources: Object.entries(sources).sort((a, b) => b[1] - a[1]),
  };
}

const plural_ = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const clock_ = (date, format) => Utilities.formatDate(date, ZONE, format);

function duration_(seconds) {
  if (seconds < 60) return `${seconds} s`;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return h ? `${h} h ${m} min` : `${m} min ${seconds % 60} s`;
}

const period_ = (since, now) => `${clock_(since, 'd MMM HH:mm')} to ${clock_(now, 'd MMM HH:mm')}`;

function text_(r, since, now) {
  const link = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  if (r.visits.length === 0) return `No visits from ${period_(since, now)}.\n\nAll data: ${link}`;
  return [
    `${plural_(r.visits.length, 'visit')}, ${duration_(r.seconds)} in total, from ${period_(since, now)}.`,
    '',
    'PAGES',
    ...r.pages.map((p) => `${PAGE_NAMES[p.page]}: ${plural_(p.views, 'view')}, ${duration_(p.seconds)}`),
    '',
    'CAME FROM',
    ...r.sources.map(([s, n]) => `${s}: ${n}`),
    '',
    'EVERY VISIT',
    ...r.visits.map(
      (v) =>
        `${clock_(v.start, 'd MMM HH:mm')}, ${duration_(v.seconds)}, ${v.from || 'direct or unknown'}, ${v.device}\n` +
        v.views.map((x) => `  ${PAGE_NAMES[x.page]}: ${duration_(x.seconds)}`).join('\n'),
    ),
    '',
    `All data: ${link}`,
  ].join('\n');
}

function html_(r, since, now) {
  const link = SpreadsheetApp.getActiveSpreadsheet().getUrl();
  const cell = 'padding:8px 12px 8px 0;border-bottom:1px solid #d5d9ea;vertical-align:top;text-align:left';
  const table = (head, rows) =>
    `<table style="border-collapse:collapse;width:100%"><tr>${head.map((h) => `<th style="${cell}">${h}</th>`).join('')}</tr>` +
    `${rows.map((row) => `<tr>${row.map((c) => `<td style="${cell}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
  const title = (t) => `<h2 style="font-size:18px;margin:28px 0 6px">${t}</h2>`;
  const page = (p) => `<a href="${SITE}${p}" style="color:#1b3bd1">${PAGE_NAMES[p]}</a>`;

  const body =
    r.visits.length === 0
      ? '<p>Nobody visited the site in this time.</p>'
      : title('Pages') +
        table(['Page', 'Views', 'Time'], r.pages.map((p) => [page(p.page), p.views, duration_(p.seconds)])) +
        title('Came from') +
        table(['Source', 'Visits'], r.sources) +
        title('Every visit') +
        table(
          ['Started', 'Time', 'Came from', 'Pages'],
          r.visits.map((v) => [
            clock_(v.start, 'd MMM HH:mm'),
            duration_(v.seconds),
            `${v.from || 'Direct or unknown'}<br>${v.device}`,
            v.views.map((x) => `${PAGE_NAMES[x.page]}: ${duration_(x.seconds)}`).join('<br>'),
          ]),
        );
  const headline = r.visits.length === 0 ? 'No visits' : `${plural_(r.visits.length, 'visit')}, ${duration_(r.seconds)} in total`;
  return (
    `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#10163a;max-width:640px">` +
    `<h1 style="font-size:24px;margin:0">${headline}</h1><p style="margin:4px 0 0;color:#4a5074">${period_(since, now)}</p>` +
    `${body}<p style="margin-top:28px"><a href="${link}" style="color:#1b3bd1">Open all the data</a></p></div>`
  );
}

function removeOld_(now) {
  const sheet = sheet_();
  const limit = now.getTime() - KEEP_DAYS * 24 * 3600 * 1000;
  const old = sheet.getDataRange().getValues().slice(1).filter((r) => r[0].getTime() < limit).length;
  if (old > 0) sheet.deleteRows(2, old); // rows are in time order
}
