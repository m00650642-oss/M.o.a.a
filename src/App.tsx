import { useEffect, useState } from 'react';
import {
  PROFILE_PORTRAIT_SRC,
  STATIC_GALLERY_PHOTOS,
  STORAGE_KEYS,
} from './data/gallery';
import { TRANSLATIONS } from './data/translations';
import { Language, ThemeMode } from './types/site';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SocialSection } from './components/SocialSection';
import { GallerySection } from './components/GallerySection';
import { Footer } from './components/Footer';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const copy = TRANSLATIONS[lang];

  // Sync HTML lang, dir, and Tailwind dark class
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleContactScroll = () => {
    const el = document.getElementById('socials');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#141414] dark:bg-[#070709] dark:text-[#F8F6F1] transition-colors duration-200">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <Header copy={copy} onContactClick={handleContactScroll} />

      <main className="flex-1">
        <HeroSection
          copy={copy}
          lang={lang}
          theme={theme}
          portraitSrc={PROFILE_PORTRAIT_SRC}
          onToggleLang={setLang}
          onToggleTheme={handleToggleTheme}
          onContactClick={handleContactScroll}
        />

        <AboutSection copy={copy} />

        <SocialSection copy={copy} />

        <GallerySection
          copy={copy}
          lang={lang}
          photos={STATIC_GALLERY_PHOTOS}
        />
      </main>

      <Footer copy={copy} />
    </div>
  );
}
