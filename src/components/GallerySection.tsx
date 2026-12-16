import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GalleryPhoto, Language } from '../types/site';
import { SiteCopy } from '../data/translations';
import { MonogramSeal } from './Icons';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface GallerySectionProps {
  copy: SiteCopy;
  lang: Language;
  photos: GalleryPhoto[];
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  copy,
  lang,
  photos,
}) => {
  const { ref, isVisible } = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const identityTile: GalleryPhoto = {
    id: 'system-identity-seal',
    titleAr: copy.gallery.defaultIdentityTitle,
    titleEn: copy.gallery.defaultIdentityTitle,
    src: '__SEAL__',
    addedAt: '2026',
    isSystemIdentity: true,
  };

  const displayItems: GalleryPhoto[] = [...photos, identityTile];
  const activeItem = activeIndex !== null ? displayItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % displayItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + displayItems.length) % displayItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, displayItems.length]);

  return (
    <section
      id="gallery"
      ref={ref}
      className={`reveal-section ${isVisible ? 'is-visible' : ''} py-20 sm:py-24`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12 text-center sm:text-start">
          <p className="text-xs font-semibold tracking-wider text-[#9A7820] dark:text-[#D4AF37] mb-2">
            {copy.gallery.subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 dark:text-[#F8F6F1] tracking-tight">
            {copy.gallery.title}
          </h2>
        </div>

        {/* Read-Only Locked Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {displayItems.map((item, idx) => {
            const title = lang === 'ar' ? item.titleAr : item.titleEn;
            const showFallback = item.isSystemIdentity || failedIds[item.id];

            return (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#0E0E12] transition-all duration-200 hover:border-[#D4AF37]/70"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={title}
                  className="relative block w-full aspect-square overflow-hidden bg-[#0A0A0D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  {showFallback ? (
                    <div className="w-full h-full flex items-center justify-center p-8 bg-[#09090B]">
                      <MonogramSeal className="w-full h-full max-w-[260px] max-h-[260px] transition-transform duration-300 group-hover:scale-105" />
                    </div>
                  ) : (
                    <img
                      src={item.src}
                      alt={title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  )}

                  {/* Measured bottom scrim for clear title legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 text-white">
                    <div className="text-start min-w-0">
                      <p className="text-base font-bold truncate">{title}</p>
                      <p className="text-xs text-neutral-300 tabular-nums">{item.addedAt}</p>
                    </div>
                    <span
                      className="w-10 h-10 rounded-lg bg-black/55 border border-white/20 flex items-center justify-center shrink-0 group-hover:border-[#D4AF37] transition-colors"
                      aria-hidden="true"
                    >
                      <Maximize2 className="w-4 h-4 text-[#F5DC8B]" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? activeItem.titleAr : activeItem.titleEn}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar inside Lightbox */}
            <div className="w-full flex items-center justify-between gap-4 pb-4 text-white">
              <div className="min-w-0">
                <h3 className="text-lg font-bold truncate">
                  {lang === 'ar' ? activeItem.titleAr : activeItem.titleEn}
                </h3>
                {activeItem.isSystemIdentity && (
                  <p className="text-xs text-neutral-300">
                    {copy.gallery.defaultIdentityCaption}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={copy.gallery.closeLightbox}
                className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Media Container */}
            <div className="relative w-full max-h-[75vh] rounded-2xl overflow-hidden border border-white/15 bg-[#09090B] flex items-center justify-center">
              {activeItem.isSystemIdentity || failedIds[activeItem.id] ? (
                <div className="w-full aspect-square max-h-[65vh] flex items-center justify-center p-8">
                  <MonogramSeal className="w-full h-full max-w-[400px] max-h-[400px]" />
                </div>
              ) : (
                <img
                  src={activeItem.src}
                  alt={lang === 'ar' ? activeItem.titleAr : activeItem.titleEn}
                  referrerPolicy="no-referrer"
                  className="max-h-[75vh] w-auto object-contain"
                />
              )}

              {displayItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + displayItems.length) % displayItems.length
                      )
                    }
                    aria-label={copy.gallery.previousPhoto}
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? (
                      <ChevronRight className="w-5 h-5" />
                    ) : (
                      <ChevronLeft className="w-5 h-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % displayItems.length
                      )
                    }
                    aria-label={copy.gallery.nextPhoto}
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? (
                      <ChevronLeft className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
