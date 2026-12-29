import fs from 'node:fs';

export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
/** Link to a page or file of this site, whatever path it is hosted under. */
export const url = (p = '') => base + p;

export const me = {
  name: 'Taona Gahadzikwa',
  email: 'taonagahadzikwa@gmail.com',
  linkedin: 'https://www.linkedin.com/in/taona-gahadzikwa-4832a721/',
  github: 'https://github.com/taona89',
};

/** Opens an email to me with the subject, and optionally the first lines, filled in. */
export const mail = (subject, body) =>
  `mailto:${me.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

export const healthCheck = mail(
  'Test suite health check',
  'Hi Taona,\r\n\r\nWe would like a health check of our automated tests.\r\n\r\nTools we use:\r\nRoughly how many tests:\r\nWhat worries us most:\r\n',
);

export const day = (iso) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Latest Allure report for a project, or null when none is built (scripts/fetch-results.mjs). */
export const report = (name) => {
  const file = `public/reports/${name}/widgets/summary.json`;
  if (!fs.existsSync(file)) return null;
  const { statistic: s, time } = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { ...s, date: new Date(time.stop).toISOString().slice(0, 10), url: url(`reports/${name}/index.html`) };
};
