import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { getTopic, topicAlternates, topicSlugsForLocale } from '@/data/topics';
import TopicPage from '@/components/TopicPage';
import { SITE_URL } from '@/lib/site';

export function generateStaticParams() {
  const params: { locale: string; topic: string }[] = [];
  for (const locale of routing.locales) {
    for (const slug of topicSlugsForLocale(locale)) {
      params.push({ locale, topic: slug });
    }
  }
  return params;
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}): Promise<Metadata> {
  const { locale, topic } = await params;
  const content = getTopic(topic, locale);
  if (!content) return {};
  const self = `${SITE_URL}/${locale}/${topic}`;
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: self,
      languages: topicAlternates(topic, SITE_URL),
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: self,
      siteName: 'Cascada de Tobera',
      type: 'website',
      images: content.place?.photo
        ? [{ url: content.place.photo.src, alt: content.title }]
        : undefined,
    },
    robots: { index: true, follow: true },
  };
}

export default async function TopicRoute({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}) {
  const { locale, topic } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) notFound();
  const content = getTopic(topic, locale);
  if (!content) notFound();
  setRequestLocale(locale);
  await getTranslations({ locale, namespace: 'meta' }).catch(() => {});
  return <TopicPage content={content} locale={locale} />;
}
