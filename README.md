# Playwright CI/CD Demo – Playwright + Docker + GitHub Actions + Allure

A minimal, 100% free/open-source CI/CD test pipeline:

| Piece            | Tool                                   | File |
|------------------|----------------------------------------|------|
| Repository       | GitHub                                 | – |
| Tests            | Playwright (TypeScript)                | `tests/`, `playwright.config.ts` |
| Docker container | Official Playwright image              | `Dockerfile` (+ `container:` in the workflow) |
| CI/CD (yml)      | GitHub Actions                         | `.github/workflows/playwright.yml` |
| Report + UI      | Allure Report 3, hosted on GitHub Pages | `allurerc.mjs` |

```
push / PR / manual / nightly
        │
        ▼
GitHub Actions ──► Playwright Docker container ──► npx playwright test
        │                                              │
        │                                     allure-results/ (raw data)
        ▼                                              ▼
 GitHub Pages  ◄──────── allure generate ──────► allure-report/ (HTML UI)
```

---

## Step 1 – Run it locally (needs Node.js 20+)

```bash
npm ci
npx playwright install --with-deps chromium firefox
npm test                 # run tests
npm run report           # generate + open the Allure report in the browser
```

## Step 2 – Run it in Docker (optional, needs Docker Desktop / Rancher / Podman)

```bash
docker build -t playwright-ci-demo .
docker run --rm -v "$(pwd)/allure-results:/app/allure-results" playwright-ci-demo
npm run report
```

## Step 3 – Push to GitHub

1. Create a new repository on GitHub (e.g. `playwright-ci-demo`) – use your company org if required.
2. Push this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial Playwright CI/CD pipeline"
   git remote add origin https://github.com/<org-or-user>/playwright-ci-demo.git
   git push -u origin main
   ```

## Step 4 – Enable GitHub Pages (the report "interface")

Repository → **Settings → Pages → Build and deployment → Source: _GitHub Actions_**.

> Note: on a **private** repo, GitHub Pages needs a paid plan (Team/Enterprise). On GitHub Enterprise
> you can restrict Pages visibility to members of the organization. If Pages is not available,
> download the `allure-report` artifact from the run instead (see Step 5).

## Step 5 – Watch the pipeline

- **Actions** tab → *Playwright Tests + Allure Report* → see each run (green/red).
- Start manually with **Run workflow** (`workflow_dispatch`).
- After a run on `main`, the report is live at
  `https://<org-or-user>.github.io/playwright-ci-demo/`
  (link also shown on the `publish-report` job).
- Each run also has a downloadable **allure-report** artifact (kept 14 days).

## Step 6 – Add your own tests

Put new `*.spec.ts` files into `tests/` and change `baseURL` in `playwright.config.ts`
to your application. Use `npx playwright codegen <url>` to record tests by clicking through the app.

---

## What the workflow does

1. Triggers on push/PR to `main`, manually, and weekdays 06:00 UTC.
2. Runs the job **inside the Playwright Docker image** (browsers preinstalled, same image as `Dockerfile`).
3. `npm ci` → `npx playwright test` (Chromium + Firefox, 1 retry in CI, screenshots/video/trace on failure).
4. Generates the Allure report even when tests fail, uploads it as artifact and deploys it to GitHub Pages.

## Alternatives (if the company prefers other CI tools)

- **Jenkins**: use a Docker agent `mcr.microsoft.com/playwright:v1.65.2-noble`, run the same
  `npm ci && npx playwright test` steps, and publish with the *Allure Jenkins Plugin*.
- **Azure DevOps**: `azure-pipelines.yml` with `container: mcr.microsoft.com/playwright:v1.65.2-noble`,
  same commands, publish `allure-report` as a pipeline artifact or to an Azure Static Web App.

## Keeping versions in sync

When upgrading Playwright, update **three** places to the same version:
`package.json`, `Dockerfile` (`FROM` tag) and `.github/workflows/playwright.yml` (`container.image`).
