import React from 'react';
import { ExternalLink } from 'lucide-react';
import { SiteCopy } from '../data/translations';
import { InstagramOfficialIcon, WhatsAppOfficialIcon } from './Icons';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SocialSectionProps {
  copy: SiteCopy;
}

export const SocialSection: React.FC<SocialSectionProps> = ({ copy }) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="socials"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-20 sm:py-24 border-b border-neutral-200/70 dark:border-white/10`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-12 text-center sm:text-start">
          <p className="text-xs font-semibold tracking-wider text-[#9A7820] dark:text-[#D4AF37] mb-2">
            {copy.socials.subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 dark:text-[#F8F6F1] tracking-tight">
            {copy.socials.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Card 1: Instagram */}
          <article className="group flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0E0E12] p-7 sm:p-9 transition-all duration-200 hover:border-[#D4AF37]/70 dark:hover:border-[#D4AF37]/60">
            <div>
              <div className="w-14 h-14 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 flex items-center justify-center text-[#9A7820] dark:text-[#D4AF37] mb-6">
                <InstagramOfficialIcon className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-bold text-neutral-950 dark:text-[#F8F6F1] mb-2">
                {copy.socials.instagram.name}
              </h3>

              <div className="flex flex-wrap items-center gap-2 text-base font-semibold text-neutral-600 dark:text-neutral-300 mb-6">
                <span dir="ltr">{copy.socials.instagram.handle}</span>
                <span aria-hidden="true" className="text-neutral-400 dark:text-neutral-500">
                  ·
                </span>
                <span className="text-[#9A7820] dark:text-[#D4AF37]">
                  {copy.socials.instagram.role}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 mb-7 border-y border-neutral-200/80 dark:border-white/10 text-center">
                <div>
                  <p className="text-lg font-bold tabular-nums text-neutral-950 dark:text-[#F8F6F1]">
                    {copy.socials.instagram.stats.postsValue}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {copy.socials.instagram.stats.postsLabel}
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold tabular-nums text-neutral-950 dark:text-[#F8F6F1]">
                    {copy.socials.instagram.stats.followersValue}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {copy.socials.instagram.stats.followersLabel}
                  </p>
                </div>
                <div>
                  <p className="text-lg font-bold tabular-nums text-neutral-950 dark:text-[#F8F6F1]">
                    {copy.socials.instagram.stats.followingValue}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {copy.socials.instagram.stats.followingLabel}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={copy.socials.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 min-h-[48px] rounded-xl text-sm font-bold bg-neutral-950 text-white dark:bg-[#D4AF37] dark:text-[#070709] hover:bg-neutral-800 dark:hover:bg-[#E5C76B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span>{copy.socials.instagram.button}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>

          {/* Card 2: WhatsApp */}
          <article className="group flex flex-col justify-between rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0E0E12] p-7 sm:p-9 transition-all duration-200 hover:border-[#D4AF37]/70 dark:hover:border-[#D4AF37]/60">
            <div>
              <div className="w-14 h-14 rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 flex items-center justify-center text-[#9A7820] dark:text-[#D4AF37] mb-6">
                <WhatsAppOfficialIcon className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-bold text-neutral-950 dark:text-[#F8F6F1] mb-2">
                {copy.socials.whatsapp.name}
              </h3>

              <div className="flex flex-col gap-1 mb-8">
                <p className="text-base font-semibold text-neutral-800 dark:text-neutral-200">
                  {copy.socials.whatsapp.contactName}
                </p>
                <p
                  dir="ltr"
                  className="text-base font-semibold tabular-nums text-neutral-600 dark:text-neutral-300 w-fit"
                >
                  {copy.socials.whatsapp.number}
                </p>
              </div>
            </div>

            <a
              href={copy.socials.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-3.5 min-h-[48px] rounded-xl text-sm font-bold bg-neutral-950 text-white dark:bg-[#D4AF37] dark:text-[#070709] hover:bg-neutral-800 dark:hover:bg-[#E5C76B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <span>{copy.socials.whatsapp.button}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};
