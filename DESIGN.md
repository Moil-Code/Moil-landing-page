# Design rules

The rules every page on the marketing site follows. The system itself lives in
`app/business/business.css` and the `/business` components; new pages reuse those
classes rather than building their own palette (see `app/free-trial/` for a page built
that way). Background and reasoning for the mid-page sections:
[`docs/BUSINESS_STORY_SECTIONS_REDESIGN.md`](docs/BUSINESS_STORY_SECTIONS_REDESIGN.md).

## Color

### White text on orange

**Anything filled with orange carries white text and white icons.** Buttons, numbered
nodes, icon tiles, badges, chat bubbles: if the fill is orange, the content on it is
`#FFFFFF`. Never dark text on orange, including when a brief or an outside design asks
for it.

- The action orange is `#FF6633` (`--business-accent`, and `--orange` inside
  `.business-system-section`). Hover is `#FF7A40`.
- Orange is the only primary action color on a page. One label, one color for the
  main action.
- Contrast: white on `#FF6633` is about 2.9:1, below WCAG AA (4.5:1) for normal text.
  That is a known, accepted trade-off of the brand pairing. Keep text on orange
  **bold (700+) and at least 15px**, keep buttons at least 49px tall (56px on ad
  landing pages), and never put body copy or fine print on an orange fill.

### Other tokens

| Token | Value | Use |
|---|---|---|
| Action orange | `#FF6633` | Primary buttons, icon tiles, numbered nodes, accent words in headlines (`.business-accent-text`). |
| Purple | `#5843BE` | Hero accent word (`.business-hero h1 strong`), eyebrows, focus outlines |
| Light purple | `#B2A0FF` / `--purple-light` | Purple accents in dark mode, `#final .fl-p` |
| Surfaces, text, rules | `--bg`, `--surface`, `--surface2`, `--text`, `--text2`, `--text3`, `--border`, `--business-rule` | Always the theme variables, so light and dark mode both work |

### The dashboard look on `/business` (2026-12-02)

`/business` takes its LAYOUT from the Venture CRM UI kit in Figma and nothing else (plan in
`docs/LANDING_DASHBOARD_REDESIGN_STRATEGY.md`). The colours and type above still apply in full:
orange accent words, purple eyebrows, purple-tinted surfaces, the site font. The owner corrected
this on 2026-12-02 after a first pass copied the kit's greys and fonts.

What the kit supplies, scoped to `.vx-page` in `app/(en)/business/venture.css` so the other
pages that share `business.css` are untouched:

- The kit's corners: 4px on cards, buttons, badges and fields; 8px only on large framed panels
  (the job directory, the request card, the pricing stage). Pills (labels, status) stay round.
- Flat cards: a 1px `--border` and almost no shadow. No lift on hover.
- Sentence-case headlines.
- The kit's button (Figma "Button Styles"): 4px corners, 18px side padding, an 8px gap for an icon.
  Primary is the kit's "stylized" button in orange: a 1px darker ring (`#E2521C`), a 4px soft
  halo and a light top edge, white bold text of 16px (15px minimum), 50px tall. Secondary is the
  kit's "secondary border": surface fill with a 1px `--text` outline. Hover only lightens the fill.
- Section labels (`.section-tag`) are pills with purple text and an orange dot.
- Kit badges: 4px corners, 12px semibold, a tint with its own ink (purple on `--purple-dim`,
  `#C2410C` on a 10% orange tint). Status pills are round with a 6px dot.
- "One place" (`.vx-team`) is a directory beside a profile card, and "Run by Moil" (`.vx-flow`) is a
  timeline beside a task card with three rule cards; "never" is the one dark card.

Product pictures copy the live Moil app, not the kit (measured on the app on 2026-12-02). They are
mock UI in HTML (`components/venture/VentureUI.tsx`):

- The app's top bar (Moil logo, orange PRO pill, orange `/ CRM` crumb) and sidebar
  (`← Moil`, app title, "Jump to… Ctrl /", groups in grey caps, the active item orange on `#FFF3EF`).
- 4px corners, black-outlined secondary buttons, purple `#5843BD` primary buttons, tabs and charts.
- The app's own labels in both languages (the Spanish ones from the app's translation file).
- They are pictures, not controls: `role="img"` with a label, buttons are spans, and every name
  and figure is invented. Never copy a real workspace.

### Product pages (`/products/*`, 2026-12-02)

One page per product: `/products/crm`, `/products/money`, `/products/business-plan`,
`/products/moil-360`, with Spanish drafts at `/es/productos/{crm,dinero,plan-de-negocio,moil-360}`.

