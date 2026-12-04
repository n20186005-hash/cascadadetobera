import { getTopic } from '@/data/topics';
import { nearbyLabels } from '@/data/nearby/labels';

const featured = [
  'fortaleza-de-tedeja',
  'monasterio-san-salvador-ona',
  'puente-natural-puentedey',
  'cueva-ermita-san-bernabe',
  'orbaneja-del-castillo',
  'iglesia-san-lorenzo-vallejo',
];

export default function NearbyHighlights({ locale }: { locale: string }) {
  const t = nearbyLabels[locale];
  const topics = featured.map((slug) => getTopic(slug, locale));
  return (
    <section id="nearby" className="mx-auto max-w-5xl px-4 py-12">
      <h2 className="font-display text-3xl text-[var(--text-primary)]">{t.title}</h2>
      <p className="mt-3 text-[var(--text-secondary)]">{t.description}</p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => topic && (
          <li key={topic.slug}>
            <a href={`/${locale}/${topic.slug}`} className="block h-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 underline">
              {topic.title}
            </a>
          </li>
        ))}
      </ul>
      <a href={`/${locale}/nearby`} className="mt-5 inline-block font-medium underline">{t.title}</a>
    </section>
  );
}
