# JobXpa CI/CD Architecture

## Branch Strategy
- **`dev`** — Integration / staging branch. All feature and fix pull requests merge into `dev`.
- **`prod`** — Production branch (`https://jobxpa.com`). Only tested promotions from `dev` merge into `prod`.

## Pipeline Flow

```mermaid
flowchart LR
    F["Feature Branch"] --> PR1["PR to dev"]
    PR1 --> CI1["ci.yml (Backend + Frontend + Gate)"]
    CI1 --> DEV["dev branch"]
    DEV --> CDD["cd-dev.yml (Staging Artifacts & Hook)"]
    DEV --> PR2["PR to prod"]
    PR2 --> CI2["ci.yml (Full Gate)"]
    CI2 --> PROD["prod branch"]
    PROD --> CDP["cd-prod.yml (Env Gate + Verify + Deploy + Healthcheck)"]
```

## Workflows

| File | Trigger | Purpose |
| --- | --- | --- |
| `.github/workflows/ci.yml` | PR / push to `dev`, `prod` | Path-filtered Maven build/test (with Postgres 16), Next.js `tsc`, ESLint, `build`, advisory `npm audit`, single `CI Gate` check |
| `.github/workflows/cd-dev.yml` | Push to `dev` / manual | Packages backend JAR & frontend build, uploads artifacts, triggers optional dev deploy webhooks |
| `.github/workflows/cd-prod.yml` | Push to `prod` / manual | Re-verifies backend & frontend under `production` environment gate, uploads artifacts, triggers optional deploy webhooks, runs healthcheck |

## Create & Push Branches Locally
Run in your terminal (sandboxed environments cannot write `.git/refs`):

```bash
git branch dev
git branch prod
git push -u origin dev prod
```

## GitHub Settings to Enable
1. **Environments** (`Settings → Environments`):
   - `dev`: add variables/secrets below as needed.
   - `production`: enable **Required reviewers** before production deploys run.
2. **Branch Protection** (`Settings → Branches`) for both `dev` and `prod`:
   - Require a pull request before merging.
   - Require status check **`CI Gate`**.
   - Block force pushes and deletions.

## Secrets & Variables (Optional until hosting is connected)

| Name | Type | Environment | Purpose |
| --- | --- | --- | --- |
| `DEPLOY_HOOK_BACKEND_DEV` | Secret | `dev` | Webhook URL to deploy staging backend |
| `DEPLOY_HOOK_FRONTEND_DEV` | Secret | `dev` | Webhook URL to deploy staging frontend |
| `DEV_APP_URL` | Variable | `dev` | Staging frontend URL (sets `NEXT_PUBLIC_APP_URL`) |
| `DEPLOY_HOOK_BACKEND_PROD` | Secret | `production` | Webhook URL to deploy production backend |
| `DEPLOY_HOOK_FRONTEND_PROD` | Secret | `production` | Webhook URL to deploy production frontend |
| `HEALTHCHECK_URL_PROD` | Variable | `production` | Health endpoint probed after prod deploy |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Variable | `production` | Google Search Console verification code |
| `NEXT_PUBLIC_BING_VERIFICATION` | Variable | `production` | Bing Webmaster verification code |
