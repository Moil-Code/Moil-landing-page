"use strict";
// Secret-scan config gate (audit N30-02-SEC09 / N30-02-PLAN22, 2026-11-30).
// Pins what the workflow and the gitleaks config must keep true.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const WORKFLOW = fs.readFileSync(path.join(ROOT, ".github/workflows/secret-scan.yml"), "utf8");
const CONFIG = fs.readFileSync(path.join(ROOT, ".gitleaks.toml"), "utf8");
const PR_TRIGGER_EXPECTED = true;

function onBlock(text) {
  const m = text.match(/^on:\n((?:[ \t]+.*\n|\n)+)/m);
  return m ? m[1] : "";
}

test("trigger policy: push to main and manual run, pull_request only where the repo's CI has it", () => {
  const on = onBlock(WORKFLOW);
  assert.match(on, /^  push:\n    branches: \[main\]/m);
  assert.match(on, /^  workflow_dispatch:/m);
  assert.equal(/^  pull_request:/m.test(on), PR_TRIGGER_EXPECTED);
  assert.doesNotMatch(on, /pull_request_target/);
  assert.match(WORKFLOW, /permissions:\n  contents: read/);
});

test("gitleaks is a pinned release verified by SHA-256, not an unpinned action", () => {
  assert.match(WORKFLOW, /GITLEAKS_VERSION: \d+\.\d+\.\d+/);
  assert.match(WORKFLOW, /GITLEAKS_SHA256: [0-9a-f]{64}/);
  assert.match(WORKFLOW, /sha256sum -c -/);
  assert.doesNotMatch(WORKFLOW, /gitleaks\/gitleaks-action/);
  assert.doesNotMatch(WORKFLOW, /continue-on-error/);
  assert.doesNotMatch(WORKFLOW, /\|\| true/);
  assert.match(WORKFLOW, /--redact/);
});

test("the config extends the default rules", () => {
  assert.match(CONFIG, /^\[extend\]\s*\nuseDefault = true/m);
});

test("every allowlist entry is one exact, anchored file and has a reason comment", () => {
  assert.doesNotMatch(CONFIG, /^regexes\s*=/m, "no value regex allowlists");
  assert.doesNotMatch(CONFIG, /^stopwords\s*=/m);
  assert.doesNotMatch(CONFIG, /^\s*(commits|targetRules)\s*=/m);
  const lines = CONFIG.split("\n");
  const entries = [];
  lines.forEach((line, i) => {
    const m = line.match(/^\s*'''(.*)'''\s*,?\s*$/);
    if (m) entries.push({ pattern: m[1], i });
  });
  for (const { pattern, i } of entries) {
    assert.match(pattern, /^\^[A-Za-z0-9_@\-\\.\/\[\]]+\$$/, `not anchored/exact: ${pattern}`);
    assert.doesNotMatch(pattern, /\.\*|\.\+|\(|\||\?|\*|\+/, `wildcard in: ${pattern}`);
    assert.doesNotMatch(pattern, /\/\$$/, `directory: ${pattern}`);
    // a reason comment sits directly above the entry or the group it belongs to
    let j = i - 1;
    while (j >= 0 && /^\s*'''/.test(lines[j])) j--;
    assert.match(lines[j] || "", /^\s*#/, `no reason comment above: ${pattern}`);
  }
});

// A revoked secret stays in history (never rewritten), so the full-history scan
// would fail on it forever. .gitleaksignore skips that ONE finding by its full
// fingerprint, so the file it sits in is still scanned in every other commit.
test(".gitleaksignore skips exact findings only (commit:file:rule:line), each with a reason", () => {
  const file = path.join(ROOT, ".gitleaksignore");
  assert.ok(fs.existsSync(file), ".gitleaksignore is missing");
  assert.doesNotMatch(WORKFLOW, /--gitleaks-ignore-path/, "the scan reads .gitleaksignore from the repo root");
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const isEntry = (l) => l.trim() !== "" && !l.trim().startsWith("#");
  const entries = [];
  lines.forEach((line, i) => {
    if (isEntry(line)) entries.push({ entry: line.trim(), i });
  });
  for (const { entry, i } of entries) {
    assert.match(
      entry,
      /^[0-9a-f]{40}:[^:\s]+:[a-z0-9-]+:[1-9]\d*$/,
      `not one exact finding (full commit SHA:file:rule:line): ${entry}`,
    );
    let j = i - 1;
    while (j >= 0 && isEntry(lines[j])) j--;
    assert.match(lines[j] || "", /^\s*#\s*\S/, `no reason comment above: ${entry}`);
  }
});
