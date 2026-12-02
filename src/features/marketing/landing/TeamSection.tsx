import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { team } from '@/data/team';
import type { Locale } from '@/services/types';
import { container, SectionHeader, sectionY } from './shared';

/** Initials for a member without a photo yet. */
function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

/** §6.1 #10 Team. Renders nothing until src/data/team.ts has real people (no fakes, R3). */
export function TeamSection() {
  const t = useTranslations('landing.team');
  const locale = useLocale() as Locale;
  if (team.length === 0) return null;

  return (
    <section aria-labelledby="team-title" className={`${container} ${sectionY}`}>
      <SectionHeader id="team-title" eyebrow={t('eyebrow')} title={t('title')} />
      <Stagger as="ul" className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {team.map((m) => (
          <StaggerItem
            as="li"
            key={m.name.en}
            className="flex flex-col items-center gap-3 text-center"
          >
            {m.photo ? (
              <Image
                src={m.photo}
                alt=""
                width={240}
                height={240}
                className="aspect-square w-full max-w-40 rounded-full object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid aspect-square w-full max-w-40 place-items-center rounded-full bg-primary-soft text-display-lg font-extrabold text-primary-text"
              >
                {initials(m.name.en)}
              </span>
            )}
            <span className="flex flex-col">
              <span className="font-semibold">{m.name[locale]}</span>
              <span className="text-small text-muted-foreground">{m.role[locale]}</span>
            </span>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
