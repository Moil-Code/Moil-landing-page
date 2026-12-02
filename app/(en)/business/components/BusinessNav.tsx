'use client';

import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import Image from 'next/image';
import { ChevronDown, Globe, ArrowUpRight, ArrowRight, Briefcase, Sparkles, Tag } from 'lucide-react';
import { TOOL_ICONS, toolThumb } from './toolIcons';
import { appendLangToUrl } from '../utils/appendLangToUrl';
import { usePathname } from 'next/navigation';
import { twinPath } from '../../../../src/common/i18n/localeRoutes';
import { getLoginUrl, getRegisterUrl } from '../preview/previewClient';
import { documentLocaleFromPathname, isSpanishPath } from '../../../../src/common/i18n/pathLocale';
import { TOOL_PAGES, productHref, toolHref } from '../productLinks';

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

type MegaMenuName = 'products' | 'work' | 'partners';

type MegaMenuCard = {
  title: string;
  copy: string;
  href: string;
  image: string;
  imageAlt: string;
  eyebrow: string;
  external?: boolean;
  imageVariant?: 'queen-creek' | 'buda-edc';
};

type MegaMenu = {
  eyebrow: string;
  title: string;
  copy: string;
  href?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  cards: MegaMenuCard[];
};

const MEGA_MENUS: Record<Exclude<MegaMenuName, 'products'>, MegaMenu> = {
  work: {
    eyebrow: 'SELECTED WORK',
    title: 'Digital experiences made for businesses with somewhere to go.',
    copy: 'We make credible, clear websites that help a business look as established online as it is in real life.',
    href: '/work',
    image: '/work-sites/bluebonnet-bookkeeping.png',
    imageAlt: 'Bluebonnet Bookkeeping website',
    cards: [
      {
        eyebrow: 'BOOKKEEPING · BUDA, TX',
        title: 'Bluebonnet Bookkeeping',
        copy: 'A poised, high-trust digital presence.',
        href: '/work',
        image: '/work-sites/bluebonnet-bookkeeping.png',
        imageAlt: 'Bluebonnet Bookkeeping website',
      },
      {
        eyebrow: 'FITNESS · BUDA, TX',
        title: 'Refinery Fitness',
        copy: 'A high-energy site built to start conversations.',
        href: '/work',
        image: '/work-sites/refinery-fitness.png',
        imageAlt: 'Refinery Fitness website',
      },
      {
        eyebrow: 'HOSPITALITY · BUDA, TX',
        title: 'Meridian Buda',
        copy: 'A warm, editorial home for a local destination.',
        href: '/work',
        image: '/work-sites/meridian-buda.png',
        imageAlt: 'Meridian Buda website',
      },
    ],
  },
  partners: {
    eyebrow: 'PARTNER WITH MOIL',
    title: 'More capacity for the businesses your community depends on.',
    copy: 'We work alongside organizations already close to small-business owners, turning support into a useful next step.',
    href: '/partners',
    image: '/page-heroes/partner-community-v2.png',
    imageAlt: 'A small-business owner and community-development partners reviewing a growth plan',
    cards: [
      {
        eyebrow: 'QUEEN CREEK, ARIZONA',
        title: 'Queen Creek Chamber',
        copy: 'Connecting businesses, resources, and community.',
        href: 'https://queencreekchamber.com/',
        image: '/partners/queen-creek-chamber-logo.png',
        imageAlt: 'Queen Creek Chamber of Commerce logo',
        external: true,
        imageVariant: 'queen-creek',
      },
      {
        eyebrow: 'BUDA, TEXAS',
        title: 'Buda EDC',
        copy: 'Championing carefully managed commerce and growth.',
        href: 'https://www.budaedc.com/',
        image: '/partners/buda-edc-logo.svg',
        imageAlt: 'Buda Economic Development Corporation logo',
        external: true,
        imageVariant: 'buda-edc',
      },
      {
        eyebrow: 'BUILD WITH MOIL',
        title: 'Become a partner',
        copy: 'Turn trusted local support into a practical next step.',
        href: '/partners',
        image: '/page-heroes/partner-community-v2.png',
        imageAlt: 'Community partners working with a small-business owner',
      },
    ],
  },
};

