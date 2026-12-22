# SDET solutions site

The portfolio site for my open-source test automation projects. It shows results from their latest CI runs, so nobody updates the mobile numbers by hand.

| Project | Repo |
| --- | --- |
| Mobile and API suite | [wdio-mobile-api-demo](https://github.com/taona89/wdio-mobile-api-demo) |
| Swagger to Postman | [swagger-to-postman-mcp](https://github.com/taona89/swagger-to-postman-mcp) |
| WebdriverIO boilerplate | [wdio_boilerplate](https://github.com/taona89/wdio_boilerplate) |
| Playwright boilerplate | [playwright_boilerplate](https://github.com/taona89/playwright_boilerplate) |

## Run it

You need Node.js 22. Java is needed only for `npm run results`.

```bash
npm install
npm run dev       # http://localhost:4321/SDET-SOLUTIONS-SITE
npm run results   # optional: fetch the latest results and build the Allure reports
npm run build
npx playwright install chromium
npm test          # accessibility, links, small-screen layout, the scenario viewer
```

## Change it

| To change | Edit |
| --- | --- |
| Name, email, LinkedIn | `src/data/site.js` |
| Home page | `src/pages/index.astro` |
| A project page | `src/pages/projects/` |
| Scenarios in the phone viewer | `src/data/scenarios.js` |
| Colours and type | `src/layouts/Base.astro` |

The results on the Playwright, WebdriverIO and Swagger to Postman pages are written in the page with their run date. Update them when those change.

## Test reports

`npm run results` builds an Allure report per project from the results its CI publishes: the `ci-android-results` and `ci-ios-results` branches of the mobile repo, and the `ci-results` branch of the others. The Reports page lists each one with its pass count and date. A project with no published results links to its CI runs instead.

## Hosting

`.github/workflows/deploy.yml` builds and tests the site on every push and once a day, then deploys `main` to GitHub Pages. It deploys only once Pages is on: **Settings, Pages, Source: GitHub Actions**.

For a custom domain, set `SITE_BASE=/` and `SITE_URL=https://your-domain` for the build step.
