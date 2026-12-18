# Brand assets

Drop the real logo files here. Phase 1 (`/signin` `BrandMark`, favicon, social
previews) references these exact filenames, so keep the names as written.

The wordmark is the stacked lockup: **"Hoyos"** in navy `#0b1a3a` over
**"Baker"** in blue `#2d6cff`.

## Files to add

| Filename | Purpose | Dimensions | Format | Background |
|---|---|---|---|---|
| `client-portal-lockup.png` | **Dashboard logo** — the stacked Hoyos Baker · Client Portal lockup the owner supplied (2026-12-17), in the sidebar and drawer of both portals (renders 40px tall, ~96px wide) | 355×148 today; ≥2× the render height | PNG | **Transparent** |
| `client-portal-lockup-dark.png` | Dark-surface variant: HOYOS in white, both blues lifted to the dark link blue `#60a5fa`, the yellow unchanged. `Brand.tsx` renders both and CSS shows one, so neither theme ever paints the wrong artwork | 355×148 | PNG | **Transparent** |
| `client-portal-mark.png` / `client-portal-mark-dark.png` | **Mobile logo** — the stairs and the dot alone, cropped from the lockup, in the compact top bar of both portals (renders 40px). Two variants because the dot is the blue the dark lockup lifts | 125×125; ≥2× the render size | PNG | **Transparent** |
| `hoyos-baker-steps.png` / `hoyos-baker-steps-dark.png` | **Sign-in logo** — hoyosbaker.com's own header logo (the staircase and the dot beside HOYOS over BAKER), copied from the site's `public/assets/` on 2026-12-18, in the header of the sign-in, invitation and password screens (`AuthSplit.tsx`; renders 30px tall on a phone, 40px from `lg`). The dark file is the site's: HOYOS light, BAKER in the dark link blue, the yellow kept. It replaced `hoyos-baker-block.png`, the site's older logo without the stairs | 397×122 | PNG | **Transparent** |
| `logo-wordmark.png` | Unused — the old two-line wordmark the retired sign-in `BrandMark` showed. Nothing in the app references it | ~480×480 | PNG | **Transparent** |
| `icon.png` | Favicon / app-icon source — the staircase mark, the same artwork hoyosbaker.com serves as its `favicon.png` (500 px there, centred on 512 here). `/favicon.ico` (16/32/48) is generated from it; `apple-icon.png` is the site's own `apple-touch-icon.png` (180, on white). All three are declared in `metadata.icons` in `app/[locale]/layout.tsx` | 512×512 square | PNG | Transparent |
| `og-image.png` | Optional — social/link preview (Phase 7) | 1200×630 | PNG | Solid paper `#f3ece0` |

## Specs

- **Color profile:** sRGB. Use the exact brand hex: navy `#0b1a3a`, blue `#2d6cff`.
- **Transparency:** the wordmark + icon must have a transparent background (PNG-24 with alpha) so they sit cleanly on any surface.
- **Trim & safe area:** trim empty canvas to the artwork, then re-add ~8% padding on all sides so the lockup isn't flush to the edge.
- **Resolution:** export at ≥2× the display size to stay crisp on retina (e.g. a 96px BrandMark wants ≥192px of real pixels; 480px gives headroom).
- **Square icon:** center the "HB" monogram or the stacked lockup in a square with even margins; avoid text that becomes illegible at 32×32.
- **SVG is welcome too:** if you have vector source, add `logo-wordmark.svg` alongside the PNG and we'll prefer it (sharper, themeable). PNG remains the required fallback.

## Not committed

Real binary assets are provided by the client and added here directly. This
README is the only file checked in until then.