- **One list.** `TOOL_PAGES` in `app/(en)/business/productLinks.js` feeds the top-bar Products
  menu, the phone menu, both footers, the sitemap and the pages. Add a product there, not in a menu.
- **Outside `/business` on purpose.** `app/(en)/business/layout.tsx` prints the /business FAQPage,
  Article and HowTo on every route under it. The product pages print their own WebPage,
  BreadcrumbList and an FAQPage built from the questions they show (`products/toolSeo.tsx`).
- **Same look as `/business`.** The shell is `.vx-page tp-page`; page styles live in
  `app/(en)/products/products.css`, every rule scoped under `.tp-page`. The pictures are the
  /business mocks (`CrmMock`, `MoneyMock`, `Moil360Mock`, `PlanMock` in `ProductSections.tsx`),
  reused, not redrawn.
- **Every section is linear** (owner, 2026-12-02): a centred header (tag, headline with one accent
  span, sub line), then ONE wide picture or ONE row, never two columns side by side. That includes
  the FAQ (one centred column of answers, the contact line under it).
- **Page order:** hero (crumb, badge, h1 with one accent span, two buttons, trust line, mock) →
  "In short" answer card → **the agent** (the Co-founder chat doing this product's work, the example
  asks as a row of quotes, then the done / waits / never rule cards) → **a look inside** (three more
  screens of the product, one tab each: `ToolTour.tsx`) → six feature cards → three steps in a row →
  the other products, each with its picture → FAQ (8 or more) → dark closing band.
- **Show the product.** The tour screens follow the mock rules above. Every screen is in the HTML
  (inactive ones carry `hidden`), so a reader with no JavaScript and a crawler get all of them.
  The business plan page shows a whole example plan (overview, market, financials) for an
  invented painting company; `PlanDocMock` is also under the plan section on /business.
- **Copy** is passed in as props from `toolPagesEn.ts` / `toolPagesEs.ts`, so the layouts hold the
  page to its URL's language (`initialLang="en"`, `SpanishI18nProvider`). A Spanish page stays
  `noindex` with no hreflang until `reviewed: true` in `src/common/es/esTwinPages.ts`.
- Pinned by `evals/toolPages.test.js`.

### The agent (2026-12-02)

Everything in Moil can be asked of the agent (the Co-founder), and the owner wants that said
loudly: it is what sets Moil apart. It has its own section on /business (`AgentSection`, right after
"What is Moil?", anchor `#agent`), one on every product page, and a strip in the Products menu.

- **One picture:** `AgentMock.tsx`, the Co-founder chat as the app draws it: the owner's ask,
  "Moil's plan" with each step's agent label and status ("Done", "Needs your OK below"), the
  approval card and the composer. Words copy the app's `cofounderChat` dictionary.
- **Copy rule, from the app's own docs:** say that what goes out to people (emails, invoices,
  posts) waits for a tap, and that Moil never moves your money. Never "autonomous", never
  "approves every action", never autopilot.

### The Products menu (2026-12-02)

A wide panel (up to 1160px) centred under the bar, not a narrow list: one card per product page
with its picture, two lines on what it does and one verified ask ("Ask Moil"), then the agent strip
(to `/business#agent`), Hiring and Pricing. Spanish visitors get Spanish words, pages and pictures.

- **Pictures** are `public/navigation/product-<slug>[-es]-<light|dark>.webp` (`toolThumb` in
  `components/toolIcons.ts`): the top of each product page's hero mock, captured at 2x in a real
  browser and saved at 720px wide. Re-capture all sixteen when a hero mock changes. The "works with
  the rest" cards on the product pages use the same files.
- They render only once the visitor reaches for the bar (`productsPrimed` in `BusinessNav`), so a
  page that never opens the menu never downloads them.
- Pinned by `evals/productSections.test.js` (the menu and the agent) and `evals/toolPages.test.js`
  (the linear product page and its tour).

## Type

- One typeface: Inter, self-hosted in `app/layout.tsx` (`--display`, `--body`, `--mono` all map to it).
- Section headlines: `.section-headline` inside `.business-section-header`, with one
  accent span (`.business-accent-text`).
- Section labels: `.section-tag` (orange, uppercase, with the short rule before it).

## Section grammar

- Numbered rail beside each section header (`.business-section-header__rail`, "01 / 04").
- Cards: `.capability-registry__row` (number, orange icon tile, title, copy).
- Steps: `.journey-steps` / `.jstep`.
- Closing action: the dark panel (`.capabilities-v2__cta`) or the `#final` block.
- Scroll reveal: `.rv` (with `.d1`, `.d2` delays), and always shown when the visitor
  prefers reduced motion.
