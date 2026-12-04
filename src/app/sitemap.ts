import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site';
import { TOPIC_SLUGS, topicAlternates, topicLocales } from '@/data/topics';

const HREFLANG: Record<string, string> = {
  es: 'es',
  en: 'en',
  zh: 'zh-Hans',
  fr: 'fr',
};

function localeUrl(locale: string, path = ''): string {
  return `${SITE_URL}/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    const url = localeUrl(locale);
    const languages: Record<string, string> = {};
    for (const l of routing.locales) languages[HREFLANG[l]] = localeUrl(l);
    languages['x-default'] = localeUrl('es');
    entries.push({ url, alternates: { languages } });
  }

  const publicPaths = ['nearby', 'privacy-policy', 'terms-of-service', 'cookie-settings'];
  for (const page of publicPaths) {
    for (const locale of routing.locales) {
      const url = localeUrl(locale, `/${page}`);
      const languages: Record<string, string> = {};
      for (const l of routing.locales) languages[HREFLANG[l]] = localeUrl(l, `/${page}`);
      languages['x-default'] = localeUrl('es', `/${page}`);
      entries.push({ url, alternates: { languages } });
    }
  }

  for (const slug of TOPIC_SLUGS) {
    const languages = topicAlternates(slug, SITE_URL);
    for (const locale of topicLocales(slug)) {
      entries.push({ url: localeUrl(locale, `/${slug}`), alternates: { languages } });
    }
  }

  return entries;
}
