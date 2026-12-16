import React from 'react';
import { SiteCopy } from '../data/translations';
import { InstagramOfficialIcon, WhatsAppOfficialIcon } from './Icons';

interface FooterProps {
  copy: SiteCopy;
}

export const Footer: React.FC<FooterProps> = ({ copy }) => {
  return (
    <footer className="border-t border-neutral-200/80 dark:border-white/10 bg-neutral-100/70 dark:bg-[#050507] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col items-center text-center gap-6">
        {/* Official Social Icons */}
        <div className="flex items-center justify-center gap-4">
          <a
            href={copy.socials.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-11 h-11 rounded-xl border border-neutral-300 dark:border-white/15 bg-white dark:bg-[#0E0E12] text-neutral-800 dark:text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#9A7820] dark:hover:text-[#F5DC8B] flex items-center justify-center transition-colors"
          >
            <InstagramOfficialIcon className="w-5 h-5" />
          </a>

          <a
            href={copy.socials.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-11 h-11 rounded-xl border border-neutral-300 dark:border-white/15 bg-white dark:bg-[#0E0E12] text-neutral-800 dark:text-[#D4AF37] hover:border-[#D4AF37] hover:text-[#9A7820] dark:hover:text-[#F5DC8B] flex items-center justify-center transition-colors"
          >
            <WhatsAppOfficialIcon className="w-5 h-5" />
          </a>
        </div>

        {/* Thank You Phrase */}
        <p className="text-base font-semibold text-[#9A7820] dark:text-[#D4AF37]">
          «{copy.footer.thanks}»
        </p>

        {/* Copyright & Rights */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
          <span className="font-semibold text-neutral-800 dark:text-neutral-200">
            {copy.footer.copyright}
          </span>
          <span aria-hidden="true">·</span>
          <span>{copy.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
};
