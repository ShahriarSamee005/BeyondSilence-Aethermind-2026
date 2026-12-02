import { Fraunces, Hind_Siliguri, Plus_Jakarta_Sans, Tiro_Bangla } from 'next/font/google';

/** Display serif (EN). Variable font. */
export const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
});

/** Body / UI sans (EN). Variable font. */
export const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

/** Display (BN). */
export const tiroBangla = Tiro_Bangla({
  weight: '400',
  subsets: ['bengali', 'latin'],
  display: 'swap',
  variable: '--font-tiro-bangla',
});

/** Body / UI (BN). */
export const hindSiliguri = Hind_Siliguri({
  weight: ['400', '500', '600', '700'],
  subsets: ['bengali', 'latin'],
  display: 'swap',
  variable: '--font-hind-siliguri',
});

/** All font CSS variables, applied as classes on <html>. */
export const fontVariables = [
  fraunces.variable,
  jakarta.variable,
  tiroBangla.variable,
  hindSiliguri.variable,
].join(' ');
