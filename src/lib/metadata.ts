import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { toAppLocale } from '@/i18n/routing';

type Params = Promise<{ locale: string }>;
type MetaNamespace = 'home' | 'learn' | 'practice' | 'translate' | 'progress' | 'teacher';
type NamedDescriptionKey =
  'learn.meta.categoryDescription' | 'lesson.meta.description' | 'practice.meta.sessionDescription';

/** "<title> | Beyond Silence" + description, from `<namespace>.meta` messages. */
export async function appMetadata(params: Params, namespace: MetaNamespace): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale });
  return {
    title: `${t(`${namespace}.meta.title`)} | ${t('common.appName')}`,
    description: t(`${namespace}.meta.description`),
  };
}

/** Same, for pages named after a sign or category ("Thank you | Beyond Silence"). */
export async function namedMetadata(
  params: Params,
  name: Record<'en' | 'bn', string>,
  descriptionKey: NamedDescriptionKey,
): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale });
  return {
    title: `${name[locale]} | ${t('common.appName')}`,
    description: t(descriptionKey, { name: name[locale] }),
  };
}
