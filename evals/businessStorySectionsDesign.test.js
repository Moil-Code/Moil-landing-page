#!/usr/bin/env node
'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

describe('business story sections editorial system', () => {
  const page = read('app/(en)/business/BusinessPageContent.tsx');
  const css = read('app/(en)/business/business.css');
  const v2 = css.slice(css.indexOf('BUSINESS STORY SYSTEM'));

  // Redesign step 4 (2026-12-02, docs/LANDING_DASHBOARD_REDESIGN_STRATEGY.md):
  // Identity, Capabilities and Journey were cut. The brain, Moil 360 and plan &
  // research sections (evals/productSections.test.js) carry their content now.
  // Bilingual and the comparison keep this system.
  it('keeps the story system on bilingual and the comparison, and the cut sections stay cut', () => {
    assert.match(page, /id="bilingual" className="section-wrap business-system-section bilingual-v2"/);
    assert.match(page, /id="problem" className="business-system-section value-v2/);
    for (const id of ['identity', 'capabilities', 'journey']) {
      assert.doesNotMatch(page, new RegExp(`id="${id}"`), `#${id} was cut in the redesign`);
    }
    assert.equal((page.match(/business-section-header__rail/g) || []).length, 2);
  });

  it('uses a section-specific structure, not a generic card grid', () => {
    assert.match(page, /bilingual-v2__lab/);
  });

  it('locks exact brand orange to white text and icons on filled controls', () => {
    assert.match(v2, /--business-accent:\s*#FF6633/);
    assert.match(v2, /\.capability-registry__icon,[\s\S]*?color:\s*#FFFFFF;[\s\S]*?background:\s*var\(--business-accent\)/);
    assert.match(v2, /\.capability-registry__cta,[\s\S]*?color:\s*#FFFFFF;[\s\S]*?background:\s*var\(--business-accent\)/);
    // .jnum rests as an outline chip and FILLS on hover, so the filled control
    // to lock is the hover rule — the base rule is accent-on-tint, not white.
    assert.match(v2, /\.journey-v2 \.jstep:hover \.jnum\s*\{[^}]*color:\s*#FFFFFF;[^}]*background:\s*var\(--business-accent\)/s);
    assert.match(v2, /\.bilingual-v2 \.bislider__handle\s*\{[^}]*color:\s*#FFFFFF;[^}]*background:\s*var\(--business-accent\)/s);
  });

  it('keeps semantic regions and translated, language-aware content', () => {
    assert.match(page, /<header className="business-section-header/);
    assert.match(page, /t\.business\.bilingualSection\.tag/);
    assert.match(page, /appendLangToUrl\(getRegisterUrl\(\), currentLang\)/);
  });

  it('provides tablet and small-screen compositions without horizontal ghost columns', () => {
    assert.match(v2, /@media \(max-width:\s*960px\)/);
    assert.match(v2, /@media \(max-width:\s*680px\)/);
    assert.match(v2, /\.capability-registry\s*\{\s*grid-template-columns:\s*1fr;/s);
    assert.match(v2, /\.bilingual-v2 \.bilingual-highlights\s*\{\s*grid-template-columns:\s*1fr;/s);
  });
});
