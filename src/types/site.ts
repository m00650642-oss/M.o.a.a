export type Language = 'ar' | 'en';

export type ThemeMode = 'dark' | 'light';

export interface GalleryPhoto {
  id: string;
  titleAr: string;
  titleEn: string;
  src: string;
  addedAt: string;
  isSystemIdentity?: boolean;
}
