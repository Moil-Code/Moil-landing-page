# Secret scan, 2026-11-30: Moil-Landing-Page-Staging

Audit items N30-02-SEC09 and N30-02-PLAN22. Tool: gitleaks 8.21.2 with the repo's own config, default rules plus exact-file allowlists. Scope: full history, all refs, 438 commits (clone unshallowed). This file lists rule, file, commit and action only. No matched text is recorded here or anywhere else; a leaked value is never copied into a report, ticket or commit message.

Findings before allowlisting: 2 (2 distinct rule/file/commit rows). Still failing after the config (the "rotate" and "confirm" rows): 1.

| Rule | File | Commit | Date | Action |
| --- | --- | --- | --- | --- |
| gcp-api-key | src/candidate/components/search.tsx | f232fb454 | 2025-10-10 | rotate |
| generic-api-key | scripts/indexnow.mjs | cda17b47d | 2026-09-07 | allowlisted |

## Actions

- **allowlisted**: `scripts/indexnow.mjs`: the IndexNow key is public by design (it is also served as a file under `public/`). Exact-file entry.
- **rotate**: the Google API key in `src/candidate/components/search.tsx` (commit above, 2025-10-10). Revoke it at Google. `CLAUDE.md` also says `NEXT_PUBLIC_GOOGLE_API_KEY_2` must be unset in Vercel and revoked at Google, because a key no longer read is not a key no longer valid; check `NEXT_PUBLIC_GOOGLE_API_KEY_1` the same way. Any `NEXT_PUBLIC_` value ships to every browser.

The workflow `secret-scan.yml` shows the still-failing rows in its job summary and fails the job until each is rotated (history is not rewritten) or the owner confirms it fake and adds an exact-file allowlist entry with a reason.
