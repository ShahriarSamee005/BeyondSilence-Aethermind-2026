import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const config: NextConfig = {
  output: 'export',
  images: { unoptimized: true }, // required for static export
  trailingSlash: true, // safe for any static host
};
export default withNextIntl(config);
