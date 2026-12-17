// The sign-in screens dressed in hoyosbaker.com's rules (owner, 2026-12-17).
// One module for the class strings, outside any 'use client' file, so the server
// shell and the client forms share them as plain strings.
//
// Buttons, after the site's styles/buttons.css: 44px tall, 7px corners, Inter
// 14px semibold, a flat fill with no shadow and no lift; hover changes the fill
// and nothing else. Blue for the action (#2563eb, since white on #2d6cff is
// 4.47:1), a 1px line for the second action. The line button is filled with the
// page's own tone (white, or night in the dark theme), never transparent: the
// graph paper would run through it (owner, 2026-12-17).
export const primaryButtonClass =
  'bg-blue hover:bg-blue-hover focus-visible:ring-brand/35 text-ui rounded-btn inline-flex h-11 w-full items-center justify-center gap-2 px-5 font-semibold text-white transition-colors outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-60';

export const lineButtonClass =
  'border-rule bg-card text-ink hover:bg-blue-pale focus-visible:ring-brand/35 text-ui rounded-btn inline-flex h-11 items-center justify-center gap-2.5 border px-5 font-semibold transition-colors outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-60';

/** The header's smaller line button, as the site's Log in: 36px, 13px. */
export const lineButtonSmClass =
  'border-rule bg-card text-ink hover:bg-blue-pale focus-visible:ring-brand/35 rounded-btn inline-flex h-9 items-center justify-center border px-3.5 text-small font-semibold whitespace-nowrap transition-colors outline-none focus-visible:ring-3';

// Fields, after the site's contact form: 12px corners, a hairline border, no
// shadow, and on focus the identity blue with a soft ring.
export const fieldClass =
  'border-rule bg-card text-ink text-body rounded-chip h-11 w-full border px-4 transition outline-none placeholder:text-muted-foreground/70 focus:border-brand focus:ring-3 focus:ring-brand/20 disabled:cursor-not-allowed disabled:opacity-60 lg:h-12';

/** The site's eyebrow and field labels: small capitals, spaced, in the body grey. */
export const eyebrowClass =
  'text-muted-foreground text-caption font-semibold tracking-[0.14em] uppercase';
