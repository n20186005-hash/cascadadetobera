import Header from './Header';
import Footer from './Footer';
import type { TopicContent } from '@/data/topic-types';
import { getTopic } from '@/data/topics';
import { SITE_URL, ATTRACTION_FULL_NAME } from '@/lib/site';

export default function TopicPage({
  content,
  locale,
}: {
  content: TopicContent;
  locale: string;
}) {
  const homePath = locale === 'es' ? '/es' : `/${locale}`;
  const selfUrl = `${SITE_URL}/${locale}/${content.slug}`;

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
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
    about: { '@type': 'TouristAttraction', name: ATTRACTION_FULL_NAME },
    isPartOf: { '@type': 'WebSite', name: 'Cascada de Tobera', url: SITE_URL },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-[var(--text-muted)]">
          <a href={homePath} className="underline hover:text-[var(--text-primary)]">
            Inicio
          </a>
          <span className="mx-2">/</span>
          <span>{content.title}</span>
        </nav>

        <article>
          <header>
            <h1 className="font-display text-3xl text-[var(--text-primary)] md:text-4xl">
              {content.title}
            </h1>
            <p className="mt-3 text-[var(--text-secondary)]">{content.intro}</p>
          </header>

          {content.sections.map((s) => (
            <section key={s.id} id={s.id} className="mt-8">
              <h2 className="font-display text-2xl text-[var(--text-primary)]">{s.heading}</h2>
              <p className="mt-2 text-[var(--text-secondary)] leading-relaxed">{s.body}</p>
            </section>
          ))}

          {content.faq.length > 0 && (
            <section className="mt-10">
              <h2 className="font-display text-2xl text-[var(--text-primary)]">
                Preguntas frecuentes
              </h2>
              <div className="mt-4 space-y-3">
                {content.faq.map((f, i) => (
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
              <nav aria-label="Temas relacionados" className="mt-10">
                <h2 className="font-display text-xl text-[var(--text-primary)]">Temas relacionados</h2>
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
