import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site';
import { TOPIC_SLUGS, topicLocales } from '@/data/topics';

const HREFLANG: Record<string, string> = {
  es: 'es',
  en: 'en',
  zh: 'zh-Hans',
  fr: 'fr',
};

function localeUrl(locale: string, path = ''): string {
  return locale === 'es' ? `${SITE_URL}/es${path}` : `${SITE_URL}/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const locale of routing.locales) {
    const url = localeUrl(locale);
    const languages: Record<string, string> = {};
    for (const l of routing.locales) languages[HREFLANG[l]] = localeUrl(l);
    languages['x-default'] = localeUrl('es');
    entries.push({ url, lastModified: now, alternates: { languages } });
  }

  const legal = ['privacy-policy', 'terms-of-service', 'cookie-settings'];
  for (const page of legal) {
    for (const locale of routing.locales) {
      const url = localeUrl(locale, `/${page}`);
      const languages: Record<string, string> = {};
      for (const l of routing.locales) languages[HREFLANG[l]] = localeUrl(l, `/${page}`);
      languages['x-default'] = localeUrl('es', `/${page}`);
      entries.push({ url, lastModified: now, alternates: { languages } });
    }
  }

  for (const slug of TOPIC_SLUGS) {
    const locales = topicLocales(slug);
    if (locales.length === 0) continue;
    const languages: Record<string, string> = {};
    for (const l of locales) languages[HREFLANG[l]] = `${SITE_URL}/${l}/${slug}`;
    if (locales.includes('es')) languages['x-default'] = `${SITE_URL}/es/${slug}`;
    entries.push({
      url: `${SITE_URL}/${locales[0]}/${slug}`,
      lastModified: now,
      alternates: { languages },
    });
  }

  return entries;
}
