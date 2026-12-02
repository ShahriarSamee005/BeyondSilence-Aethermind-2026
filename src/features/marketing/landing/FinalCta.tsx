import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/navigation';
import { container } from './shared';

/** §6.1 #11 Final call to action, with a soft green glow from the centre. */
export function FinalCta() {
  const t = useTranslations('landing.final');
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[42rem] -translate-1/2 rounded-full bg-primary/20 blur-3xl"
      >
        <div className="size-full animate-glow rounded-full bg-primary/10" />
      </div>
      <div
        className={`${container} relative flex flex-col items-center gap-6 py-28 text-center md:py-36`}
      >
        <h2 id="final-title" className="max-w-3xl text-display-lg font-extrabold text-balance">
          {t('title')}
        </h2>
        <p className="max-w-xl text-body-lg font-normal text-muted-foreground">{t('body')}</p>
        <Button asChild size="lg">
          <Link href="/app/onboarding">
            {t('cta')}
            <ArrowRight aria-hidden="true" strokeWidth={1.75} />
          </Link>
        </Button>
      </div>
    </section>
  );
}
