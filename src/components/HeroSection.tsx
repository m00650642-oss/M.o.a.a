import React, { useState } from 'react';
import { Globe, Moon, Sun, ArrowDown } from 'lucide-react';
import { Language, ThemeMode } from '../types/site';
import { SiteCopy } from '../data/translations';
import { MonogramSeal } from './Icons';

interface HeroSectionProps {
  copy: SiteCopy;
  lang: Language;
  theme: ThemeMode;
  portraitSrc: string;
  onToggleLang: (next: Language) => void;
  onToggleTheme: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  copy,
  lang,
  theme,
  portraitSrc,
  onToggleLang,
  onToggleTheme,
  onContactClick,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-neutral-200/70 dark:border-white/10"
    >
      {/* Subtle golden ambient lighting */}
      <div
        className="pointer-events-none absolute -top-28 inset-x-0 mx-auto w-[42rem] h-[26rem] rounded-full bg-[#D4AF37]/10 dark:bg-[#D4AF37]/14 blur-3xl animate-gold-aura"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-20 sm:pb-28">
        {/* Hero Toolbar: Language & Theme Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-10 sm:pb-14">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-1 rounded-lg bg-neutral-200/70 dark:bg-white/[0.06] border border-neutral-300/60 dark:border-white/10"
          >
            <span className="px-2 text-neutral-500 dark:text-neutral-400" aria-hidden="true">
              <Globe className="w-4 h-4" />
            </span>
            <button
              type="button"
              onClick={() => onToggleLang('ar')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'ar'
                  ? 'bg-white dark:bg-[#D4AF37] text-neutral-950 shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-3 py-1.5 min-h-[36px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white dark:bg-[#D4AF37] text-neutral-950 shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white'
              }`}
            >
              English
            </button>
          </div>

          {/* Dark / Light Theme Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-neutral-300 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:border-[#D4AF37] dark:hover:border-[#D4AF37]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{copy.controls.lightMode}</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#9A7820]" aria-hidden="true" />
                <span>{copy.controls.darkMode}</span>
              </>
            )}
          </button>
        </div>

        {/* Main Hero Centerpiece */}
        <div className="flex flex-col items-center text-center">
          {/* Large Circular Portrait */}
          <div className="relative mb-9">
            <div
              className="pointer-events-none absolute -inset-3 rounded-full bg-gradient-to-tr from-[#D4AF37]/30 via-[#D4AF37]/5 to-[#F5DC8B]/25 blur-xl"
              aria-hidden="true"
            />
            <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full p-[3px] bg-gradient-to-b from-[#F5DC8B] via-[#D4AF37] to-[#6E5414] shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0B0B0E]">
                {!imgError ? (
                  <img
                    src={portraitSrc}
                    alt={copy.hero.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <MonogramSeal className="w-full h-full" />
                )}
              </div>
            </div>
          </div>

          {/* Handle & Role */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-[#9A7820] dark:text-[#D4AF37] mb-3">
            <span dir="ltr" className="tracking-wider">
              {copy.hero.handle}
            </span>
            <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-500">
              ·
            </span>
            <span>{copy.hero.role}</span>
          </div>

          <p className="text-base sm:text-lg font-semibold text-neutral-700 dark:text-[#E8D59B] mb-4">
            «{copy.hero.welcome}»
          </p>

          {/* Primary Name Display */}
          <h1
            className="font-bold text-neutral-950 dark:text-[#F8F6F1] tracking-tight leading-tight max-w-3xl [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
          >
            {copy.hero.nameAr}
          </h1>

          <p
            dir="ltr"
            className="font-display-serif text-2xl sm:text-3xl font-semibold tracking-wide text-neutral-700 dark:text-neutral-300 mt-2 mb-6"
          >
            {copy.hero.nameEn}
          </p>

          {/* Hairline gold separator */}
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mb-6" />

          {/* Short Bio */}
          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-300 mb-9 [text-wrap:balance]">
            {copy.hero.bio}
          </p>

          {/* Single Primary Hero Action */}
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 min-h-[48px] rounded-xl text-base font-bold bg-neutral-950 text-white dark:bg-[#D4AF37] dark:text-[#070709] hover:bg-neutral-800 dark:hover:bg-[#E5C76B] shadow-lg shadow-[#D4AF37]/10 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            <span>{copy.hero.cta}</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
