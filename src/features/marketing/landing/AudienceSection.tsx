import { Briefcase, GraduationCap, HandHeart, School, UsersRound } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Stagger, StaggerItem } from '@/components/motion/Stagger';
import { container, IconTile, SectionHeader, sectionY } from './shared';

// Learners first; Deaf & non-verbal users (Translate) last, like the product order.
const ROLES = [
  { key: 'families', icon: UsersRound },
  { key: 'teachers', icon: School },
  { key: 'employers', icon: Briefcase },
  { key: 'students', icon: GraduationCap },
  { key: 'deaf', icon: HandHeart },
] as const;

/** §6.1 #5 Who it's for: role cards with a one-line benefit each. */
export function AudienceSection() {
  const t = useTranslations('landing.audience');
  return (
    <section aria-labelledby="audience-title" className="bg-background-2">
      <div className={`${container} ${sectionY}`}>
        <SectionHeader id="audience-title" eyebrow={t('eyebrow')} title={t('title')} />
        <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(({ key, icon }) => (
            <StaggerItem as="li" key={key}>
              <div className="group flex h-full flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-card transition-[translate,background-color] duration-250 ease-out hover:-translate-y-1 hover:bg-surface-hover">
                <IconTile
                  icon={icon}
                  className="transition-transform duration-250 group-hover:rotate-[4deg]"
                />
                <h3 className="text-h3">{t(`${key}.title`)}</h3>
                <p className="font-normal text-muted-foreground">{t(`${key}.body`)}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
