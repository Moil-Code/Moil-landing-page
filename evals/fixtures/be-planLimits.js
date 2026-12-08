/*
 * COMMITTED PIN of the backend's tier quantities: what `utils/planLimits.js`
 * (Business-plan-Staging) actually enforces, plus `dropTargets.PROMOTABLE_PLATFORMS`,
 * the networks the automatic month is STAGED AND PROMOTED to (never the frozen
 * `FAN_OUT_ALIASES.both` alias, which answers a different question).
 *
 * CI has no sibling checkout, so THIS file is what CI compares
 * src/common/seo/tierLimits.ts against (evals/pricingCopy.test.js (c)); the live
 * backend is compared only where a sibling clone exists (loud skip otherwise).
 * `null` for generatedPhotosPerWeek is the backend's UNLIMITED.
 *
 * REFRESH after a backend change to planLimits.js or dropTargets.js:
 *   1. Clone/update Business-plan-Staging beside this repo (or set the
 *      sibling path as evals/pricingCopy.test.js resolves it).
 *   2. Run `npm test`: the "pin matches the live backend" check prints the
 *      expected-vs-actual numbers when this file is stale.
 *   3. Copy the live values here, update src/common/seo/tierLimits.ts to the
 *      same numbers, set pinnedOn, and re-run `npm test`.
 * Never edit one of the two without the other.
 */
module.exports = {
  "pinnedFrom": "Business-plan-Staging/utils/planLimits.js + service/content360/dropTargets.js",
  "pinnedOn": "2026-11-26",
  "professional": {
    "postsPerWeek": 3,
    "generatedPhotosPerWeek": 3,
    "brollReelsPerWeek": 0,
    "generativeVideosPerMonth": 0,
    "autoPromote": false,
    "platforms": [
      "instagram",
      "facebook"
    ]
  },
  "marketing_pro": {
    "postsPerWeek": 7,
    "generatedPhotosPerWeek": null,
    "brollReelsPerWeek": 3,
    "generativeVideosPerMonth": 15,
    "autoPromote": true,
    "platforms": [
      "instagram",
      "facebook",
      "linkedin"
    ]
  },
  "autopilotPlatforms": [
    "instagram",
    "facebook",
    "linkedin"
  ]
};
