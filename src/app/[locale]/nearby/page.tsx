import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { nearbyPlaces } from '@/data/nearby';
import { nearbyLabels } from '@/data/nearby/labels';
import { legacyPlaces } from '@/data/nearby/legacy';
import { getTopic } from '@/data/topics';
import { SITE_URL } from '@/lib/site';

const nearbyLanguages = {
  es: `${SITE_URL}/es/nearby`, en: `${SITE_URL}/en/nearby`, 'zh-Hans': `${SITE_URL}/zh/nearby`,
  fr: `${SITE_URL}/fr/nearby`, 'x-default': `${SITE_URL}/es/nearby`,
};

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = nearbyLabels[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `${SITE_URL}/${locale}/nearby`, languages: nearbyLanguages },
  };
}

export default async function Nearby({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = nearbyLabels[locale];
  const areas = Object.entries(t.zones);
  const groups = [
    { heading: 'Tobera · Frías', slugs: Object.keys(legacyPlaces) },
    ...areas.map(([zone, heading]) => ({
      heading,
      slugs: Object.entries(nearbyPlaces).filter(([, place]) => place.zone === zone).map(([slug]) => slug),
    })),
  ];
  return (
    <>
      <Header solid />
      <main className="mx-auto max-w-5xl px-4 pb-10 pt-24">
        <a href={`/${locale}`} className="text-sm underline">{t.home}</a>
        <h1 className="mt-4 font-display text-3xl md:text-4xl">{t.title}</h1>
        <p className="mt-3 text-[var(--text-secondary)]">{t.description}</p>
        {groups.map(({ heading, slugs }) => (
          <section key={heading} className="mt-8">
            <h2 className="font-display text-2xl">{heading}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {slugs.map((slug) => {
                const content = getTopic(slug, locale);
                if (!content) return null;
                return (
                  <li key={slug}>
                    <a href={`/${locale}/${slug}`} className="block h-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 hover:border-[var(--text-primary)]">
                      <span className="font-medium">{content.title}</span>
                      <span className="mt-1 block text-sm text-[var(--text-secondary)]">{content.place?.town}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
