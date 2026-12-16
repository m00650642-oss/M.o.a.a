import { GalleryPhoto } from '../types/site';

export const PROFILE_PORTRAIT_SRC = '/photos/mo_ab_post.jpg';

export const STATIC_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'mo-ab-portrait-1',
    titleAr: 'محمد بن عبدون — إطلالة رسمية',
    titleEn: 'Muhammad Bin Abdoun — Official Portrait',
    src: '/photos/mo_ab_post.jpg',
    addedAt: '2026',
  },
];

export const STORAGE_KEYS = {
  THEME: 'mo_ab_theme_v1',
  LANG: 'mo_ab_lang_v1',
} as const;
