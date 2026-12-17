'use client';

// Shared auth form primitives, in hoyosbaker.com's rules since 2026-12-17: the
// label above in the site's small capitals, the field with 12px corners and a
// hairline, a password field with show/hide, and the strength meter. No icons
// inside the fields, as on the site's forms. Used by every auth form so styling
// stays in sync. Input ids are preserved (#email, #password, …) — the e2e relies on them.
import { Eye, EyeOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';

import { type AuthIssue, passwordStrength } from '@/lib/auth/rules';

import { eyebrowClass, fieldClass } from './styles';

/** A react-hook-form `validate` result for a rule of lib/auth/rules: the reader's own words, or true when it passes. */
export function useIssueMessage(): (issue: AuthIssue | null) => string | true {
  const t = useTranslations('Auth');
  return (issue) => (issue ? t(issue) : true);
}

export function Field({
  id,
  label,
  action,
  error,
  children,
}: {
  id: string;
  label: string;
  action?: React.ReactNode;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-2.5 lg:mb-4">
      <div className="mb-1 flex items-center justify-between gap-3 lg:mb-1.5">
        <label htmlFor={id} className={eyebrowClass}>
          {label}
        </label>
        {action}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-small text-danger mt-1.5 px-1">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordField({
  id,
  label,
  action,
  autoComplete,
  error,
  registration,
}: {
  id: string;
  label: string;
  action?: React.ReactNode;
  autoComplete: string;
  error?: string | undefined;
  registration: UseFormRegisterReturn;
}) {
  const t = useTranslations('Auth');
  const [show, setShow] = useState(false);
  return (
    <Field id={id} label={label} action={action} error={error}>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          placeholder="••••••••"
          autoComplete={autoComplete}
          className={`${fieldClass} pr-14`}
          {...registration}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? t('hidePassword') : t('showPassword')}
          aria-pressed={show}
          className="text-muted-foreground hover:bg-blue-pale hover:text-ink focus-visible:ring-brand/35 absolute top-1/2 right-2.5 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full transition outline-none focus-visible:ring-3"
        >
          {show ? (
            <EyeOff className="size-[18px]" aria-hidden="true" />
          ) : (
            <Eye className="size-[18px]" aria-hidden="true" />
          )}
        </button>
      </div>
    </Field>
  );
}

const STRENGTH_KEYS = [
  'strengthTooShort',
  'strengthWeak',
  'strengthFair',
  'strengthGood',
  'strengthStrong',
] as const;
const SEG_COLORS = ['', 'bg-danger', 'bg-warning', 'bg-blue', 'bg-success'];

export function StrengthMeter({ value }: { value: string }) {
  const t = useTranslations('Auth');
  const strength = passwordStrength(value);
  return (
    <div className="-mt-1 mb-4 px-1">
      <div className="grid grid-cols-4 gap-1" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 rounded-sm transition-colors ${i < strength ? SEG_COLORS[strength] : 'bg-line'}`}
          />
        ))}
      </div>
      <div className="text-muted-foreground text-micro mt-1.5 flex justify-between font-medium tracking-[0.08em] uppercase">
        <span>{t('strengthLabel')}</span>
        <b className="text-foreground font-semibold">
          {t(STRENGTH_KEYS[strength] ?? 'strengthTooShort')}
        </b>
      </div>
    </div>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="text-ui text-danger border-danger/30 bg-danger/5 rounded-chip mb-4 border px-4 py-3"
    >
      {message}
    </div>
  );
}

export function Spinner() {
  return (
    <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
