'use client';

import { useState } from 'react';
import Image from 'next/image';
import { TestimonialCarousel } from './components/TestimonialCarousel';
import { BilingualSlider } from './components/BilingualSlider';
import { BilingualMoneyMock } from './components/bilingualMock';
import { businessReviews } from '../../../src/common/data/reviews';
import { BusinessFaqSection } from './components/BusinessFaqSection';
import { BusinessFooter } from './components/BusinessFooter';
import { BusinessMobileMenu } from './components/BusinessMobileMenu';
import { BusinessNav, type NavItem } from './components/BusinessNav';
import { BusinessPricingSection } from './components/BusinessPricingSection';
import { AgentSection } from './components/AgentSection';
import { DemoVideoSection } from './components/DemoVideoSection';
import { BuiltForSection, HatsSection, RunsSection } from './components/PositioningSections';
import { BrainSection, CrmSection, Moil360Section, MoneySection, PlanSection } from './components/ProductSections';
import { useBusinessUi } from './hooks/useBusinessUi';
import { useLanguageContext } from '../../../src/common/components/I18nProvider';
import { appendLangToUrl } from './utils/appendLangToUrl';
import { getRegisterUrl } from './preview/previewClient';
import { IconMap, testimonialImages } from './sections/iconMap';
import { HeroSection } from './sections/HeroSection';

const PRODUCT_GUIDE_LINKS = [
  {
    key: 'writePlan' as const,
    href: 'https://blog.moilapp.com/article/how-to-write-a-business-plan-small-business',
  },
  {
    key: 'compareGenerators' as const,
    href: 'https://blog.moilapp.com/article/best-ai-business-plan-generator-2025-compared',
  },
  {
    key: 'calendar' as const,
    href: 'https://blog.moilapp.com/article/30-day-social-media-content-calendar-small-business',
  },
  {
    // Plan 5.3: the one blog post within reach of page one (~position 32).
    // A link from the site's strongest page is the cheapest signal it can get.
    key: 'edcGrants' as const,
    href: 'https://blog.moilapp.com/article/free-capital-how-to-unlock-edc-grants-in-texas',
  },
];

