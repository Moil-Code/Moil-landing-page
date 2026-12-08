# /business redesign: dashboard look + CRM and Money

Branch `claude/landing-dashboard-redesign`, cut from `claude/exciting-shannon-p76zbe` (includes unpushed `c37b920`).
Written 2026-12-02. Inputs: the Venture CRM UI kit (Figma), a read-only walk through the live product on
employer-beta (Market Pro workspace), and an inventory of every section on `/business`.

## 1. What the product actually is today

The app's main menu is the clearest statement of what Moil sells. The landing page should mirror it.

| Group | App | What it does (seen live) |
|---|---|---|
| Core | **Home** | "Good morning" brief: what needs you today, the week's posts waiting for your OK, recent activity. "Nothing goes out until you say so." |
| | **Co-founder** | Chat (text, voice, mentor mode). |
| | **What Moil knows** | The business brain: facts from coach memory, CRM, Moil 360, each with its source. |
| | **What Moil did** | Activity log by tool (Hiring, CRM, Content, Plans & coach, Tasks & routines) and by who did it. |
| Run the business | **Business plan** | (existing) |
| | **CRM** | Overview stats (contacts, prospects, open deals, pipeline value, forecast), **Deals** board (New, Contacted, Qualified, Proposal), Contacts, Companies, **Find businesses and people** (prospect search, credits), Tasks, **Appointments** (calendar sync, **booking links**, availability, add to website), shared **Inbox** ("waiting for a reply"), Segments, Campaigns, **Follow-up emails** (sequences), Templates, CRM Assistant and Brain. |
| | **Money** | Outstanding / Overdue / Collected / Net monthly recurring; Money-in and cash in/out charts; **Invoices, Quotes, Subscriptions, Stripe sync, Bills, Transactions, Reports (CSV), Accounts & categories, Import bank statement**, "Money owed to you, by age". |
| | **Routines** | Standing orders ("every Monday, a weekly report"). Each run still waits for approval. |
| Marketing | **Moil 360**, **Brand DNA**, **Content Library** | Week of posts, brand set up once from the website. |
| Team & hiring | Team members, **Hiring**, Referrals | Job posts, candidates, applications. |

The landing page today promotes research, plans, Moil 360 and documents. CRM appears only as the Sales Team hat
and a nav teaser that still says **"COMING SOON"**. Money appears only as the Bookkeeper hat and the invoice
approval card. Routines, the brain and the activity log are not shown at all, even though the locked hero
subheading ("builds a brain that compounds… and does the work") is describing exactly those.

## 2. The visual direction

**From the Venture kit, take:** white cards on `#f9f9f9`, 1px `#e4e4e4` borders, almost no shadow, Inter Medium
headings (20–32px in UI, larger for marketing H2s), big numbers as the focal point, pastel status tags
(orange/blue/green/purple/red at low saturation), tables, kanban cards, stat tiles, and the bar chart with one highlighted bar.

**The live Moil app already looks like this.** It uses the same white cards and thin borders, with Moil purple as
the action colour. So the landing page should look like the product's front door, and the "screenshots" on the
page should be **mock UI built in HTML/CSS** in this style, not images:

