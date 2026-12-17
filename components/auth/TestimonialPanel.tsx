'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

const REVIEW_COUNT = 3;
const ROTATION_MS = 7_000;

// The review under the photo, as hoyosbaker.com writes its reviews (owner,
// 2026-12-17): a cell under a hairline, blue quotation marks, the words without
// quotes of their own, then a hairline and who said it. No stars and no glass,
// which the site does not use.
export function TestimonialPanel() {
  const t = useTranslations('Auth');
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reducedMotion) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % REVIEW_COUNT),
      ROTATION_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      aria-label={t('testimonialRegion')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      className="border-rule border-t px-7 py-6 xl:px-9 xl:py-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden="true"
          className="font-display text-link block h-7 text-[48px] leading-[0.9] font-bold"
        >
          “
        </span>
        <div className="flex gap-1.5" role="group" aria-label={t('testimonialNavigation')}>
          {Array.from({ length: REVIEW_COUNT }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={t('testimonialGoTo', { number: index + 1 })}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`focus-visible:ring-brand/40 h-2 rounded-full transition-all outline-none focus-visible:ring-3 motion-reduce:transition-none ${active === index ? 'bg-ink w-6' : 'bg-rule hover:bg-muted-foreground w-2'}`}
            />
          ))}
        </div>
      </div>

      {/* One grid cell for all three: the cell is as tall as the longest review at
          this width, so nothing has to guess a min-height per breakpoint and per
          language, and the photo above never jumps as they rotate. */}
      <div className="mt-3 grid">
        {Array.from({ length: REVIEW_COUNT }, (_, index) => (
          <article
            key={index}
            aria-hidden={active !== index}
            className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-700 motion-reduce:transition-none ${active === index ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <blockquote className="text-ink text-title xl:text-heading mb-4 leading-[1.45] font-medium tracking-[-0.01em] text-pretty">
              {t(`testimonial${index + 1}Quote`)}
            </blockquote>
            <div className="border-rule mt-auto border-t pt-3.5">
              <p className="text-ink text-ui font-semibold">{t(`testimonial${index + 1}Name`)}</p>
              <p className="text-muted-foreground text-small mt-0.5">
                {t(`testimonial${index + 1}Role`)}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
