// Where someone without an account goes.
//
// There is no self-serve sign-up: a portal account exists because a business
// bought a plan and the firm provisioned it (lib/firm/onboarding.ts sends the
// invitation). So "create an account" is a link out to the plans on the
// marketing site, not a form. `start=plans` opens that page straight on the
// plan cards — the "Start today" path — instead of its two-way chooser.
//
// The firm's URL is recorded once, in FIRM; a second copy here is how the two
// would drift.
import { FIRM } from '@/lib/reports/brand';

export function getStartedUrl(locale: string): string {
  return `${FIRM.siteUrl}${locale === 'es' ? '/es' : ''}/get-started/bookkeeping?start=plans`;
}

// The privacy policy and the terms live on the marketing site, not in the
// portal (owner's decision, 2026-12-15: the sign-in footer linked to /privacy,
// /terms and /security here, and all three were 404s). The slugs are translated
// there, so each locale names its own path.
const LEGAL_PATHS = {
  privacy: { en: '/privacy', es: '/es/privacidad' },
  terms: { en: '/terms', es: '/es/terminos' },
} as const;

export function legalUrl(page: keyof typeof LEGAL_PATHS, locale: string): string {
  return `${FIRM.siteUrl}${LEGAL_PATHS[page][locale === 'es' ? 'es' : 'en']}`;
}
