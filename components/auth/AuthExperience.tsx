'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

import { Link } from '@/i18n/navigation';
import { getStartedUrl } from '@/lib/auth/get-started';

import { AuthForm } from './AuthForm';
import { AuthSplit, AuthTitle } from './AuthSplit';
import { SocialRow } from './SocialRow';

// Sign-in, and only sign-in. Accounts are not self-serve — see
// lib/auth/get-started.ts — so the way out for a visitor with no account is a
// link to the plans, not a second mode of this screen.
export function AuthExperience({
  redirectTo,
  initialError,
}: {
  redirectTo?: string | undefined;
  initialError?: string | undefined;
}) {
  const t = useTranslations('Auth');
  const locale = useLocale();
  const [error, setError] = useState<string | null>(initialError ?? null);

  return (
    <AuthSplit>
      <AuthTitle title={t('signinTitle')} lede={t('signinLede')} />

      {error && (
        <div
          role="alert"
          className="text-ui text-danger mt-4 flex items-start justify-between gap-3 rounded-[12px] border border-[rgba(239,68,68,0.3)] bg-[rgba(239,68,68,0.06)] px-4 py-3 lg:mt-6"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError(null)}
            aria-label={t('dismiss')}
            className="shrink-0 font-semibold opacity-70 transition hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      <div className="mt-3.5 lg:mt-6">
        <SocialRow redirectTo={redirectTo} onError={setError} />
      </div>

      <div className="text-muted-foreground before:bg-line after:bg-line text-caption my-3 flex items-center gap-4 font-medium tracking-[0.12em] uppercase before:h-px before:flex-1 after:h-px after:flex-1 lg:my-6">
        {t('orWithEmail')}
      </div>

      <AuthForm redirectTo={redirectTo} onError={setError} />

      {/* Out of the app and onto the marketing site's plans, so it is a plain
          <a>: no locale prefix of ours, no client router. */}
      <p className="text-muted-foreground text-ui mt-3 text-center lg:mt-6">
        {t('noAccount')}{' '}
        <a
          href={getStartedUrl(locale)}
          className="text-link font-semibold underline-offset-4 hover:underline"
        >
          {t('getStarted')}
        </a>
      </p>

      <footer className="border-line text-muted-foreground text-caption mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 border-t pt-3 font-medium lg:mt-10 lg:gap-x-6 lg:pt-8">
        <Link href="/privacy" className="hover:text-link transition-colors">
          {t('footerPrivacy')}
        </Link>
        <Link href="/terms" className="hover:text-link transition-colors">
          {t('footerTerms')}
        </Link>
        <Link href="/security" className="hover:text-link transition-colors">
          {t('footerSecurity')}
        </Link>
      </footer>
    </AuthSplit>
  );
}
