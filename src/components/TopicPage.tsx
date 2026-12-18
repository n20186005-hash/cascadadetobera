import { nearbyLabels } from '@/data/nearby/labels';
import { nearbyPlaces } from '@/data/nearby';
import FullPlaceGuide from './FullPlaceGuide';
import { TopicPlaceOverview, TopicPlaceRoute } from './TopicPlaceDetails';
import { getPlaceGuide, guideLabels, legacyGuideCopy } from '@/data/nearby/guide';
import Header from './Header';
import Footer from './Footer';
import type { TopicContent } from '@/data/topic-types';
import { getTopic, topicLocales } from '@/data/topics';
import { SITE_URL, ATTRACTION_FULL_NAME } from '@/lib/site';

export default function TopicPage({
  content,
  locale,
}: {
  content: TopicContent;
  locale: string;
}) {
  const t = nearbyLabels[locale];
  const guide = getPlaceGuide(content, locale);
  const g = guideLabels(locale);
  const faqs = guide ? [
    ...content.faq,
    { q: g.arrivalFaq, a: guide.hours },
    { q: g.routeFaq, a: guide.decision },
    ...(legacyGuideCopy(content.slug, locale) && content.faq.length < 5 ? [
      { q: g.priceFaq, a: guide.admission },
      { q: t.questions[3], a: guide.photo ?? guide.highlights },
      { q: t.questions[4], a: guide.lodge },
    ] : []),
  ] : content.faq;
  const homePath = locale === 'es' ? '/es' : `/${locale}`;
  const selfUrl = `${SITE_URL}/${locale}/${content.slug}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t.home,
        item: `${SITE_URL}${homePath}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: content.title,
        item: selfUrl,
      },
    ],
  };

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: content.title,
    description: content.metaDescription,
    url: selfUrl,
    inLanguage: locale === 'zh' ? 'zh-Hans' : locale,
    about: content.place
      ? { '@type': 'TouristAttraction', name: content.title, address: content.place.town, hasMap: content.place.map }
      : { '@type': 'TouristAttraction', name: ATTRACTION_FULL_NAME },
    isPartOf: { '@type': 'WebSite', name: 'Cascada de Tobera', url: SITE_URL },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Header solid locales={topicLocales(content.slug)} />
      <main className="mx-auto max-w-4xl px-4 pb-10 pt-24">
        <nav aria-label={t.breadcrumbs} className="mb-4 text-sm text-[var(--text-muted)]">
          <a href={homePath} className="underline hover:text-[var(--text-primary)]">
            {t.home}
          </a>
          <span className="mx-2">/</span>
          {(guide || nearbyPlaces[content.slug]) && <>
            <a href={`/${locale}/nearby`} className="underline">{t.title}</a>
            <span className="mx-2">/</span>
          </>}
          <span>{content.title}</span>
        </nav>

        <article>
          {guide && content.place ? (
            <FullPlaceGuide content={{ ...content, place: content.place }} locale={locale} guide={guide} />
          ) : <>
          <header>
            <h1 className="font-display text-3xl text-[var(--text-primary)] md:text-4xl">
              {content.title}
            </h1>
            <p className="mt-3 text-[var(--text-secondary)]">{content.intro}</p>
          </header>

          {content.place && <TopicPlaceOverview place={content.place} title={content.title} locale={locale} />}

          {content.sections.map((s) => (
            <section key={s.id} id={s.id} className="mt-8">
              <h2 className="font-display text-2xl text-[var(--text-primary)]">{s.heading}</h2>
              <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">{s.body} {s.link && <a className="underline" href={s.link.href}>{s.link.label}</a>}</p>
            </section>
          ))}

          {content.place && <TopicPlaceRoute place={content.place} locale={locale} />}
          </>}

          {faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-2xl text-[var(--text-primary)]">
                {t.faq}
              </h2>
              <div className="mt-4 space-y-3">
                {faqs.map((f, i) => (
                  <details
                    key={i}
                    className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4"
                  >
                    <summary className="cursor-pointer font-medium text-[var(--text-primary)]">
                      {f.q}
                    </summary>
                    <p className="mt-2 text-[var(--text-secondary)]">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {content.related.length > 0 && (() => {
            const relatedItems = content.related
              .map((r) => ({ slug: r, title: getTopic(r, locale)?.title }))
              .filter((x): x is { slug: string; title: string } => Boolean(x.title));
            if (relatedItems.length === 0) return null;
            return (
              <nav aria-label={t.related} className="mt-10">
                <h2 className="font-display text-xl text-[var(--text-primary)]">{t.related}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {relatedItems.map(({ slug, title }) => (
                    <li key={slug}>
                      <a
                        href={`/${locale}/${slug}`}
                        className="inline-block rounded-full border border-[var(--border-color)] bg-[var(--bg-tertiary)] px-3 py-1 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })()}
          <p className="mt-8 text-sm"><a href={`/${locale}/nearby`} className="underline">{t.title}</a></p>
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbLd, webPageLd, faqLd]),
        }}
      />
    </>
  );
}
