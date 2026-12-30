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
npm run results   # optional: fetch the latest results and build the Allure reports (needs the gh CLI, signed in)
npm run build
npx playwright install chromium
npm test          # accessibility, links, small-screen layout, the scenario viewer
```

## Tests before every deployment

Every change is built and tested first. If a test fails, nothing is deployed and the live site stays as it was. After a deployment, every page is opened on the live site.

New pages are tested without being listed anywhere. For each page the tests check accessibility, links, files and images, three screen sizes, script errors, the title and headings, unfinished text, and the way back home. A new feature needs its own test in `tests/`.

## Change it

| To change | Edit |
| --- | --- |
| Name, email, LinkedIn | `src/data/site.js` |
| Home page | `src/pages/index.astro` |
| A project page | `src/pages/projects/` |
| Skills | `src/data/skills.js` |
| Scenarios in the phone viewer | `src/data/scenarios.js` |
| Colours and type | `src/layouts/Base.astro` |

The results on the Playwright, WebdriverIO and Swagger to Postman pages are written in the page with their run date. Update them when those change.

## Test reports

`npm run results` builds an Allure report per project from the results its CI publishes: the `ci-android-results` and `ci-ios-results` branches of the mobile repo, and the `ci-results` branch of the others. The Reports page lists each one with its pass count and date. A project with no published results links to its CI runs instead.

## How results get here

1. A change to the test code in a project repo starts its CI.
2. CI publishes the results to a branch of that repo.
3. Every hour, this repo's workflow checks for new results or a changed CI status, and rebuilds the site if there are any.

The CI balloon beside each title shows the last finished run on the project's default branch. Runs that GitHub cancelled for lack of a machine are skipped, because no test failed in them. A project without CI has no balloon. To update the site at once, run **Build, test and deploy** from the Actions tab.

GitHub pauses scheduled workflows after 60 days without activity in a repo. If that happens, turn it back on in the Actions tab.

## Visits

The site can measure visits and email a report each morning at 7:00 South African time. The address it sends to is in `src/data/visits.json`; leave that empty to turn it off. See [visits/README.md](visits/README.md).

## Hosting

`.github/workflows/deploy.yml` builds and tests the site on every push, then deploys `main` to GitHub Pages. It deploys only once Pages is on: **Settings, Pages, Source: GitHub Actions**.

For a custom domain, set `SITE_BASE=/` and `SITE_URL=https://your-domain` for the build step.
