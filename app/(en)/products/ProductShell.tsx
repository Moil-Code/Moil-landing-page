'use client';

import type { ReactNode } from 'react';
import { BusinessFooter } from '../business/components/BusinessFooter';
import { BusinessMobileMenu } from '../business/components/BusinessMobileMenu';
import { BusinessNav, type NavItem } from '../business/components/BusinessNav';
import { useBusinessUi } from '../business/hooks/useBusinessUi';
import { useLanguageContext } from '../../../src/common/components/I18nProvider';

/**
 * Nav, mobile menu and footer around the product pages, inside whichever
 * language provider the layout set up. `vx-page` turns on the kit buttons and
 * cards (venture.css), the same as /business.
 */
const NAV_ITEMS: NavItem[] = [
  { label: 'Work', href: '/work' },
  { label: 'Partners', href: '/partners' },
  { label: 'Blog', href: 'https://blog.moilapp.com', external: true },
  { label: 'Contact', href: '/contact' },
];

export function ProductShell({ children }: { children: ReactNode }) {
  const { theme, toggleTheme, menuOpen, setMenuOpen, scrolled } = useBusinessUi();
  const { lang, setLang } = useLanguageContext();

  return (
    <div className="vx-page tp-page">
      <div className="cursor" id="cur" aria-hidden="true" />
      <div className="cursor-ring" id="curR" aria-hidden="true" />
      <BusinessMobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onToggleTheme={toggleTheme}
        theme={theme}
        items={NAV_ITEMS}
        currentLang={lang}
      />
      <BusinessNav
        scrolled={scrolled}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        theme={theme}
        items={NAV_ITEMS}
        currentLang={lang}
        onLanguageChange={setLang}
      />
      {children}
      <BusinessFooter theme={theme} onToggleTheme={toggleTheme} currentLang={lang} onLanguageChange={setLang} />
    </div>
  );
}
