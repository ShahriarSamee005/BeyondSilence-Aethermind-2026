import { Hand, MapPinOff, MonitorPlay } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { container, IconTile, SectionHeader, sectionY } from './shared';

const CARDS = [
  { key: 'teachers', icon: MapPinOff },
  { key: 'videos', icon: MonitorPlay },
  { key: 'meaning', icon: Hand },
] as const;

/** §6.1 #3 Why learning is broken: three cards. */
export function BrokenSection() {
  const t = useTranslations('landing.broken');
  return (
    <section aria-labelledby="broken-title" className={`${container} ${sectionY}`}>
      <SectionHeader id="broken-title" eyebrow={t('eyebrow')} title={t('title')} />
      <Stagger as="ul" className="mt-12 grid gap-5 md:grid-cols-3">
        {CARDS.map(({ key, icon }) => (
          <StaggerItem
            as="li"
            key={key}
            className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-card"
          >
            <IconTile icon={icon} />
            <h3 className="text-h3">{t(`${key}.title`)}</h3>
            <p className="font-normal text-muted-foreground">{t(`${key}.body`)}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
