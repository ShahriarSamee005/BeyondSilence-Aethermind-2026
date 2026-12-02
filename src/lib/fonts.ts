import { Hind_Siliguri, Inter } from 'next/font/google';

/** The one brand font: Inter. */
export const inter = Inter({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

/**
 * Inter has no Bengali glyphs. Hind Siliguri is loaded with the Bengali subset
 * ONLY, so it is used for Bangla characters and nothing else (Latin text is
 * always Inter). Without it, Bangla would fall back to whatever the device has.
 */
export const hindSiliguri = Hind_Siliguri({
  weight: ['400', '500', '600', '700'],
  subsets: ['bengali'],
  display: 'swap',
  variable: '--font-hind-siliguri',
});

/** All font CSS variables, applied as classes on <html>. */
export const fontVariables = [inter.variable, hindSiliguri.variable].join(' ');
