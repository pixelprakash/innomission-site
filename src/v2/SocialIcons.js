import React from 'react';

/* Official marks, in each network's own colour. They sit beside a text label,
   so they are hidden from screen readers. */
const Icon = ({ children, size = 20, className = '' }) => (
  <svg className={`v2-social ${className}`} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
    {children}
  </svg>
);

export const LinkedInIcon = ({ colour = 'currentColor', ...props }) => (
  <Icon {...props}>
    <path fill={colour} d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </Icon>
);

export const YouTubeIcon = (props) => (
  <Icon {...props}>
    <path fill="#ff0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
    <path fill="#fff" d="M9.545 15.568V8.432L15.818 12z" />
  </Icon>
);

export const InstagramIcon = (props) => (
  <Icon {...props}>
    <defs>
      <linearGradient id="v2-instagram" gradientUnits="userSpaceOnUse" x1="2" y1="22" x2="22" y2="2">
        <stop offset="0" stopColor="#f58529" />
        <stop offset="0.45" stopColor="#dd2a7b" />
        <stop offset="1" stopColor="#515bd4" />
      </linearGradient>
    </defs>
    <g fill="none" stroke="url(#v2-instagram)" strokeWidth="2.2">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.6" />
    </g>
    <circle cx="17.5" cy="6.5" r="1.4" fill="url(#v2-instagram)" />
  </Icon>
);
