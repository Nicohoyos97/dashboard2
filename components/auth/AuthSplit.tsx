import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

import { legalUrl } from '@/lib/auth/get-started';
import { FIRM } from '@/lib/reports/brand';

import { ThemeToggle } from '../theme/ThemeToggle';
import { TestimonialPanel } from './TestimonialPanel';
import { plex } from './fonts';
import { eyebrowClass, lineButtonSmClass } from './styles';

// Shared authentication shell, dressed in hoyosbaker.com's rules (owner,
// 2026-12-17). The site's framed column: a white page, a hairline down each side
// of a column at most 1360px wide (gutters of clamp(24px, 8vw, 140px), 12px on a
// phone), a header with the HOYOS BAKER logo, and cells split by hairlines. On
// larger screens the photo and a review fill the left cell (40%, flush with the
// rules); the form sits on the plain page in the right one, with no graph paper
// (owner, 2026-12-17: "déjalo full blanco"). On a phone there is no
// photo, and the whole screen still fits without scrolling.
export function AuthSplit({ children }: { children: React.ReactNode }) {
  const t = useTranslations('Auth');
  return (
    <div className={`${plex.variable} auth-site bg-card text-ink min-h-svh overflow-x-hidden`}>
      <div className="border-rule mx-auto flex min-h-svh w-[min(calc(100%-24px),1360px)] flex-col border-x min-[881px]:w-[min(calc(100%-2*clamp(24px,8vw,140px)),1360px)]">
        <header className="border-rule flex items-center justify-between gap-3 border-b px-4 pt-[max(0.625rem,env(safe-area-inset-top))] pb-2.5 sm:px-6 lg:py-3.5">
          {/* Out of the app and back to the marketing site, so both are plain <a>s:
              no locale prefix, no client router. The URL is the firm's, recorded
              once in `FIRM`. */}
          <a
            href={FIRM.siteUrl}
            className="focus-visible:ring-brand/35 rounded-sm outline-none focus-visible:ring-3"
          >
            {/* The site's logo since 2026-12-17: the yellow staircase and the blue dot
                beside HOYOS over BAKER (hoyosbaker.com's hoyos-baker-steps.png, 397×122).
                The invert-and-turn the old block logo took in dark would turn the yellow
                brown, so, like the site, it has its own dark file (HOYOS light, BAKER in
                the dark link blue, the yellow kept) and CSS shows one: the theme class is
                on <html> before paint, so there is no flash, and the hidden one is out of
                the accessibility tree. 30px on a phone and 40px from lg, the site's
                header sizes (~130px wide at 40); only the light one preloads. */}
            <Image
              src="/brand/hoyos-baker-steps.png"
              alt="Hoyos Baker"
              width={397}
              height={122}
              sizes="130px"
              priority
              className="block h-7.5 w-auto lg:h-10 dark:hidden"
            />
            <Image
              src="/brand/hoyos-baker-steps-dark.png"
              alt="Hoyos Baker"
              width={397}
              height={122}
              sizes="130px"
              className="hidden h-7.5 w-auto lg:h-10 dark:block"
            />
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle variant="round" />
            <a href={FIRM.siteUrl} className={lineButtonSmClass}>
              {t('backToWebsite')}
            </a>
          </div>
        </header>

        <main className="flex flex-1 flex-col lg:grid lg:grid-cols-[40fr_60fr]">
          <aside className="border-rule hidden flex-col border-r lg:flex">
            <div className="relative min-h-[240px] flex-1">
              {/* `1px` below the breakpoint: display:none does not stop a browser from
                  fetching an <img>, and `priority` preloads it, so a phone would
                  download the photo it never sees. This makes the smallest srcset
                  candidate the one it picks. */}
              <Image
                src="/auth/business-owner.jpg"
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 1px"
                className="object-cover object-[44%_center]"
              />
            </div>
            <TestimonialPanel />
          </aside>

          <section className="flex flex-1 items-center px-5 py-5 sm:px-10 lg:px-12 lg:py-10">
            <div className="mx-auto w-full max-w-[420px]">{children}</div>
          </section>
        </main>

        <AuthFooter />
      </div>
    </div>
  );
}

// The heading every auth screen opens with: the site's eyebrow, then the title in
// IBM Plex Sans 700 with one accent word in blue — the site's headline rule, the
// accent carried by colour alone — and the lede in the body grey.
export function AuthTitle({ title, lede }: { title: string; lede: string }) {
  const t = useTranslations('Auth');
  return (
    <>
      <p className={eyebrowClass}>{t('eyebrow')}</p>
      <h1 className="font-display text-ink text-display mt-2 leading-[1.05] font-bold tracking-[-0.025em] text-balance lg:mt-3 lg:text-[40px]">
        <Accented text={title} />
      </h1>
      <p className="text-muted-foreground text-ui lg:text-body mt-1.5 leading-relaxed lg:mt-3">
        {lede}
      </p>
    </>
  );
}

/** The title's last word in blue; punctuation after it ("contraseña?") stays in ink. */
function Accented({ text }: { text: string }) {
  const match = /^(.*\s)?(\S+?)([?!.…]*)$/u.exec(text);
  if (!match) return text;
  const [, head = '', word, tail] = match;
  return (
    <>
      {head}
      <span className="text-link">{word}</span>
      {tail}
    </>
  );
}

// The legal links along the frame's foot. Out of the app and onto the marketing
// site, where the policies live, so they are plain <a>s: no client router.
export function AuthFooter() {
  const t = useTranslations('Auth');
  const locale = useLocale();
  return (
    <footer className="border-rule text-muted-foreground text-caption flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-t px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] font-medium lg:py-3.5">
      <a href={legalUrl('privacy', locale)} className="hover:text-link transition-colors">
        {t('footerPrivacy')}
      </a>
      <a href={legalUrl('terms', locale)} className="hover:text-link transition-colors">
        {t('footerTerms')}
      </a>
    </footer>
  );
}
