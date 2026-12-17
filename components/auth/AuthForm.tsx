'use client';

import { useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { useForm } from 'react-hook-form';

import { Link } from '@/i18n/navigation';
import { signInWithPassword } from '@/lib/auth/actions';
import { emailIssue } from '@/lib/auth/rules';
import type { SignInValues } from '@/lib/auth/schemas';

import { Field, PasswordField, Spinner, useIssueMessage } from './fields';
import { fieldClass, primaryButtonClass } from './styles';

export function AuthForm({
  redirectTo,
  onError,
}: {
  redirectTo?: string | undefined;
  onError: (message: string | null) => void;
}) {
  const t = useTranslations('Auth');
  const issueMessage = useIssueMessage();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInValues>({
    mode: 'onBlur',
    defaultValues: { remember: true },
  });

  const onSubmit = handleSubmit((values) => {
    onError(null);
    startTransition(async () => {
      const result = await signInWithPassword(
        { email: values.email, password: values.password, remember: values.remember ?? true },
        redirectTo,
      );
      // signInWithPassword redirects on success and never returns here.
      if (!result.ok) onError(result.error);
    });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col">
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

      <PasswordField
        id="password"
        label={t('passwordLabel')}
        autoComplete="current-password"
        error={errors.password?.message}
        registration={register('password', {
          validate: (value) => issueMessage(value.length > 0 ? null : 'passwordRequired'),
        })}
      />

      <div className="text-small mb-3 flex items-center justify-between gap-4 lg:mb-4">
        <label className="text-muted-foreground flex min-h-9 cursor-pointer items-center gap-2.5 font-medium lg:min-h-11">
          <input
            type="checkbox"
            className="border-rule focus-visible:ring-brand/35 bg-card accent-brand size-4 rounded border outline-none focus-visible:ring-3"
            {...register('remember')}
          />
          <span>{t('keepSignedIn')}</span>
        </label>
        <Link
          href="/forgot-password"
          className="text-link focus-visible:ring-brand/35 rounded-sm font-semibold whitespace-nowrap outline-none hover:underline focus-visible:ring-3"
        >
          {t('forgotPassword')}
        </Link>
      </div>

      <button type="submit" disabled={isPending} className={`${primaryButtonClass} mt-1`}>
        {isPending ? (
          <>
            <Spinner />
            {t('signingIn')}
          </>
        ) : (
          t('signIn')
        )}
      </button>
    </form>
  );
}
