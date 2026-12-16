import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { FIRM } from '@/lib/reports/brand';

import { ThemeToggle } from '../theme/ThemeToggle';
import { TestimonialPanel } from './TestimonialPanel';

// Shared authentication shell. On larger screens: a 60% form column that blends
// into the page background and a 40% photo hugging the right edge. On a phone the
// photo is a band across the top and the whole screen fits without scrolling: the
// band takes whatever height the form leaves (owner's request, 2026-12-15).
// Either way the photo carries the way back to the website on its left and the
// Hoyos Baker logo in its right corner.
export function AuthSplit({ children }: { children: React.ReactNode }) {
  const t = useTranslations('Auth');
  return (
    <div className="bg-paper min-h-svh overflow-x-hidden lg:py-2 lg:pr-2">
      <main className="flex min-h-svh w-full flex-col lg:grid lg:min-h-[calc(100svh-16px)] lg:grid-cols-[60fr_40fr] lg:gap-2">
        <div className="relative mx-3 mt-[max(0.75rem,env(safe-area-inset-top))] min-h-28 flex-1 overflow-hidden rounded-[22px] lg:order-last lg:mx-0 lg:mt-0 lg:min-h-0 lg:rounded-[28px]">
          <Image
            src="/auth/business-owner.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-[44%_8%] lg:object-[44%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/12 to-black/25"
          />

          <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 lg:p-6">
            {/* Out of the app and back to the marketing site, so it is a plain <a>:
                no locale prefix, no client router. The URL is the firm's, recorded
                once in `FIRM` — a second copy here is how the two would drift. The
                pill carries its own dark fill, so the white label reads over any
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
              priority
              className="size-11 rounded-full shadow-lg ring-2 ring-white/70 lg:size-14"
            />
          </div>

          <TestimonialPanel />
        </div>

        <section className="flex flex-col px-5 pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-10 lg:min-h-0 lg:justify-center lg:px-12 lg:py-8 xl:px-16">
          <div className="mx-auto w-full max-w-[420px]">{children}</div>
        </section>
      </main>
    </div>
  );
}

// The heading every auth screen opens with: the title on the left and the
// light/dark switch at the far right of the same line.
export function AuthTitle({ title, lede }: { title: React.ReactNode; lede: string }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-ink lg:text-hero min-w-0 text-[clamp(1.5rem,6.4vw,1.75rem)] leading-tight font-bold tracking-[-0.025em]">
          {title}
        </h1>
        <div className="shrink-0">
          <ThemeToggle compact />
        </div>
      </div>
      <p className="text-muted-foreground text-ui lg:text-body mt-1 leading-relaxed lg:mt-2">
        {lede}
      </p>
    </>
  );
}
