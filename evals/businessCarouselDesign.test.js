const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

describe('reference testimonial carousel and finished work', () => {
  const page = read('app/(en)/business/BusinessPageContent.tsx');
  const carousel = read('app/(en)/business/components/TestimonialCarousel.tsx');
  const css = read('app/(en)/business/business.css');

  it('uses the original sourced quotes, dated provenance, and no invented ratings', () => {
    assert.match(page, /businessReviews\(\)\.map/);
    assert.match(page, /testimonial: review\.text/);
    assert.match(page, /review\.displayDate\[currentLang\]/);
    assert.match(page, /writtenInEnglishLabel/);
    assert.doesNotMatch(page, /★★★★★/);
    assert.doesNotMatch(page, /testimonialImages\[i %/);
  });
  it('keeps duplicate loop content out of the accessibility tree', () => {
    assert.match(carousel, /review-carousel__clone" aria-hidden="true" inert/);
    assert.match(carousel, /role="region" aria-roledescription/);
    assert.match(carousel, /tabIndex=\{0\}/);
  });
  it('can pause motion and stops it offscreen or in a hidden tab', () => {
    assert.match(carousel, /aria-pressed=\{paused\}/);
    assert.match(carousel, /IntersectionObserver/);
    assert.match(carousel, /document\.hidden/);
    assert.match(carousel, /removeEventListener\('visibilitychange', sync\)/);
    assert.match(css, /\.review-carousel__viewport:focus-within[^{]*\{ animation-play-state: paused;/);
  });
  it('uses a seamless rightward loop with swipe and reduced-motion alternatives', () => {
    assert.match(css, /@keyframes reviews-drift \{ from \{ transform: translateX\(-50%\); \} to \{ transform: translateX\(0\);/);
    const reduced = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
    assert.match(reduced, /\.review-carousel__track \{ animation: none;/);
    assert.match(reduced, /overflow-x: auto/);
    assert.match(reduced, /\.review-carousel__clone, \.review-carousel__pause \{ display: none;/);
  });
  it('the finished-work list is gone; its CTA style lives on in the positioning sections', () => {
    // Removed 2026-11-30 (owner call): "One place. Seven jobs" carries the breadth.
    assert.doesNotMatch(page, /t\.business\.made\./);
    assert.doesNotMatch(page, /data-signup-cta="finished-work"/);
    assert.match(css, /\.made__cta \{/);
  });
});
