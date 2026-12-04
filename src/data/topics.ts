import { routing } from '@/i18n/routing';
import { es } from './topics/es';
import { en } from './topics/en';
import { zh } from './topics/zh';
import { fr } from './topics/fr';
import type { TopicLocaleContent, TopicContent } from './topic-types';

import { makeNearbyTopics, placePhotos } from './nearby';
import { legacyPlaces } from './nearby/legacy';

const legacyContent: Record<string, TopicLocaleContent> = { es, en, zh, fr };
const LOCALE_CONTENT = Object.fromEntries(Object.entries(legacyContent).map(([locale, topics]) => [
  locale, { ...topics, ...makeNearbyTopics(locale) },
]));

export const TOPIC_SLUGS = Array.from(new Set(Object.values(LOCALE_CONTENT).flatMap(Object.keys)));

export function getTopic(slug: string, locale: string): TopicContent | undefined {
  const content = LOCALE_CONTENT[locale]?.[slug];
  const place = legacyPlaces[slug];
  if (content && place) return { ...content, place: { ...place, photo: place.photo ?? placePhotos[slug] } };
  return content;
}

export function topicLocales(slug: string) {
  return routing.locales.filter((locale) => LOCALE_CONTENT[locale][slug]);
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
  if (map.es) map['x-default'] = map.es;
  return map;
}