- crisp at any size, themable (light/dark), and translatable (EN/ES);
- no real customer data (the beta workspace has real inbox threads and names, so don't screenshot it);
- cheap to keep in step when the app changes.

**What changes from today's landing look:**

| | Today | Proposed |
|---|---|---|
| Radius | 10–22px, mostly 20px | 8px cards, 6px inputs, pills stay 999px |
| Shadows | Large purple-tinted shadows | 1px borders; at most one soft shadow, on the hero composite |
| Section headers | Numbered rails, eyebrow tags | Plain H2 + one line, Venture-style "Title / subtitle" bar |
| Backgrounds | Shader images, video loop | Flat `#f9f9f9` / white alternating bands; product mocks do the visual work |
| Accent use | Orange + purple + green + blue | Neutral base; purple for product UI; orange for CTAs only (see decision D3) |

## 3. Section plan, top to bottom

**Keep** = keep and restyle. **New** = new section. **Merge** = folded into another section. **Cut** = removed.

| # | Section | Call | What it becomes |
|---|---|---|---|
| — | Nav | Keep | Drop "COMING SOON". Products menu: Co-founder, CRM, Money, Moil 360, Business plan, Hiring (small). |
| 1 | Hero | Keep | H1 + sub are locked. **Video loop stays (D4).** Website-preview form stays. |
| 2 | What is Moil? `#what-is-moil` | Keep | Locked id/body. Body copy to name CRM and Money explicitly. |
| 3 | Seven jobs `#one-place` | Keep | Owner-approved photos stay. Sales Team and Bookkeeper panels gain a mini mock (deal card, invoice row) beside the asks. |
| 4 | Run by Moil. Approved by you. `#runs-for-you` | Keep | Already the right story. Restyle the approval card as a Venture-style modal. Add **Routines** ("every Monday…") as step 4. |
| 5 | **CRM** `#crm` | **New** | Deals board mock (kanban), "Waiting for a reply" inbox list, booking link card, and "Find businesses and people". Copy is outcome-first: *every customer and follow-up in one place, and Moil drafts the next email*. |
| 6 | **Money** `#money` | **New** | Four stat tiles (Outstanding, Overdue, Collected this month, Monthly recurring) + Money-in bar chart + invoice / quote / bill rows with status tags. Stripe sync, bank-statement import, CSV reports. Ties to the rule *Moil never moves your money*. |
| 7 | **The brain** (What Moil knows + did) | **New**, replaces Identity | Facts with their source chips + an activity feed. This is the proof for the locked "brain that compounds" line. |
| 8 | Marketing (Moil 360) `#product-moil360` | Merge | Capabilities' Moil 360 card becomes its own compact section: week strip ("Needs a look / Rest day") + Brand DNA. Keep the id. |
| 9 | Plan & research `#product-business-plan` | Merge | Capabilities' research/plan rows shrink to one band. Keep the id. |
| — | Ticker | **Cut** | Adds motion, not information. |
| — | Demo video `#demo` | Keep | Left as it is (D5). Replace it when there is a recording that covers CRM and Money. |
| — | Identity `#identity` | **Cut** | Replaced by #7. |
| — | Capabilities `#capabilities` | **Cut** | Split into #8 and #9. |
| — | Journey `#journey` | **Cut** | Overlaps Runs. Its GSAP screenshots are old product. |
| — | Pricing at a glance `#stats` | **Cut** | Duplicates Pricing. |
| 10 | Bilingual `#bilingual` | Keep, smaller | One band: a mock UI card flipping EN↔ES. Still a real differentiator. |
| 11 | Built for `#built-for` | Keep | Locked to come before the problem/pricing block. |
| — | Problem/VS `#problem` | Merge | The $5,000-consultant line becomes one row inside Pricing. |
| 12 | Tiers + Pricing | Merge | One section: plan cards, then the comparison table, with CRM and Money rows (see D1/D2). |
| 13 | Testimonials | Keep | Restyle only. Quotes are never edited. |
| 14 | FAQ | Keep | Add CRM and Money questions (EN and ES counts must match). |
| 15 | Guides | Keep | |
| — | Footer | Keep | "Platform" column links to #crm and #money. |

This takes the page from 18 sections to 15, and from about 3 sections of product proof to 7.

## 4. Decisions needed before building

- **D1. Which plans include CRM and Money? Open as of 2026-12-02: not decided yet.** Until it is, no copy, table row or FAQ names a plan or price for CRM or Money (the productSections eval enforces this).
  - The in-app Plan & Billing page doesn't list either one.
  - The landing table currently shows "Invoices, quotes and receipts" as Yes/Yes.
  - We need the truth for contacts, deals, sequences, booking, prospect credits, Stripe and bills on Professional vs Market Pro.
- **D2. Moil 360 on Professional.** The owner wants Professional to have daily Autopilot, but the app does not do that today
  (`Business-plan-Staging/utils/planLimits.js`: Professional = 3 manual posts a week, no Autopilot).
  - **Scope (owner, 2026-12-02): this branch is the landing page only.** No work in the app repos. So the pricing rows for
    Moil 360 stay as they are here until the app itself changes.
  - Background (kept for the record):
  - The in-app plan card says Professional gets *"Moil 360 — 3 posts/week, manual studio, no Autopilot, Instagram + Facebook"*.
  - The landing page says Moil 360 is "Not included" on $25, and `evals/positioning.test.js` enforces that.
  - One of them is wrong.
- **D3. Primary colour.** The app's action colour is purple, the landing page's is orange (#FF6633, locked by DESIGN.md and
  `businessStorySectionsDesign.test.js`), and the Venture kit uses black. The recommendation is to keep orange for the
  marketing CTAs only and use purple inside the product mocks so they match the app. The alternative is to move
  the landing CTAs to purple and give the site one brand colour, which means changing DESIGN.md and the eval.
- **D4. Hero media. Decided 2026-12-02: keep the video.** The hero stays as it is; the product is shown from the CRM section down.
- **D5. Demo video. Decided 2026-12-02: leave it as it is.**

## 5. Constraints and what the tests lock

- **Copy and order that must not change:**
  - The H1 and hero sub.
  - `#what-is-moil` and its body key.
  - The order what-is-moil → Hats → Runs.
  - BuiltFor before the problem/pricing block.
  - Exactly 7 hats, and every hat ask must be in `VERIFIED_ASKS`.
  - The ids `#product-business-plan` and `#product-moil360`.
- **Rules that still apply:**
  - No "first/only/best/10x/AI-powered/autopilot" in the positioning sections.
  - No customer counts or star ratings.
  - Hiring stays light: one hat, no metrics.
  - Professional is sold as invoices and quotes, not documents.
- **Tests that will need deliberate updates in this branch:**
  - `businessStorySectionsDesign.test.js` pins class names on identity, capabilities, journey and bilingual.
  - `positioningSpace.test.js` wants `id="identity"` after Runs and `id="problem"` after BuiltFor.
  - `pricingSectionsDesign.test.js` pins the pricing structure.
  - Each change gets rewritten to assert the new structure, not deleted.
- **CRM and Money claims:** only claim what was seen working on employer-beta (listed in section 1). New asks in the seven jobs
  need entries in the `VERIFIED_ASKS` registry.

## 6. Build order

1. **Tokens and primitives.**
   - Add a Venture layer to `business.css`: card, stat tile, status tag, table row, kanban card, bar chart.
   - Light and dark versions; reduced motion respected.
   - No page changes yet.
2. **New sections.**
   - CRM, Money and The brain, with EN + ES copy.
   - Nav products menu (drop "COMING SOON").
3. **Hero composite and restyle** of the kept sections (What is Moil, seven jobs, Runs, Bilingual, BuiltFor, Testimonials, FAQ).
4. **Cuts and merges.**
   - Capabilities → Moil 360 + Plan bands.
   - Pricing + Tiers + Problem → one section.
   - Remove Ticker, Identity, Journey and #stats. The demo video stays (D5).
   - Update the evals in the same commit as the change they cover.
5. **QA.**
   - `npm test`, `npm run build`, `npm run audit:seo`.
   - Visual check at 375, 768 and 1440px in light and dark.
   - Spanish copy through native review.
   - Then promote via the staging → production sync.

## 7. Outside this repo (noted, not in this branch)

The employer-beta sign-in page still sells "Smart Hiring", "Market research" and "Hiring pipeline", and doesn't
mention CRM or Money. It should get the same update in the app repo.

## 8. Product pages (added 2026-12-02)

The owner asked for a page per product, linked from the top bar and the footer.

| Product | English | Spanish draft |
|---|---|---|
| CRM | `/products/crm` | `/es/productos/crm` |
| Money | `/products/money` | `/es/productos/dinero` |
| Business plan | `/products/business-plan` | `/es/productos/plan-de-negocio` |
| Moil 360 | `/products/moil-360` | `/es/productos/moil-360` |

- **Linked from:** the top-bar Products menu (four cards plus Hiring and Pricing), the phone menu
  (a Products group above the main links), a new Products column in the /business footer, the
  site footer, and a "More about…" link under each product section on /business.
- **What each page answers:** what it is (an "In short" card written to be quoted), six things it
  does, three steps, what Moil does alone / waits for / never does, and 8 or 9 questions owners
  ask. The questions are drafted from the personas; check them against the questions the team
  actually hears and swap in the real wording.
- **Still blocked by D1:** no page names a plan or a price for CRM or Money, and there is no
  pricing question in their FAQs. The closing band's second button goes to Contact, not Pricing,
  because the pricing page doesn't mention CRM or Money yet.
- **Spanish:** drafts in the tú form, `noindex` and out of the sitemap and hreflang until a native
  speaker reviews them and flips `reviewed` in `src/common/es/esTwinPages.ts`.
- **Possible next pages:** Hiring (the menus still send it to `/candidate`) and a `/products`
  index page.

## 9. The agent, the example plan and the wide Products menu (added 2026-12-02)

The owner's notes after the first pass: every product page section should be linear like the
/business sections (the FAQ was not), visitors should see the app as much as possible (including an
example business plan), and the agent should be shouted about, because everything in Moil can be
asked of it and that is what sets Moil apart. The Products dropdown should be bigger, wider, more
explanatory, with pictures, and more elegant.

- **/business:** a new agent section (`#agent`) right after "What is Moil?": the Co-founder chat
  working across Money, CRM and Mail, an approval card, then what you can ask it to do in each
  product, and the rule line. The plan section now shows an example plan (`PlanDocMock`) under its
  header.
- **Product pages:** every section is linear. New: the agent doing that product's work (with the
  asks and the three rule cards under it), and "A look inside": three more screens per product,
  one tab each (CRM: lead search, a follow-up sequence, a contact; Money: an invoice, quotes,
  transactions; Business plan: the example plan's overview, market and financials; Moil 360: a
  post, the month, Brand DNA). Steps run in a row; the other products show their pictures; the FAQ
  is one centred column.
- **Products menu:** a centred panel up to 1160px wide, a card per product with its picture, what
  it does and one verified ask, then the agent strip, Hiring and Pricing. Pictures in both themes
  and both languages, loaded only when the visitor reaches for the bar.
- **Facts behind the agent copy** come from the app (`cofounderChat` dictionary and the agent
  tools in the app repo, read-only): what the agent can do per product, and the rule that what
  goes out to people waits for a tap. The Co-founder needs the Professional plan or higher in the
  app; no copy names a plan (D1).
- **Open for the owner:** the agent section on /business sits close to "Run by Moil. Approved by
  you." and the two overlap a little; one could absorb the other later.
