// Shared auth layout for the forgot/reset password pages — same card + visual
// panel as the sign-in screen (via AuthSplit), without duplicating the chrome.
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';

import { AuthSplit, AuthTitle } from './AuthSplit';

export function AuthScaffold({
  title,
  lede,
  children,
  footer,
}: {
  title: React.ReactNode;
  lede: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const t = useTranslations('Auth');
  return (
    <AuthSplit>
      <Link
        href="/signin"
        className="text-muted-foreground hover:text-link text-ui mb-4 inline-flex items-center gap-1.5 font-semibold transition-colors lg:mb-8"
      >
        <BackArrow />
        {t('backToSignIn')}
      </Link>

      <AuthTitle title={title} lede={lede} />

      <div className="mt-5 lg:mt-6">{children}</div>

      {footer && <p className="text-muted-foreground text-ui mt-5">{footer}</p>}

      <footer className="border-line text-muted-foreground text-caption mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 border-t pt-4 font-medium lg:mt-10 lg:gap-x-6 lg:pt-8">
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

function BackArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[18px]"
      aria-hidden="true"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}
