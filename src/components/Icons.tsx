import React from 'react';

export const InstagramOfficialIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="2.25"
      y="2.25"
      width="19.5"
      height="19.5"
      rx="5.5"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
  </svg>
);

export const WhatsAppOfficialIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20.52 11.78c0 4.86-3.95 8.8-8.82 8.8a8.78 8.78 0 0 1-4.26-1.1l-4.69 1.24 1.27-4.56a8.75 8.75 0 0 1-1.14-4.38c0-4.86 3.95-8.8 8.82-8.8 4.87 0 8.82 3.94 8.82 8.8Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M9.42 8.55c-.2-.46-.42-.47-.62-.48h-.52c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.24 0 1.32.96 2.6 1.1 2.78.13.18 1.86 2.98 4.59 4.06 2.27.9 2.73.72 3.22.67.5-.05 1.6-.65 1.82-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.18-1.35-.81-.72-1.35-1.61-1.51-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.47.14-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.13-.6-1.48-.84-2.01Z"
      fill="currentColor"
    />
  </svg>
);

export const MonogramSeal: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="MO_AB Monogram Seal"
  >
    <defs>
      <radialGradient id="sealBg" cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#1B1811" />
        <stop offset="65%" stopColor="#0D0C0A" />
        <stop offset="100%" stopColor="#050506" />
      </radialGradient>
      <linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F5DC8B" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#9A7820" />
      </linearGradient>
    </defs>
    <rect width="400" height="400" fill="url(#sealBg)" />
    <circle cx="200" cy="200" r="176" stroke="url(#goldStroke)" strokeWidth="1.2" strokeOpacity="0.45" />
    <circle
      cx="200"
      cy="200"
      r="160"
      stroke="url(#goldStroke)"
      strokeWidth="0.8"
      strokeDasharray="3 6"
      strokeOpacity="0.55"
    />
    {/* Architectural Octagon Star Frame */}
    <rect
      x="110"
      y="110"
      width="180"
      height="180"
      stroke="url(#goldStroke)"
      strokeWidth="1.1"
      strokeOpacity="0.35"
    />
    <rect
      x="110"
      y="110"
      width="180"
      height="180"
      transform="rotate(45 200 200)"
      stroke="url(#goldStroke)"
      strokeWidth="1.1"
      strokeOpacity="0.35"
    />
    <text
      x="200"
      y="206"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="url(#goldStroke)"
      fontSize="52"
      fontWeight="700"
      letterSpacing="4"
      fontFamily="'Cormorant Garamond', Georgia, serif"
    >
      MO_AB
    </text>
    <text
      x="200"
      y="252"
      textAnchor="middle"
      fill="#D4AF37"
      fillOpacity="0.78"
      fontSize="13"
      letterSpacing="3"
      fontFamily="'Cairo', sans-serif"
    >
      @m_o_a_b_2
    </text>
  </svg>
);