/**
 * The Products menu (2026-12-02; made wide on the owner's ask the same day:
 * "bigger, wider, more explanatory, with images"). A panel centred under the
 * bar with one card per product page: its picture (the product's own mock,
 * light and dark, English and Spanish: toolThumb), what it does, and one thing
 * to ask Moil there (the verified asks in business.hats.items). Under the
 * cards, the agent, because every product runs on it and it is what sets Moil
 * apart. Then Hiring and Pricing.
 *
 * TOOL_PAGES (productLinks.js) supplies the list, so the menu, the mobile menu,
 * both footers and the sitemap list the same pages. The pictures are rendered
 * only once the visitor reaches for the bar (`primed`), so a page that never
 * opens the menu never downloads them.
 */
const PRODUCTS_MENU = {
  en: {
    trigger: 'Products',
    heading: 'Products',
    intro: 'One co-founder for the plan, the customers, the money and the marketing.',
    viewAll: 'Explore Moil',
    viewAllHref: '/business',
    hiring: 'Hiring',
    hiringBlurb: 'Job posts and applicants',
    pricing: 'Pricing',
    pricingHref: '/business/pricing',
    askLabel: 'Ask Moil',
    tools: {
      crm: {
        desc: 'Contacts, deals and bookings, lead search, and follow-ups that stop when they reply.',
        ask: 'Add Maria as a contact and book her a call on Friday.',
      },
      money: {
        desc: 'Quotes, invoices and bills, payment reminders, and a clear view of who owes you.',
        ask: 'Who owes me money, and how late are they?',
      },
      businessPlan: {
        desc: 'Market research with sources, three years of projections and a plan your lender can read.',
        ask: 'Size the market for custom cakes in my county.',
      },
      moil360: {
        desc: 'A month of posts made in your brand and your voice, posted only when you approve.',
        ask: 'Make a carousel from my own photos.',
      },
    },
    agentTitle: 'Every product runs on one agent.',
    agentCopy: 'Ask in plain words and Moil does the work. Anything that goes out to people waits for your tap.',
    agentLink: 'Meet the agent',
    agentHref: '/business#agent',
  },
  es: {
    trigger: 'Productos',
    heading: 'Productos',
    intro: 'Un co-fundador para el plan, los clientes, el dinero y el marketing.',
    viewAll: 'Explorar Moil',
    viewAllHref: '/es/business',
    hiring: 'Contrataci\u00f3n',
    hiringBlurb: 'Vacantes y candidatos',
    pricing: 'Precios',
    pricingHref: '/es/business/pricing',
    askLabel: 'P\u00eddele a Moil',
    tools: {
      crm: {
        desc: 'Contactos, negocios y citas, b\u00fasqueda de clientes y seguimientos que se detienen cuando responden.',
        ask: 'Agrega a Mar\u00eda como contacto y ag\u00e9ndale una llamada el viernes.',
      },
      money: {
        desc: 'Cotizaciones, facturas y gastos, recordatorios de pago y una vista clara de qui\u00e9n te debe.',
        ask: '\u00bfQui\u00e9n me debe dinero y cu\u00e1nto se ha atrasado?',
      },
      businessPlan: {
        desc: 'Investigaci\u00f3n de mercado con fuentes, tres a\u00f1os de proyecciones y un plan que tu banco puede leer.',
        ask: 'Calcula el tama\u00f1o del mercado de pasteles personalizados en mi condado.',
      },
      moil360: {
        desc: 'Un mes de publicaciones con tu marca y tu voz, que se publican solo cuando las apruebas.',
        ask: 'Haz un carrusel con mis propias fotos.',
      },
    },
    agentTitle: 'Todos los productos funcionan con un solo agente.',
    agentCopy: 'P\u00eddelo con tus palabras y Moil hace el trabajo. Lo que sale hacia otras personas espera tu aprobaci\u00f3n.',
    agentLink: 'Conoce al agente',
    agentHref: '/es/business#agent',
  },
} as const;

