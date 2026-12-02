import type { MetadataRoute } from 'next';
import en from '../../messages/en.json';

// Static export: written once at build time to /manifest.webmanifest.
// Text comes from the EN messages (no hard-coded strings); icons are the team logo.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: en.landing.meta.title,
    short_name: en.common.appName,
    description: en.landing.meta.description,
    start_url: '/en/app/',
    display: 'standalone',
    background_color: '#006b4f',
    theme_color: '#006b4f',
    icons: [
      { src: '/brand/logo-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/logo-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
