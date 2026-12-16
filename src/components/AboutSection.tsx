import React from 'react';
import { SiteCopy } from '../data/translations';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutSectionProps {
  copy: SiteCopy;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ copy }) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-20 sm:py-24 border-b border-neutral-200/70 dark:border-white/10`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="mb-12 text-center sm:text-start">
          <p className="text-xs font-semibold tracking-wider text-[#9A7820] dark:text-[#D4AF37] mb-2">
            {copy.about.subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 dark:text-[#F8F6F1] tracking-tight">
            {copy.about.title}
          </h2>
        </div>

        {/* Clean Single-Elevation Editorial Grid */}
        <div className="rounded-2xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0E0E12] p-7 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-neutral-200/80 dark:border-white/10">
            <div>
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                {copy.about.nameLabel}
              </p>
              <p className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-[#F8F6F1]">
                {copy.about.nameValue}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                {copy.about.nicknameLabel}
              </p>
              <p
                dir="ltr"
                className="font-display-serif text-2xl sm:text-3xl font-bold tracking-[0.12em] text-[#9A7820] dark:text-[#D4AF37] inline-block"
              >
                {copy.about.nicknameValue}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                {copy.about.roleLabel}
              </p>
              <p className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-[#F8F6F1]">
                {copy.about.roleValue}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-2">
                {copy.about.educationLabel}
              </p>
              <p className="text-lg sm:text-xl font-semibold text-neutral-800 dark:text-neutral-200">
                {copy.about.educationValue}
              </p>
            </div>
          </div>

          <div className="pt-8">
            <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-3">
              {copy.about.bioLabel}
            </p>
            <p className="text-lg sm:text-xl leading-relaxed text-neutral-700 dark:text-neutral-200 max-w-3xl">
              {copy.about.bioValue}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
