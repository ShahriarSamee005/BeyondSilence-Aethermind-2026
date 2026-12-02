import { useTranslations } from 'next-intl';

/** First focusable element on every page: jumps to <main id="main">. */
export function SkipLink() {
  const t = useTranslations('common');
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-primary focus:px-5 focus:font-semibold focus:text-primary-foreground"
    >
      {t('skipToContent')}
    </a>
  );
}
