# Automated deployment (GitHub Actions → SSH → PM2) — STAGEBETA ONLY

This repository is **Moil-Landing-Page-Staging**. It deploys the landing
page to **stagebeta**, not to www.moilapp.com / moilapp.com.

- leftover-4 dest HOLD. leftover-6 OFF.
- Do **not** fire Moil-Code/Moil-landing-page (production landing) GHA/SSM.
- Do **not** point SSM at www. The production SSM workflow that was copied
  onto this repo (`environment: production`, `deploy-landing-production`,
  `SSM_INSTANCE_ID`) is gone.

A push or merge to `main` **deploys** (see "SERVER_SSH_KEY is present on this repo,
and main auto-deploys" below): the push runs the test suite as the gate, then
deploys over SSH. `workflow_dispatch` (**Actions -> Deploy to stagebeta -> Run
workflow**) remains for re-runs and rollbacks. Pull requests run the tests only
(owner decision 2026-11-26, reversing the 2026-11-23 "main only" rule) and never
deploy.

The runner pipes `.github/deploy.sh` over SSH — the same transport
Business-plan-Staging / Users-API already use to reach the stagebeta host
(`SERVER_SSH_KEY`). The script pulls the commit, installs if the lockfile
moved, **builds** with stagebeta origins, reloads PM2, and health-checks.
A failed health check rolls back (rebuilds the previous commit).

| File | Role |
|---|---|
| `.github/workflows/deploy.yml` | push to `main` + `workflow_dispatch`, SSH, `environment: staging` |
| `.github/workflows/tests.yml` | The gate (`workflow_call`ed by deploy on every push to `main`; `pull_request` runs it on PRs since 2026-11-26; `workflow_dispatch` by hand) |
| `.github/deploy.sh` | Everything that happens **on the server** |
| `ecosystem.config.js` | The PM2 process definition |
| `scripts/indexnow.mjs` | Runs after a healthy reload when `INDEXNOW_SUBMIT=1` is set on the host: submits the served sitemap's URLs to IndexNow (Bing, Yandex, Naver, Seznam). Off by default because stagebeta's sitemap lists production URLs. `npm run indexnow -- --dry-run` prints the payload. The key file `public/<key>.txt` must be served at `https://www.moilapp.com/<key>.txt`. |

## SERVER_SSH_KEY is present on this repo, and main auto-deploys

This repo's deploy workflow was once a copy of production landing SSM
(OIDC + `SSM_INSTANCE_ID` + `environment: production`). There is no proof
that instance is stagebeta, so SSM stays unwired — SSH is the transport.

The stagebeta SSH secrets (`SERVER_SSH_KEY`, `SERVER_HOST`, `SERVER_USER`,
`APP_PATH`, `PM2_NAME`) are in place, so **a merge to `main` deploys**.
`workflow_dispatch` remains for re-runs and rollbacks.

That trigger is safe because of the preflight, not because someone is
watching: if any of those secrets goes missing, "Check deploy
configuration" fails there and **nothing on any host is touched** — it
never proceeds on an empty value and silently falls back to whatever
transport is left wired. It also refuses a `SERVER_HOST` that looks like
production. `evals/stagebetaDeploy.test.js` pins both, so removing the
preflight fails CI rather than quietly re-arming the original hazard.

Do not guess instance IDs. Secret names come from Business-plan-Staging
and point at the stagebeta host that already serves Next behind nginx
(`/` → `/business`).

## Stagebeta Next build env

Next inlines `NEXT_PUBLIC_*` at **build** time. Unset
`NEXT_PUBLIC_REGISTER_ORIGIN` falls back to production
`https://business.moilapp.com`. `deploy.sh` **refuses** a build that is
not exactly:

```
PLAN_API_ORIGIN=https://stagebeta.moilapp.com
NEXT_PUBLIC_REGISTER_ORIGIN=https://employer-beta.moilapp.com
```

Put those in `.env.local` on the host (gitignored). CI's Build step
exports the same pair so the PR compile matches what stagebeta will
serve. `/api` `/plan` `/mail` stay on Node (nginx); Next only rewrites
`/plan/preview` and `/plan/preview/:slug`.

Do not bake `www.moilapp.com`, `business.moilapp.com`, or `ai.moilapp.com`
into the stagebeta bundle.

## Secrets and variables

**Settings → Secrets and variables → Actions.** Secrets:

| Name | Value |
|---|---|
| `SERVER_HOST` | stagebeta hostname or IP — **not** www |
| `SERVER_USER` | SSH user that owns the checkout |
| `SERVER_SSH_KEY` | the **private** key, entire file including the BEGIN/END lines |
| `APP_PATH` | absolute path of the checkout on stagebeta |
| `PM2_NAME` | the PM2 process name |
| `SERVER_KNOWN_HOSTS` | *optional but recommended* — `ssh-keyscan -p 22 <host>` output |

Variables:

| Name | Default | Meaning |
|---|---|---|
| `SERVER_SSH_PORT` | `22` | SSH port |
| `DEPLOY_BRANCH` | `main` | branch the server checks out |
| `DEPLOY_HEALTH_URL` | `http://127.0.0.1:3000/business` | polled on the host after reload |
| `DEPLOY_ROLLBACK` | `1` | `0` disables the automatic rollback |

Also create the **`staging`** environment (Settings → Environments) and
restrict Deployment branches to `main`. Do **not** create or use a
`production` environment on this repo.

## Server prep (once)

```bash
sudo -iu <deploy user>

git clone git@github.com:Moil-Code/Moil-Landing-Page-Staging.git /srv/moil-landing-page
cd /srv/moil-landing-page && git checkout main

# .env.local — gitignored. Required before the first yarn build:
#   PLAN_API_ORIGIN=https://stagebeta.moilapp.com
#   NEXT_PUBLIC_REGISTER_ORIGIN=https://employer-beta.moilapp.com
vim .env.local

corepack enable    # or: npm i -g yarn

yarn install --frozen-lockfile
yarn build
PM2_NAME=<your PM2_NAME> pm2 startOrReload ecosystem.config.js --update-env
pm2 save
pm2 startup
```

Give the server a read-only deploy key on this repo so `git fetch` works.
The public half of `SERVER_SSH_KEY` goes in the deploy user's
`~/.ssh/authorized_keys` on stagebeta.

## Day-to-day

```bash
# Deploy by hand — identical to what CI does:
APP_PATH=$PWD PM2_NAME=<name> \
  PLAN_API_ORIGIN=https://stagebeta.moilapp.com \
  NEXT_PUBLIC_REGISTER_ORIGIN=https://employer-beta.moilapp.com \
  bash .github/deploy.sh
```

A red deploy run means one of three things: the eval suite failed
(nothing reached the server), SSH failed (the server is untouched), or
the health check failed (the server rolled itself back).

## Promote staging code to the production repository

Use the promotion wizard from either the staging checkout or the production
checkout. It verifies both SSH remotes, updates both `main` branches, merges
staging into a temporary production promotion branch, runs the complete test
suite and production build, creates a recovery branch, and asks before pushing.
It never force-pushes production.

```bash
npm run promote:production
```

For a validation run that does not push:

```bash
npm run promote:production -- --dry-run
```

After the process is familiar, the final confirmation can be skipped:

```bash
npm run promote:production -- --yes
```

The checkouts are discovered as sibling directories named
`Moil-Landing-Page-Staging` and `Moil-landing-page`. Override either location
when necessary:

```bash
STAGING_DIR=/path/to/staging PRODUCTION_DIR=/path/to/production \
  npm run promote:production
```

The configured GitHub SSH key is `~/.ssh/id_ed25519_andres`. If it has a
passphrase and is not already loaded, the wizard calls `ssh-add` and prompts
for the passphrase locally. The passphrase is never written to a file.

This promotes Git history into the production repository. It does not bypass
or replace the production repository's deployment workflow.

The promotion deliberately preserves production's deployment script, GitHub
workflows, documentation, production application origins, and production-only
safety tests. Stagebeta-only deployment and link tests are removed from the
production merge result before validation. This boundary prevents a staging
merge from retargeting production users to beta applications or replacing the
production SSM deployment with the stagebeta SSH deployment.
