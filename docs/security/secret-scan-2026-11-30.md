# Secret scan, 2026-11-30: Moil-Landing-Page-Staging

Audit items N30-02-SEC09 and N30-02-PLAN22. Tool: gitleaks 8.21.2 with the repo's own config, default rules plus exact-file allowlists. Scope: full history, all refs, 438 commits (clone unshallowed). This file lists rule, file, commit and action only. No matched text is recorded here or anywhere else; a leaked value is never copied into a report, ticket or commit message.

Findings before allowlisting: 2 (2 distinct rule/file/commit rows). Still failing after the config (the "rotate" and "confirm" rows): 1.

| Rule | File | Commit | Date | Action |
| --- | --- | --- | --- | --- |
| gcp-api-key | src/candidate/components/search.tsx | f232fb454 | 2025-10-10 | rotate (revoked 2026-12-03, finding skipped: see below) |
| generic-api-key | scripts/indexnow.mjs | cda17b47d | 2026-09-07 | allowlisted |

## Actions

- **allowlisted**: `scripts/indexnow.mjs`: the IndexNow key is public by design (it is also served as a file under `public/`). Exact-file entry.
- **rotate**: the Google API key in `src/candidate/components/search.tsx` (commit above, 2025-10-10). Revoke it at Google. `CLAUDE.md` also says `NEXT_PUBLIC_GOOGLE_API_KEY_2` must be unset in Vercel and revoked at Google, because a key no longer read is not a key no longer valid; check `NEXT_PUBLIC_GOOGLE_API_KEY_1` the same way. Any `NEXT_PUBLIC_` value ships to every browser.

## Pull request #30, 2026-12-02

The pull-request scan (the 14 commits the PR adds) found 1. The job summary was not read here: the row below was traced from the lines the PR adds, so the rule name is inferred.

| Rule | File | Commit | Date | Action |
| --- | --- | --- | --- | --- |
| generic-api-key (inferred) | research/positioning-plan-2026-11-24.html | 5534145 | 2026-11-24 | allowlisted |

- **allowlisted**: `research/positioning-plan-2026-11-24.html`, a static research page. The match is the name of the browser-storage entry its QA checklist saves ticks under, held in a variable called `KEY`. It is not a credential. The owner confirmed it fake on 2026-12-02. Exact-file entry. The pull request's next scan passed (2026-12-02), so the finding was in this file.

## Full-history scan on main, 2026-12-03

The scan after #30 merged (a push to `main` scans the whole history) still failed, as it had since 2026-11-30, on the one "rotate" row above: the Google API key added to `src/candidate/components/search.tsx` in `f232fb454` and removed from the code three days later in `cabd10f` (2025-10-13). A search of the whole history for Google, GitHub, AWS, Slack, Stripe and OpenAI key shapes and private-key blocks found no other commit.

- **revoked**: the owner confirmed the key revoked at Google on 2026-12-03. History is not rewritten, so the finding is skipped by its exact fingerprint (full commit SHA, file, rule, line) in `.gitleaksignore`, with the reason above it. The file is NOT allowlisted: `search.tsx` is still scanned in every other commit, so a new key in it fails the scan. `evals/secretScan.test.js` pins every `.gitleaksignore` entry to that four-part form with a reason.
- Not checked here: whether `NEXT_PUBLIC_GOOGLE_API_KEY_2` is unset in Vercel and revoked, and whether `NEXT_PUBLIC_GOOGLE_API_KEY_1` is restricted by HTTP referrer (the "rotate" action above). Neither value is in the repo, so the scan cannot see either.

The workflow `secret-scan.yml` shows the still-failing rows in its job summary and fails the job until each is rotated (history is not rewritten) or the owner confirms it fake and adds an exact-file allowlist entry with a reason. A rotated secret that stays in history is skipped by its exact finding in `.gitleaksignore`, never by allowlisting its file.
