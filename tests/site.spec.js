import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages } from '../scripts/pages.mjs';


for (const path of pages) {
  test.describe(`/${path}`, () => {
    test.beforeEach(({ page }) => page.goto(path));

    test('has no accessibility violations', async ({ page }) => {
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });

    test('every link, file and image on this site resolves', async ({ page, request, baseURL }) => {
      const targets = await page.$$eval('a[href], img[src]', (els) => els.map((e) => e.href || e.src));
      for (const t of new Set(targets.filter((t) => t.startsWith(baseURL)))) {
        const [address, hash] = t.split('#');
        const res = await request.get(address);
        expect(res.status(), t).toBe(200);
        if (hash) expect(await res.text(), t).toContain(`id="${hash}"`);
      }
    });

    for (const [device, width] of [['a small phone', 360], ['a tablet', 768], ['a laptop', 1280]]) {
      test(`fits ${device}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      });
    }

    test('loads without errors', async ({ page, baseURL }) => {
      const problems = [];
      page.on('pageerror', (e) => problems.push(e.message));
      page.on('response', (r) => r.url().startsWith(baseURL) && r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
      await page.reload({ waitUntil: 'load' });
      expect(problems).toEqual([]);
    });

    test('has a title, a description, one main heading and no unfinished text', async ({ page }) => {
      await expect(page).toHaveTitle(/Taona Gahadzikwa/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{40,}/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      expect(await page.locator('body').innerText()).not.toMatch(/\bTODO\b|\bTBD\b|lorem ipsum|\[YOUR |\bundefined\b|\bNaN\b|\[object /i);
    });

    test('has the logo and a way back to the home page', async ({ page }) => {
      const header = page.getByRole('banner');
      await expect(header.locator('svg.logo')).toBeVisible();
      await header.getByRole('link', { name: 'Home', exact: true }).click();
      await expect(page).toHaveURL(/SDET-SOLUTIONS-SITE\/$/);
    });
  });
}

test('choosing a scenario changes the steps and both phones', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'A swipe moves the carousel' }).click();
  await expect(page.getByText('When I swipe the carousel left')).toBeVisible();
  for (const platform of ['Android', 'iOS']) {
    const shot = page.getByAltText(`A swipe moves the carousel, on ${platform}`);
    await expect(shot).toBeVisible();
    await expect.poll(() => shot.evaluate((i) => i.naturalWidth)).toBeGreaterThan(0);
  }
});

test('the AI section comes first, with its picture', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Open Source AI selecting tests to run in CI Docker container');
  await expect(page.getByRole('img', { name: /free AI model reads the change/ })).toBeInViewport();
});

test('the services section lists every service and three ways to get in touch', async ({ page }) => {
  await page.goto('');
  await page.getByRole('navigation').getByRole('link', { name: 'Services' }).click();
  const section = page.locator('#services');
  await expect(section.getByRole('heading', { name: 'SDET Consulting Services' })).toBeInViewport();
  await expect(section.getByRole('listitem')).toHaveCount(7);
  for (const name of ['Hire me for SDET consulting', 'Discuss an automation project', 'Request a technical demonstration']) {
    await expect(section.getByRole('link', { name })).toHaveAttribute('href', /^mailto:taonagahadzikwa@gmail\.com\?subject=/);
  }
});

test('the health check has its own page in the menu', async ({ page }) => {
  await page.goto('');
  await page.getByRole('navigation').getByRole('link', { name: 'Health check' }).click();
  const section = page.locator('#health-check');
  await expect(page).toHaveURL(/health-check/);
  await expect(section.getByRole('heading', { level: 1 })).toHaveText('Your tests are green. Can you trust them?');
  for (const name of ['Home', 'Back to home']) {
    await page.getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(/SDET-SOLUTIONS-SITE\/$/);
    await page.goBack();
  }
  await expect(section.getByRole('link', { name: 'Request a health check' })).toHaveAttribute('href', /^mailto:taonagahadzikwa@gmail\.com\?subject=Test%20suite%20health%20check&body=/);
});

test('no link to GitHub is dead', async ({ page, request }) => {
  test.setTimeout(120_000);
  const links = new Set();
  for (const path of pages) {
    await page.goto(path);
    for (const l of await page.$$eval('a[href^="https://github.com/"]', (els) => els.map((e) => e.href.split('#')[0]))) links.add(l);
  }
  expect(links.size).toBeGreaterThan(0);
  const dead = [];
  // Only a definite "not found" counts, so a GitHub outage or rate limit cannot block a deployment.
  for (const link of links) {
    const status = await request.get(link, { timeout: 15_000 }).then((r) => r.status(), () => 0);
    if (status === 404 || status === 410) dead.push(`${status} ${link}`);
  }
  expect(dead).toEqual([]);
});
