import { es } from './topics/es';
import { en } from './topics/en';
import { zh } from './topics/zh';
import { fr } from './topics/fr';
import type { TopicLocaleContent, TopicContent } from './topic-types';

const LOCALE_CONTENT: Record<string, TopicLocaleContent> = { es, en, zh, fr };

export const TOPIC_SLUGS: string[] = Array.from(
  new Set([
    ...Object.keys(es),
    ...Object.keys(en),
    ...Object.keys(zh),
    ...Object.keys(fr),
  ])
);

export function getTopic(slug: string, locale: string): TopicContent | undefined {
  return LOCALE_CONTENT[locale]?.[slug];
}

export function topicLocales(slug: string): string[] {
  return Object.keys(LOCALE_CONTENT).filter((l) => LOCALE_CONTENT[l][slug]);
}

export function topicSlugsForLocale(locale: string): string[] {
  return Object.keys(LOCALE_CONTENT[locale] ?? {});
}

const HREFLANG: Record<string, string> = {
  es: 'es',
  en: 'en',
  zh: 'zh-Hans',
  fr: 'fr',
};

export function topicAlternates(slug: string, site: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of topicLocales(slug)) {
    map[HREFLANG[l] ?? l] = `${site}/${l}/${slug}`;
  }
  return map;
}
