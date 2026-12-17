'use client';

import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';

import { Link } from '@/i18n/navigation';
import { requestPasswordReset } from '@/lib/auth/actions';
import { emailIssue } from '@/lib/auth/rules';
import type { ForgotPasswordValues } from '@/lib/auth/schemas';

import { ErrorBanner, Field, Spinner, useIssueMessage } from './fields';
import { fieldClass, primaryButtonClass } from './styles';

export function ForgotPasswordForm() {
  const t = useTranslations('Auth');
  const issueMessage = useIssueMessage();
  const [isPending, startTransition] = useTransition();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    mode: 'onBlur',
  });

  const onSubmit = handleSubmit((values) => {
    setError(null);
    startTransition(async () => {
      const res = await requestPasswordReset(values.email);
      if (res.ok) setSent(true);
      else setError(res.error);
    });
  });

  if (sent) {
    return (
      <div className="border-rule bg-card rounded-chip border p-6 text-center">
        <h2 className="font-display text-ink text-heading font-bold">{t('checkEmailTitle')}</h2>
        <p className="text-muted-foreground mt-2 text-body leading-relaxed">
          {t('forgotSentBody')}
        </p>
        <Link
          href="/signin"
          className="text-link mt-4 inline-block text-ui font-semibold underline-offset-4 hover:underline"
        >
          {t('backToSignIn')}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col">
      {error && <ErrorBanner message={error} />}

      <Field id="email" label={t('emailLabel')} error={errors.email?.message}>
        <input
          id="email"
          type="email"
          placeholder={t('emailPlaceholder')}
          autoComplete="email"
          className={fieldClass}
          {...register('email', { validate: (value) => issueMessage(emailIssue(value)) })}
        />
      </Field>

      <button
        type="submit"
        disabled={isPending}
        className={`${primaryButtonClass} mt-2`}
      >
        {isPending ? (
          <>
            <Spinner />
            {t('sending')}
          </>
        ) : (
          t('sendResetLink')
        )}
      </button>
    </form>
  );
}
