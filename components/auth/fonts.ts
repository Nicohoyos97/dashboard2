// The sign-in screens' headline face (owner, 2026-12-17): IBM Plex Sans 700, the
// face hoyosbaker.com sets its titles in. Only the auth shell applies the variable,
// so the rest of the portal stays Inter alone and never downloads it.
import { IBM_Plex_Sans } from 'next/font/google';

export const plex = IBM_Plex_Sans({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-plex',
  display: 'swap',
});
