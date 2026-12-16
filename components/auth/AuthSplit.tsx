import { ArrowLeft } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

import { legalUrl } from '@/lib/auth/get-started';
import { FIRM } from '@/lib/reports/brand';

import { ThemeToggle } from '../theme/ThemeToggle';
import { TestimonialPanel } from './TestimonialPanel';

// Shared authentication shell (owner's requests, 2026-12-15). On larger screens:
// a 40% photo with the reviews hugging the left edge — the way back to the website
// on its left, the Hoyos Baker logo in its right corner — and a 60% form column
// that blends into the page background. On a phone there is no photo and no logo:
// a header with the way back on the left and the light/dark switch on the right,
// then the form, and the whole screen fits without scrolling.
export function AuthSplit({ children }: { children: React.ReactNode }) {
  const t = useTranslations('Auth');
  return (
    <div className="bg-paper min-h-svh overflow-x-hidden lg:py-2 lg:pl-2">
      <main className="flex min-h-svh w-full flex-col lg:grid lg:min-h-[calc(100svh-16px)] lg:grid-cols-[40fr_60fr] lg:gap-2">
        <div className="relative hidden overflow-hidden rounded-[28px] lg:block">
          {/* `1px` below the breakpoint: display:none does not stop a browser from
              fetching an <img>, and `priority` preloads it, so a phone would download
              the photo it never sees. This makes the smallest srcset candidate the
              one it picks. */}
          <Image
            src="/auth/business-owner.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 1px"
            className="object-cover object-[44%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/12 to-black/25"
          />

          <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-6">
            {/* The pill carries its own dark fill, so the white label reads over any
                part of the photo: black at 55% over pure white is still 4.7:1. */}
            <a
              href={FIRM.siteUrl}
              className="text-ui inline-flex min-h-10 items-center gap-1.5 rounded-full bg-black/55 px-3.5 font-semibold text-white backdrop-blur-md transition-colors outline-none hover:bg-black/70 focus-visible:ring-3 focus-visible:ring-white/70"
            >
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
              {t('backToWebsite')}
            </a>
            <Image
              src="/brand/logo-wordmark.png"
              alt="Hoyos Baker"
              width={64}
              height={64}
              sizes="(min-width: 1024px) 56px, 1px"
              className="size-14 rounded-full shadow-lg ring-2 ring-white/70"
            />
          </div>

          <TestimonialPanel />
        </div>

        <section className="flex flex-1 flex-col px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-10 lg:min-h-0 lg:px-12 lg:py-8 xl:px-16">
          <header className="flex items-center justify-between gap-3 lg:hidden">
            {/* Out of the app and back to the marketing site, so it is a plain <a>
                (here and on the photo): no locale prefix, no client router. The URL
                is the firm's, recorded once in `FIRM` — a second copy here is how the
                two would drift. */}
            <a
              href={FIRM.siteUrl}
              className="text-muted-foreground hover:text-link focus-visible:ring-brand/35 text-ui -ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 font-semibold transition-colors outline-none focus-visible:ring-3"
            >
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
              {t('backToWebsite')}
            </a>
            <ThemeToggle compact />
          </header>

          <div className="flex flex-1 items-center py-6 lg:py-0">
            <div className="mx-auto w-full max-w-[420px]">{children}</div>
          </div>
        </section>
      </main>
    </div>
  );
}

// The heading every auth screen opens with, left-aligned. On larger screens the
// light/dark switch sits at the far right of its line; on a phone it is in the
// header instead, so the title has the whole width.
export function AuthTitle({ title, lede }: { title: React.ReactNode; lede: string }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-ink text-display lg:text-hero min-w-0 leading-tight font-bold tracking-[-0.025em]">
          {title}
        </h1>
        <div className="hidden shrink-0 lg:block">
          <ThemeToggle compact />
        </div>
      </div>
      <p className="text-muted-foreground text-ui lg:text-body mt-1 leading-relaxed lg:mt-2">
        {lede}
      </p>
    </>
  );
}

// The legal links under every auth screen. Out of the app and onto the marketing
// site, where the policies live, so they are plain <a>s: no client router.
export function AuthFooter() {
  const t = useTranslations('Auth');
  const locale = useLocale();
  return (
    <footer className="border-line text-muted-foreground text-caption mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t pt-3 font-medium lg:mt-10 lg:pt-8">
      <a href={legalUrl('privacy', locale)} className="hover:text-link transition-colors">
        {t('footerPrivacy')}
      </a>
      <a href={legalUrl('terms', locale)} className="hover:text-link transition-colors">
        {t('footerTerms')}
      </a>
    </footer>
  );
}
