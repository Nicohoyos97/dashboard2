import Image from 'next/image';

import { Link } from '@/i18n/navigation';

// Logo + optional portal badge, used by the sidebar and the mobile top bar of
// both portals. The lockup is the stacked Hoyos Baker · Client Portal artwork
// the owner supplied (2026-12-17), 355×148, so it is sized by height and left
// to find its own width — at h-10 it comes to ~96 px. (It shipped at h-14,
// ~134 px, and read far too big in the sidebar and the phone's drawer.)
//
// Both variants render and CSS picks one: the theme lives in a class on <html>
// applied before paint, so swapping in markup avoids the flash a JS-side
// choice would cause, and neither theme ever shows the wrong artwork. The dark
// one is the same drawing with HOYOS in white and the blues lifted to the
// dark theme's link blue, the way hoyosbaker.com draws its logo at night.
//
// The compact bar — the only logo a phone sees — carries the mark alone
// instead (the stairs and the dot): the lockup would spend ~100 px of a 390 px
// bar that also holds the menu, the bell, the theme toggle and the page's own
// action, and the client already knows whose app they opened. Its dot is the
// blue the lockup's dark variant lifts, so it comes in two variants too. It is
// 24 px, close to the menu icon beside it (owner, 2026-12-19; it was 40 and
// outweighed the button), in a link that keeps the button's 40 px of height.
const LOCKUPS = [
  { src: '/brand/client-portal-lockup.png', visibility: 'dark:hidden' },
  { src: '/brand/client-portal-lockup-dark.png', visibility: 'hidden dark:block' },
] as const;
const LOCKUP = { width: 355, height: 148 } as const;

const MARKS = [
  { src: '/brand/client-portal-mark.png', visibility: 'dark:hidden' },
  { src: '/brand/client-portal-mark-dark.png', visibility: 'hidden dark:block' },
] as const;
const MARK_SIZE = 125;

export function Brand({
  href,
  badge,
  compact,
}: {
  href: string;
  badge?: string;
  compact?: boolean;
}) {
  // Full variant stacks the badge under the lockup, where the sidebar has the
  // vertical room and the pair reads as one title block. The compact variant
  // shares the mobile top bar with a 40 px menu button, so it stays on one line
  // rather than growing the bar.
  const layout = compact ? '-ml-2 flex h-10 items-center gap-2 px-1' : 'flex flex-col items-start gap-1.5';
  return (
    <Link href={href} className={layout} aria-label="Hoyos Baker">
      {compact
        ? MARKS.map((mark) => (
            <Image
              key={mark.src}
              src={mark.src}
              // The link carries the accessible name; the image would only repeat it.
              alt=""
              width={MARK_SIZE}
              height={MARK_SIZE}
              // 24 px on the screen: without `sizes` next/image offers its
              // 640 and 1080 px candidates for a thumbnail.
              sizes="24px"
              className={`size-6 shrink-0 ${mark.visibility}`}
            />
          ))
        : // No `priority` on any of them: it preloaded every one on every page,
          // though CSS shows one at a time (theme, breakpoint). Left lazy, the
          // one on screen loads and a `display: none` one never does.
          LOCKUPS.map((lockup) => (
            <Image
              key={lockup.src}
              src={lockup.src}
              alt=""
              width={LOCKUP.width}
              height={LOCKUP.height}
              // ~96 px at h-10: without `sizes` next/image offered the 640 and
              // 1080 px candidates for it.
              sizes="96px"
              className={`h-10 w-auto ${lockup.visibility}`}
            />
          ))}
      {badge && (
        <span className="bg-blue-pale text-link text-micro rounded-full px-2 py-0.5 font-semibold tracking-[0.02em]">
          {badge}
        </span>
      )}
    </Link>
  );
}
