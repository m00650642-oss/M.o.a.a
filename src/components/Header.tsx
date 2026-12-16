import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SiteCopy } from '../data/translations';

interface HeaderProps {
  copy: SiteCopy;
  onContactClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ copy, onContactClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#home', label: copy.nav.home },
    { href: '#about', label: copy.nav.about },
    { href: '#socials', label: copy.nav.socials },
    { href: '#gallery', label: copy.nav.gallery },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-neutral-200/80 dark:border-white/10 bg-[#FAF8F4]/90 dark:bg-[#070709]/85 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#home"
          className="text-lg font-bold tracking-tight text-neutral-900 dark:text-[#F8F6F1] hover:text-[#B58E24] dark:hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          {copy.brandTitle}
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-neutral-600 dark:text-neutral-300"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-neutral-950 dark:hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-px after:bg-[#D4AF37] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] text-sm font-semibold rounded-lg bg-neutral-950 text-white dark:bg-[#D4AF37] dark:text-[#070709] hover:bg-neutral-800 dark:hover:bg-[#E2C15A] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            {copy.nav.contactCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-neutral-300 dark:border-white/15 text-neutral-900 dark:text-[#F8F6F1] hover:border-[#D4AF37] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-b border-neutral-200 dark:border-white/10 bg-[#FAF8F4] dark:bg-[#0B0B0F] px-5 py-5 shadow-xl">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-3 rounded-lg text-base font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200/60 dark:hover:bg-white/5 hover:text-[#B58E24] dark:hover:text-[#D4AF37] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContactClick();
              }}
              className="mt-2 w-full py-3 px-4 min-h-[44px] rounded-lg font-semibold text-sm bg-neutral-950 text-white dark:bg-[#D4AF37] dark:text-[#070709] cursor-pointer"
            >
              {copy.nav.contactCta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