export function BusinessPageContent() {
  const { theme, toggleTheme, menuOpen, setMenuOpen, scrolled } = useBusinessUi();
  const { t, lang: currentLang, setLang } = useLanguageContext();
  const [, setShowLanguageModal] = useState(false);

  const handleLanguageChange = (lang: 'en' | 'es') => {
    setLang(lang);
  };

  // Show customize modal on first visit (commented out)
  // useEffect(() => {
  //   const customizeModalShown = sessionStorage.getItem('customizeModalShown');
  //   if (!customizeModalShown) {
  //     setTimeout(() => setShowCustomizeModal(true), 500);
  //   }
  // }, []);

  // Translated data arrays
  const navItems: NavItem[] = [
    { label: 'Work', href: '/work' },
    { label: 'Partners', href: '/partners' },
    { label: 'Blog', href: 'https://blog.moilapp.com', external: true },
    { label: 'Contact', href: '/contact' },
  ];

  // The product pages are not listed here: BusinessMobileMenu renders them
  // itself from TOOL_PAGES (productLinks.js), on every page that uses it.
  const mobileItems: NavItem[] = [
    { label: 'Work', href: '/work' },
    { label: 'Partners', href: '/partners' },
    { label: 'Blog', href: 'https://blog.moilapp.com', external: true },
    { label: 'Contact', href: '/contact' },
  ];

  const bilingualHighlights = [
    { icon: 'globe', title: t.business.bilingualSection.highlights.reach.title, desc: t.business.bilingualSection.highlights.reach.desc, badge: t.business.bilingualSection.highlights.reach.badge },
    { icon: 'mic', title: t.business.bilingualSection.highlights.voice.title, desc: t.business.bilingualSection.highlights.voice.desc, badge: t.business.bilingualSection.highlights.voice.badge },
    { icon: 'edit', title: t.business.bilingualSection.highlights.content.title, desc: t.business.bilingualSection.highlights.content.desc, badge: t.business.bilingualSection.highlights.content.badge },
  ];

  // Reviews come from src/common/data/reviews.ts — one array feeds both this row
  // and /reviews, so the two surfaces cannot disagree about what a customer said.
  const testimonials = businessReviews().map((review, i) => ({
    testimonialImage: testimonialImages[i],
    testimonialName: review.name,
    testimonial: review.text,
    role: review.role?.[currentLang] ?? '',
    source: `${review.sourceLabel[currentLang]} · ${review.displayDate[currentLang]}`,
    // Quotes stay verbatim English. On Spanish surfaces, label that — never rewrite.
    writtenInEnglishLabel:
      currentLang === 'es' ? t.business.testimonials.writtenInEnglish : '',
  }));

  return (
      // vx-page scopes the dashboard restyle (venture.css) to this page.
      <div className="vx-page">
        <div className="cursor" id="cur"></div>
        <div className="cursor-ring" id="curR"></div>

        <BusinessMobileMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          onToggleTheme={toggleTheme}
          theme={theme}
          items={mobileItems}
          currentLang={currentLang}
        />
        <BusinessNav
          scrolled={scrolled}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((prev) => !prev)}
          theme={theme}
          items={navItems}
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        setShowLanguageModal={setShowLanguageModal}
      />

      {/* HERO */}
      <HeroSection theme={theme} />

      {/* PRODUCT DEMO — scroll-triggered video showcase. Right after the hero
          (owner, 2026-12-02): show the product before explaining it. */}
      <DemoVideoSection copy={t.business.demoVideo} />

      {/* DIRECT ANSWER — the self-contained paragraph an assistant can lift whole.
          This existed in the translation bundle but was never rendered; shipping it
          is the single highest-value AEO change on the page. Kept near the top
          so it lands inside the first screen of extractable text. */}
      <section id="what-is-moil" className="aeo-answer">
        <div className="aeo-answer__inner">
          <h2 className="aeo-answer__label">{t.business.aeoAnswer.label}</h2>
          <p className="aeo-answer__body" style={{ whiteSpace: 'pre-line' }}>{t.business.aeoAnswer.body}</p>
          <p className="aeo-answer__stamp">{t.business.aeoAnswer.lastUpdated}</p>
        </div>
      </section>

      <div className="divider"></div>

      {/* THE AGENT — every product works with one agent (owner, 2026-12-02:
          "everything is agentic, that is what makes us stand out"). */}
      <AgentSection />

      {/* ONE PLACE — the jobs Moil takes off the owner, then how it runs them with approvals. */}
      <HatsSection />
      <RunsSection />

      {/* THE PRODUCT — CRM, Money and the brain, drawn as the app looks today
          (docs/LANDING_DASHBOARD_REDESIGN_STRATEGY.md, step 2). */}
      <CrmSection />
      <MoneySection />
      <BrainSection />
      {/* Step 4: the old Capabilities section, split into Moil 360 and plan & research. */}
      <Moil360Section />
      <PlanSection />

      <div className="divider"></div>

      {/* BILINGUAL — an EN/ES comparison lab framed by proof, not a generic card row. */}
      <section id="bilingual" className="section-wrap business-system-section bilingual-v2">
        <div className="bilingual-v2__shell">
          <header className="business-section-header bilingual-v2__header">
            <div className="business-section-header__rail rv" aria-hidden="true">
              <span>04</span><i /><span>04</span>
            </div>
            <div>
              <div className="section-tag rv">{t.business.bilingualSection.tag}</div>
              <h2 className="section-headline rv">
                {t.business.bilingualSection.headline} <span className="business-accent-text">{t.business.bilingualSection.headlineHighlight1}</span>
                <br />{t.business.bilingualSection.headlineMiddle} <span>{t.business.bilingualSection.headlineHighlight2}</span>
              </h2>
            </div>
            <div className="bilingual-v2__summary rv d1">
              <p>{t.business.bilingualSection.description}</p>
              <div className="bilingual-v2__language-lockup" aria-hidden="true">
                <span>EN</span><i>↔</i><span>ES</span>
              </div>
            </div>
          </header>

          <div className="bilingual-v2__lab">
            <div className="bilingual-v2__lab-rail" aria-hidden="true">
              <span>EN</span><i /><span>ES</span>
            </div>
            <div className="rv d2 bilingual-slider-slot">
              {/* Redesign step 3: the same Money screen in both languages, drawn as
                  mock UI. It replaced two screenshots of the old sign-in page. */}
              <BilingualSlider
                before={<BilingualMoneyMock lang="en" />}
                after={<BilingualMoneyMock lang="es" />}
                beforeLabel="EN"
                afterLabel="ES"
                width={600}
                height={450}
                hint="EN ←→ ES"
              />
            </div>
          </div>

          <div className="bilingual-highlights rv d1">
            {bilingualHighlights.map((item, idx) => (
              <article className="bilingual-card" key={`bilingual-${idx}`}>
                <div className="bilingual-card__topline">
                  <span>0{idx + 1}</span>
                  <span className="bilingual-card__icon" aria-hidden="true">{IconMap[item.icon]}</span>
                </div>
                <div className="bilingual-card__copy">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
                <span className="bilingual-card__badge">{item.badge}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* PROBLEM / VS — demoted out of the first body. Market Pro $75 is the
          sell; Professional $25 is a way in, stated later with pricing. */}
      <BuiltForSection />

      <section id="problem" className="business-system-section value-v2 section-shader section-shader--value">
        <div className="problem-inner">
          <header className="business-section-header value-v2__header">
            <div className="business-section-header__rail rv" aria-hidden="true"><span>05</span><i /><span>MOIL</span></div>
            <div>
              <div className="section-tag rv">{t.business.problem.tag}</div>
              <h2 className="section-headline rv">
                {t.business.problem.headline}{' '}
                <span className="business-accent-text">{t.business.problem.headlineHighlight}</span>{t.business.problem.headlineEnd}
              </h2>
            </div>
            <p className="section-sub rv">{t.business.problem.subheadline}</p>
          </header>

          <div className="vs-grid-wrap">
            <div className="cost-card old rv" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="cost-badge old-b">{t.business.problem.oldMethod}</div>
              <div className="cost-title">{t.business.problem.oldTitle}</div>
              <div className="cost-price strike">{t.business.problem.oldPrice}</div>
              <div className="cost-period">{t.business.problem.oldPeriod}</div>
              <ul className="cost-list" style={{ flex: 1 }}>
                {t.business.problem.oldList.map((item, idx) => (
                  <li key={`old-list-${idx}`}>
                    <span className="x">✗</span>{item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="value-v2__versus" aria-hidden="true">VS</div>

            <div className="cost-card new rv d2" style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="cost-badge new-b" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>{IconMap.star} {t.business.problem.moilBadge}</div>
              <div className="cost-title">{t.business.problem.moilTitle}</div>
              <div className="cost-price moil-price">{t.business.problem.moilPrice}</div>
              <div className="cost-period">{t.business.problem.moilPeriod}</div>
              <ul className="cost-list" style={{ flex: 1 }}>
                {t.business.problem.moilList.map((item, idx) => (
                  <li key={`moil-list-${idx}`}>
                    <span className="ok">✓</span>{item}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '28px' }}>
                <a
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  href={appendLangToUrl(getRegisterUrl(), currentLang)}
                  target="_blank"
                  rel="noreferrer"
                  data-signup-cta="problem"
                >
                  {t.business.problem.moilCta}
                </a>
                <p
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '9px',
                    color: 'var(--text3)',
                    textAlign: 'center',
                    marginTop: '10px',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', marginRight: '4px' }}>{IconMap.lock}</span> {t.business.problem.moilTrust}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/* TIERS — the split stated once, plainly. $25 makes things when asked;
          $75 also runs the month unasked. Every other pricing mention on the site
          is reconciled to this table. */}
      <section id="tiers" className="business-system-section tiers tiers-v2">
        <div className="tiers__inner">
          <div className="section-tag rv" style={{ justifyContent: 'center' }}>{t.business.tiers.tag}</div>
          <h2 className="section-headline rv" style={{ textAlign: 'center' }}>
            {t.business.tiers.headline}{' '}
            <span style={{ color: 'var(--orange)' }}>{t.business.tiers.headlineHighlight}</span>
          </h2>
          <p className="section-sub rv" style={{ textAlign: 'center' }}>{t.business.tiers.subheadline}</p>

          <div className="tiers__table rv d1">
            <div className="tiers__row tiers__row--head">
              <span>{t.business.tiers.featureCol}</span>
              <span>
                <strong>{t.business.tiers.proName}</strong>
                <em>{t.business.tiers.proPrice} {t.business.tiers.proPeriod}</em>
                <small>{t.business.tiers.proLine}</small>
              </span>
              <span>
                <strong>{t.business.tiers.maxName}</strong>
                <em>{t.business.tiers.maxPrice} {t.business.tiers.maxPeriod}</em>
                <small>{t.business.tiers.maxLine}</small>
              </span>
            </div>
            {t.business.tiers.rows.map((row) => (
              <div className="tiers__row" key={row[0]}>
                <span>{row[0]}</span>
                <span data-label={t.business.tiers.proName}>{row[1]}</span>
                <span data-label={t.business.tiers.maxName}>{row[2]}</span>
              </div>
            ))}
          </div>
          <p className="tiers__note rv d2">{t.business.tiers.note}</p>
        </div>
      </section>

      <div className="divider"></div>

      <div className="has-footer-4 has-footer-blend"><BusinessPricingSection /></div>

      <div className="divider divider-seamless"></div>

      {/* TESTIMONIALS — renders only when sourced quotes exist, so the section
          disappears rather than showing placeholders if they are ever pulled.
          The quotes are transcribed verbatim and carry a dated source; do not edit
          them for length or positioning. See CLAUDE.md -> Testimonials. */}
      {testimonials.length > 0 && (
        <section id="testimonials" className="business-system-section testimonials-reference has-head" aria-labelledby="reviews-heading" style={{ textAlign: 'center' }}>
          <div className="section-tag rv" style={{ justifyContent: 'center' }}>
            {t.business.testimonials.tag}
          </div>
          <h2 id="reviews-heading" className="section-headline rv">
            {t.business.testimonials.headline}
            <br />
            <span style={{ color: 'var(--orange)' }}>{t.business.testimonials.headlineHighlight}</span>
          </h2>
          {t.business.testimonials.originalNote && (
            <p className="testi-original-note rv">{t.business.testimonials.originalNote}</p>
          )}
          <TestimonialCarousel lang={currentLang}>
              {testimonials.map((item, index) => (
                <div className="testi-card2" key={`testimonial-${index}`}>
                  <div className="testi-card2__body">
                    <span className="review-quote" aria-hidden="true">“</span>
                    <p className="testi-card2__text" {...(item.writtenInEnglishLabel ? { lang: 'en' } : {})}>{item.testimonial}</p>
                    {item.writtenInEnglishLabel && (
                      <p className="t-lang">{item.writtenInEnglishLabel}</p>
                    )}
                    <div className="t-author">
                      {item.testimonialImage ? <Image
                        src={item.testimonialImage}
                        alt={item.testimonialName}
                        width={44}
                        height={44}
                        loading="lazy"
                        className="t-av-img"
                        style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border2)' }}
                      /> : <span className="review-avatar" aria-hidden="true">{item.testimonialName.split(' ').map(word => word[0]).slice(0, 2).join('')}</span>}
                      <div>
                        <div className="t-name">{item.testimonialName}</div>
                        <div className="t-role">{item.role}</div>
                        <div className="t-source">{item.source}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </TestimonialCarousel>
          <a className="testi-readall" href="/reviews">
            {t.business.testimonials.readAll} <span aria-hidden="true">→</span>
          </a>
        </section>
      )}

      <div className="divider"></div>

      <BusinessFaqSection />

      {/* GUIDES — one sentence + three text links to the A-money product posts.
          Footer-adjacent so /business stays a product page, not a blog dump. */}
      <section id="guides" className="guides">
        <div className="guides__inner">
          <p className="guides__sentence">{t.business.guides.sentence}</p>
          <ul className="guides__links">
            {PRODUCT_GUIDE_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {t.business.guides[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BusinessFooter theme={theme} onToggleTheme={toggleTheme} onLanguageChange={handleLanguageChange} currentLang={currentLang} />

      {/* Customize Modal (commented out) */}
      {/* <BusinessCustomizeModal isOpen={showCustomizeModal} onClose={() => setShowCustomizeModal(false)} /> */}
      </div>
  );
}

// Default export wires this component for /es/business by re-import. The
// I18nProvider wrapper lives in the page.tsx routes (English at
// app/business/page.tsx, Spanish at app/es/business/page.tsx). Keeping
// the locale wiring out of this file means /es/business reuses the same
// tree without forking it.
