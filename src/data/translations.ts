import { Language } from '../types/site';

export interface SiteCopy {
  brandTitle: string;
  nav: {
    home: string;
    about: string;
    socials: string;
    gallery: string;
    contactCta: string;
  };
  controls: {
    darkMode: string;
    lightMode: string;
    switchToEn: string;
    switchToAr: string;
  };
  hero: {
    welcome: string;
    nameAr: string;
    nameEn: string;
    handle: string;
    role: string;
    bio: string;
    cta: string;
    portraitAlt: string;
  };
  about: {
    title: string;
    subtitle: string;
    nameLabel: string;
    nameValue: string;
    nicknameLabel: string;
    nicknameValue: string;
    roleLabel: string;
    roleValue: string;
    educationLabel: string;
    educationValue: string;
    bioLabel: string;
    bioValue: string;
  };
  socials: {
    title: string;
    subtitle: string;
    instagram: {
      name: string;
      role: string;
      handle: string;
      stats: {
        postsValue: string;
        postsLabel: string;
        followersValue: string;
        followersLabel: string;
        followingValue: string;
        followingLabel: string;
      };
      button: string;
      url: string;
    };
    whatsapp: {
      name: string;
      contactName: string;
      number: string;
      button: string;
      url: string;
    };
  };
  gallery: {
    title: string;
    subtitle: string;
    closeLightbox: string;
    previousPhoto: string;
    nextPhoto: string;
    defaultIdentityTitle: string;
    defaultIdentityCaption: string;
  };
  footer: {
    copyright: string;
    rights: string;
    thanks: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteCopy> = {
  ar: {
    brandTitle: 'محمد بن عبدون',
    nav: {
      home: 'الرئيسية',
      about: 'من أنا',
      socials: 'حساباتي',
      gallery: 'معرض صوري',
      contactCta: 'تواصل معي',
    },
    controls: {
      darkMode: 'الوضع الليلي',
      lightMode: 'الوضع النهاري',
      switchToEn: 'English',
      switchToAr: 'العربية',
    },
    hero: {
      welcome: 'مرحباً بك في عالمي الخاص',
      nameAr: 'محمد بن عبدون',
      nameEn: 'Muhammad Wissam bin Abdoun',
      handle: '@m_o_a_b_2',
      role: 'مصور فوتوغرافي',
      bio: 'مصور فوتوغرافي وطالب في الصف الأول الثانوي — شخص متواضع، أحب الحياة والتواصل مع الآخرين',
      cta: 'تواصل معي',
      portraitAlt: 'الصورة الشخصية لمحمد بن عبدون',
    },
    about: {
      title: 'من أنا؟',
      subtitle: 'الهوية الشخصية والتعريف',
      nameLabel: 'الاسم',
      nameValue: 'محمد وسام بن عبدون',
      nicknameLabel: 'اسم الشهرة',
      nicknameValue: 'MO_AB',
      roleLabel: 'المجال والهواية',
      roleValue: 'مصور فوتوغرافي',
      educationLabel: 'المرحلة الدراسية',
      educationValue: 'طالب في الصف الأول الثانوي',
      bioLabel: 'نبذة شخصية',
      bioValue:
        'شخص متواضع، أدرس في الصف الأول الثانوي وأمارس التصوير الفوتوغرافي، وأحب التعارف والتواصل ومشاركة لحظاتي مع الآخرين.',
    },
    socials: {
      title: 'حساباتي الاجتماعية',
      subtitle: 'يسعدني تواصلك ومتابعتك عبر القنوات الرسمية',
      instagram: {
        name: 'Instagram',
        role: 'مصور فوتوغرافي',
        handle: '@m_o_a_b_2',
        stats: {
          postsValue: '1',
          postsLabel: 'منشور',
          followersValue: '905',
          followersLabel: 'متابع',
          followingValue: '1,961',
          followingLabel: 'متابعة',
        },
        button: 'زيارة حسابي',
        url: 'https://www.instagram.com/m_o_a_b_2/',
      },
      whatsapp: {
        name: 'WhatsApp',
        contactName: 'محمد بن عبدون',
        number: '+967 778 182 405',
        button: 'راسلني على واتساب',
        url: 'https://wa.me/967778182405',
      },
    },
    gallery: {
      title: 'معرض صوري',
      subtitle: 'لحظات مختارة وإطلالة شخصية',
      closeLightbox: 'إغلاق العرض',
      previousPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
      defaultIdentityTitle: 'هوية MO_AB الرسمية',
      defaultIdentityCaption: 'الشعار الشخصي والهوية البصرية — @m_o_a_b_2',
    },
    footer: {
      copyright: 'محمد بن عبدون © 2026',
      rights: 'جميع الحقوق محفوظة',
      thanks: 'شكراً لزيارتك',
    },
  },
  en: {
    brandTitle: 'Muhammad Bin Abdoun',
    nav: {
      home: 'Home',
      about: 'Who Am I',
      socials: 'Socials',
      gallery: 'Gallery',
      contactCta: 'Contact Me',
    },
    controls: {
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      switchToEn: 'English',
      switchToAr: 'العربية',
    },
    hero: {
      welcome: 'Welcome to My Private World',
      nameAr: 'محمد بن عبدون',
      nameEn: 'Muhammad Wissam bin Abdoun',
      handle: '@m_o_a_b_2',
      role: 'Photographer',
      bio: 'Photographer & first-year secondary school student — a humble person who loves life and connecting with others',
      cta: 'Contact Me',
      portraitAlt: 'Profile portrait of Muhammad Wissam bin Abdoun',
    },
    about: {
      title: 'Who Am I?',
      subtitle: 'Personal Identity & Introduction',
      nameLabel: 'Full Name',
      nameValue: 'Muhammad Wissam bin Abdoun',
      nicknameLabel: 'Known As',
      nicknameValue: 'MO_AB',
      roleLabel: 'Profession & Craft',
      roleValue: 'Photographer',
      educationLabel: 'Education',
      educationValue: 'Studying in the first year of secondary school',
      bioLabel: 'Personal Bio',
      bioValue:
        'A humble person, currently studying in the first year of secondary school and passionate about photography, meeting people, and sharing my moments with others.',
    },
    socials: {
      title: 'My Social Accounts',
      subtitle: 'Connect and stay in touch through my official channels',
      instagram: {
        name: 'Instagram',
        role: 'Photographer',
        handle: '@m_o_a_b_2',
        stats: {
          postsValue: '1',
          postsLabel: 'Post',
          followersValue: '905',
          followersLabel: 'Followers',
          followingValue: '1,961',
          followingLabel: 'Following',
        },
        button: 'Visit My Profile',
        url: 'https://www.instagram.com/m_o_a_b_2/',
      },
      whatsapp: {
        name: 'WhatsApp',
        contactName: 'Muhammad Bin Abdoun',
        number: '+967 778 182 405',
        button: 'Message on WhatsApp',
        url: 'https://wa.me/967778182405',
      },
    },
    gallery: {
      title: 'My Photo Gallery',
      subtitle: 'Selected moments and personal visual showcase',
      closeLightbox: 'Close Viewer',
      previousPhoto: 'Previous Photo',
      nextPhoto: 'Next Photo',
      defaultIdentityTitle: 'MO_AB Official Emblem',
      defaultIdentityCaption: 'Personal monogram & visual identity — @m_o_a_b_2',
    },
    footer: {
      copyright: 'Muhammad Bin Abdoun © 2026',
      rights: 'All Rights Reserved',
      thanks: 'Thank you for visiting',
    },
  },
};