function ProductsMegaMenu({ lang, primed, onClose }: { lang: 'en' | 'es'; primed: boolean; onClose: () => void }) {
  const m = PRODUCTS_MENU[lang];
  return (
    <div id="products-mega-menu" className="nav-mega-menu nav-mega-menu--products" aria-label={`${m.heading} menu`}>
      <div className="nav-mega-header">
        <div>
          <span>{m.heading}</span>
          <p>{m.intro}</p>
        </div>
        <a href={m.viewAllHref} onClick={onClose}>{m.viewAll} <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
      <ul className="nav-products">
        {TOOL_PAGES.map((tool) => {
          const Icon = TOOL_ICONS[tool.id];
          const words = m.tools[tool.id];
          return (
            <li key={tool.id}>
              <a href={toolHref(tool.id, lang)} className="nav-product" onClick={onClose}>
                <span className="nav-product__shot" aria-hidden="true">
                  {primed && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element -- a small static picture, one per theme */}
                      <img className="nav-product__img nav-product__img--light" src={toolThumb(tool.id, 'light', lang)} alt="" width={720} height={488} loading="lazy" decoding="async" />
                      {/* eslint-disable-next-line @next/next/no-img-element -- a small static picture, one per theme */}
                      <img className="nav-product__img nav-product__img--dark" src={toolThumb(tool.id, 'dark', lang)} alt="" width={720} height={488} loading="lazy" decoding="async" />
                    </>
                  )}
                </span>
                <span className="nav-product__head">
                  <span className="nav-product__icon" aria-hidden="true"><Icon size={16} /></span>
                  <strong>{tool.label[lang]}</strong>
                  <ArrowRight size={15} aria-hidden="true" className="nav-product__arrow" />
                </span>
                <span className="nav-product__desc">{words.desc}</span>
                <span className="nav-product__ask">
                  <span className="nav-product__asklabel"><Sparkles size={12} aria-hidden="true" />{m.askLabel}</span>
                  <span className="nav-product__asktext">{`\u201c${words.ask}\u201d`}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className="nav-products__foot">
        <a href={m.agentHref} className="nav-agent" onClick={onClose}>
          <span className="nav-agent__icon" aria-hidden="true"><Sparkles size={16} /></span>
          <span className="nav-agent__copy">
            <strong>{m.agentTitle}</strong>
            <span>{m.agentCopy}</span>
          </span>
          <span className="nav-agent__link">{m.agentLink} <ArrowRight size={14} aria-hidden="true" /></span>
        </a>
        <div className="nav-products__more">
          <a href={productHref('hiring')} onClick={onClose}>
            <Briefcase size={15} aria-hidden="true" />
            <strong>{m.hiring}</strong>
            <small>{m.hiringBlurb}</small>
          </a>
          <a href={m.pricingHref} onClick={onClose}>
            <Tag size={15} aria-hidden="true" />
            <strong>{m.pricing}</strong>
          </a>
        </div>
      </div>
    </div>
  );
}

function NavMegaMenu({ name, onClose }: { name: Exclude<MegaMenuName, 'products'>; onClose: () => void }) {
  const menu = MEGA_MENUS[name];
  const menuHeading = name === 'work' ? 'Selected work' : 'Partnerships';
  const menuIntro = name === 'work'
    ? 'Websites built to make strong businesses unmistakable.'
    : 'Programs for organizations helping small businesses thrive.';
  const viewAllHref = name === 'work' ? '/work' : '/partners';
  const viewAllLabel = name === 'work' ? 'View all work' : 'Explore partnerships';

  return (
    <div id={`${name}-mega-menu`} className={`nav-mega-menu nav-mega-menu--${name}`} aria-label={`${menuHeading} menu`}>
      <div className="nav-mega-header">
        <div>
          <span>{menuHeading}</span>
          <p>{menuIntro}</p>
        </div>
        <a href={viewAllHref} onClick={onClose}>{viewAllLabel} <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
      <div className="nav-mega-body">
        <div className="nav-mega-links">
          {menu.cards.map((card) => (
            <a href={card.href} className="nav-mega-card" key={card.title} onClick={onClose} target={card.external ? '_blank' : undefined} rel={card.external ? 'noreferrer' : undefined}>
              <div className={`nav-mega-card-image${card.imageVariant ? ` is-${card.imageVariant}` : ''}`}><Image src={card.image} alt={card.imageAlt} fill sizes="(max-width: 960px) 0px, 92px" /></div>
              <div className="nav-mega-card-copy">
                <span>{card.eyebrow}</span>
                <strong>{card.title}</strong>
                <small>{card.copy}</small>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="nav-mega-feature">
          <div className="nav-mega-feature-image">
            <Image src={menu.image} alt={menu.imageAlt} fill sizes="(max-width: 960px) 0px, 340px" style={{ objectPosition: menu.imagePosition }} />
            <span>{menu.eyebrow}</span>
          </div>
          <div className="nav-mega-feature-copy">
            <strong>{menu.title}</strong>
            <p>{menu.copy}</p>
            <a href={menu.href} onClick={onClose}>
              Explore the story <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

type BusinessNavProps = {
  scrolled: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  theme: 'dark' | 'light';
  items: NavItem[];
  logo?: ReactNode;
  logoHref?: string;
  ctaLabel?: string;
  ctaHref?: string;
  /** false keeps the CTA in the same tab (ad landing pages: in-app browsers block new windows). */
  ctaNewTab?: boolean;
  signinLabel?: string;
  signinHref?: string;
  switchLabel?: string;
  switchHref?: string;
  onLanguageChange?: (lang: 'en' | 'es') => void;
  currentLang?: 'en' | 'es';
  setShowLanguageModal?: (show: boolean) => void;
};

export function BusinessNav({
  scrolled,
  menuOpen,
  onToggleMenu,
  theme,
  items,
  logo,
  logoHref = '/business',
  ctaLabel = 'Get Started',
  ctaHref = getRegisterUrl(),
  ctaNewTab = true,
  signinLabel = 'Log In',
  signinHref = getLoginUrl(),
  switchLabel = 'Switch to candidates',
  switchHref = '/candidate',
  onLanguageChange,
  currentLang,
}: BusinessNavProps) {
  const pathname = usePathname() || '/';
  // The PATH is the locale source of truth (src/common/i18n/pathLocale.ts says so
  // in its own header, and `langCookieValue` gives the path priority over `?lg=`
  // and any stored value). These chrome components read only the prop, `?lg=` and
  // localStorage — none of which a Spanish visitor arriving from Google has — so
  // on /es/* they defaulted to English and every signup CTA carried ?lg=en.
  const [lang, setLang] = useState<'en' | 'es'>(currentLang ?? documentLocaleFromPathname(pathname));
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [openMegaMenu, setOpenMegaMenu] = useState<MegaMenuName | null>(null);
  // True once the visitor reaches for the bar: the Products menu then renders its pictures.
  const [productsPrimed, setProductsPrimed] = useState(false);

  // Initialize from currentLang prop, URL, or localStorage
  useEffect(() => {
    if (currentLang) {
      setLang(currentLang);
    } else if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      const lgParam = isSpanishPath(pathname) ? 'es' : (url.searchParams.get('lg') as 'en' | 'es' | null);
      const storedLang = localStorage.getItem('tlang') as 'en' | 'es' | null;
      
      if (lgParam && (lgParam === 'en' || lgParam === 'es')) {
        setLang(lgParam);
      } else if (storedLang && (storedLang === 'en' || storedLang === 'es')) {
        setLang(storedLang);
      }
    }
  }, [currentLang, pathname]);

  // Listen for language change events from other components
  useEffect(() => {
    const handleLanguageChangeEvent = (e: CustomEvent<{ lang: 'en' | 'es' }>) => {
      setLang(e.detail.lang);
    };
    
    window.addEventListener('languageChange', handleLanguageChangeEvent as EventListener);
    return () => window.removeEventListener('languageChange', handleLanguageChangeEvent as EventListener);
  }, []);

  const handleLanguageSelect = (selectedLang: 'en' | 'es') => {
    setLang(selectedLang);
    setShowLangDropdown(false);
    if (onLanguageChange) {
      onLanguageChange(selectedLang);
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('tlang', selectedLang);
      document.cookie = `googtrans=${selectedLang === 'en' ? '/auto/en' : '/auto/es'}; path=/`;
      window.dispatchEvent(new CustomEvent('languageChange', { detail: { lang: selectedLang } }));
      // Navigation is the provider's job (I18nProvider.setLang → localeRoutes),
      // reached through onLanguageChange above. When no parent wires it, fall
      // back to the twin ourselves so the control is never dead.
      if (!onLanguageChange) {
        const url = new URL(window.location.href);
        const twin = twinPath(url.pathname, selectedLang);
        if (twin) {
          url.pathname = twin;
          url.searchParams.delete('lg');
        } else {
          url.searchParams.set('lg', selectedLang);
        }
        window.location.href = url.toString();
      }
    }
  };

  const getFlagSrc = () => {
    return lang === 'en'
      ? 'https://res.cloudinary.com/drlcisipo/image/upload/v1714663084/English_1_z3fa77.png'
      : 'https://res.cloudinary.com/drlcisipo/image/upload/v1713288601/Website%20images/Spanish_2_oaawih.svg';
  };

  return (
    <nav id="nav" className={scrolled ? 'scrolled' : ''}>
      <a href={logoHref} className="nav-logo">
        {logo ?? (
          <img
            src="https://res.cloudinary.com/drlcisipo/image/upload/f_auto,q_auto,w_138/v1705704261/Website%20images/logo_gox0fw.png"
            alt="Moil Logo"
            className="nav-logo-img"
            width={69}
            height={32}
            fetchPriority="high"
            style={{
              height: '32px',
              width: 'auto',
              filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'none'
            }}
          />
        )}
      </a>

      {/* Reaching for the bar loads the Products menu's pictures, a moment before it opens. */}
      <ul className="nav-links" onMouseEnter={() => setProductsPrimed(true)}>
        <li
          className="nav-menu nav-menu--products"
          onMouseEnter={() => setOpenMegaMenu('products')}
          onMouseLeave={() => setOpenMegaMenu(null)}
          onFocus={() => setProductsPrimed(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMegaMenu(null);
          }}
        >
          <button
            className="nav-menu-trigger"
            type="button"
            aria-expanded={openMegaMenu === 'products'}
            aria-controls="products-mega-menu"
            onClick={() => setOpenMegaMenu((open) => open === 'products' ? null : 'products')}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setOpenMegaMenu(null);
            }}
          >
            {PRODUCTS_MENU[lang].trigger} <ChevronDown size={14} aria-hidden="true" />
          </button>
          <ProductsMegaMenu lang={lang} primed={productsPrimed} onClose={() => setOpenMegaMenu(null)} />
        </li>
        {items.map((item) => {
          const menuName = item.label === 'Work' ? 'work' : item.label === 'Partners' ? 'partners' : null;

          if (!menuName) {
            return (
              <li key={item.href + item.label}>
                <a href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noreferrer' : undefined}>
                  {item.label}
                </a>
              </li>
            );
          }

          return (
            <li
              className={`nav-menu nav-menu--${menuName}`}
              key={item.href + item.label}
              onMouseEnter={() => setOpenMegaMenu(menuName)}
              onMouseLeave={() => setOpenMegaMenu(null)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenMegaMenu(null);
              }}
            >
              {/* A real link: clicking "Partners" or "Work" goes to its page. The dropdown
                  opens on hover and keyboard focus, and Escape closes it. */}
              <a
                className="nav-menu-trigger"
                href={item.href}
                aria-haspopup="true"
                aria-expanded={openMegaMenu === menuName}
                aria-controls={`${menuName}-mega-menu`}
                onFocus={() => setOpenMegaMenu(menuName)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setOpenMegaMenu(null);
                }}
              >
                {item.label} <ChevronDown size={14} aria-hidden="true" />
              </a>
              <NavMegaMenu name={menuName} onClose={() => setOpenMegaMenu(null)} />
            </li>
          );
        })}
      </ul>
      <div className="nav-right">
        {/* Language Switcher */}
        <div className="lang-switcher" style={{ position: 'relative' }}>
          <button 
            className="lang-toggle-btn"
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            aria-expanded={showLangDropdown}
            aria-haspopup="menu"
            aria-controls="business-language-menu"
            aria-label={lang === 'en' ? 'Change language. Current language English' : 'Cambiar idioma. Idioma actual español'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              background: 'var(--surface2)',
              border: '1px solid var(--border2)',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px',
              fontFamily: 'var(--mono)',
              color: 'var(--text2)',
              transition: 'all 0.2s',
            }}
          >
            <img 
              src={getFlagSrc()} 
              alt={lang === 'en' ? 'English' : 'Español'}
              style={{ width: '18px', height: '18px', objectFit: 'contain', borderRadius: '2px' }}
            />
            <span className="lang-toggle-label">{lang === 'en' ? 'EN' : 'ES'}</span>
            <Globe className="lang-toggle-globe" size={14} />
          </button>
          {showLangDropdown && (
            <div 
              id="business-language-menu"
              className="lang-dropdown"
              role="menu"
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: '8px',
                background: 'var(--surface)',
                border: '1px solid var(--border2)',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow)',
                zIndex: 100,
                minWidth: '120px',
              }}
            >
              <button
                onClick={() => handleLanguageSelect('en')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '10px 14px',
                  background: lang === 'en' ? 'var(--orange-dim)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: lang === 'en' ? 'var(--orange)' : 'var(--text)',
                  transition: 'background 0.2s',
                }}
              >
                <img 
                  src="https://res.cloudinary.com/drlcisipo/image/upload/v1714663084/English_1_z3fa77.png" 
                  alt="English"
                  style={{ width: '20px', height: '20px', objectFit: 'contain', borderRadius: '2px' }}
                />
                English
              </button>
              <button
                onClick={() => handleLanguageSelect('es')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '10px 14px',
                  background: lang === 'es' ? 'var(--purple-dim)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: lang === 'es' ? 'var(--purple-light)' : 'var(--text)',
                  transition: 'background 0.2s',
                }}
              >
                <img 
                  src="https://res.cloudinary.com/drlcisipo/image/upload/v1713288601/Website%20images/Spanish_2_oaawih.svg" 
                  alt="Español"
                  style={{ width: '20px', height: '20px', objectFit: 'contain', borderRadius: '2px' }}
                />
                Español
              </button>
            </div>
          )}
        </div>

        <a className="nav-switch" href={switchHref}>
          {switchLabel} <ArrowUpRight size={13} aria-hidden="true" />
        </a>

        <a className="nav-signin" href={appendLangToUrl(signinHref, lang)} target="_blank" rel="noreferrer">
          {signinLabel}
        </a>
        <a className="nav-cta" href={appendLangToUrl(ctaHref, lang)} target={ctaNewTab ? '_blank' : undefined} rel="noreferrer" data-signup-cta="nav">
          {ctaLabel}
        </a>
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="business-mobile-menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
