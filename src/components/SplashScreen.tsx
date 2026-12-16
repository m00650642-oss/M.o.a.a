import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeDelay = prefersReduced ? 150 : 900;
    const doneDelay = prefersReduced ? 300 : 1350;

    const fadeTimer = window.setTimeout(() => setFading(true), fadeDelay);
    const doneTimer = window.setTimeout(() => onComplete(), doneDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060608] text-[#F8F6F1] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="MO_AB"
    >
      {/* Subtle golden ambient glow */}
      <div
        className="pointer-events-none absolute w-72 h-72 rounded-full bg-[#D4AF37]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center gap-5 px-6 text-center">
        <div className="w-20 h-20 rounded-full border border-[#D4AF37]/40 flex items-center justify-center bg-[#0D0C0A]">
          <span className="font-display-serif text-xl font-bold tracking-[0.14em] text-[#D4AF37]">
            MO_AB
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <h1 className="font-display-serif text-4xl sm:text-5xl font-semibold tracking-[0.22em] text-[#F8F6F1]">
            MO_AB
          </h1>
          <div className="w-28 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-splash-line" />
        </div>

        <p className="text-xs tracking-widest text-[#D4AF37]/80">
          محمد وسام بن عبدون
        </p>
      </div>
    </div>
  );
};
