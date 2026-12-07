import type { TopicPlace } from '@/data/topic-types';
import { nearbyLabels } from '@/data/nearby/labels';

export function TopicPlaceOverview({ place, title, locale }: { place: TopicPlace; title: string; locale: string }) {
  const t = nearbyLabels[locale];
  return (
    <>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">
        {place.town} · <a className="underline" href={place.map}>{t.map}</a>
      </p>
      {place.photo && (
        <figure className="mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={place.photo.src} alt={title} className="max-h-[32rem] w-full rounded-lg object-contain bg-[var(--bg-secondary)]" />
          <figcaption className="mt-2 text-sm text-[var(--text-muted)]">
            <a className="underline" href={place.photo.source}>{t.photoSource}</a>{place.photo.credit && ` · ${place.photo.credit}`}
          </figcaption>
        </figure>
      )}
      {place.about && (
        <section className="mt-6 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
          <h2 className="font-display text-xl text-[var(--text-primary)]">{place.about.heading}</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            <strong>{place.about.role}</strong> · <a className="underline" href={place.about.url}>{place.about.entity}</a>
          </p>
          <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{place.about.background}</p>
        </section>
      )}
      <section className="mt-6 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4">
        <h2 className="font-display text-xl text-[var(--text-primary)]">{t.facts}</h2>
        <dl className="mt-2 space-y-2 text-sm text-[var(--text-secondary)]">
          <div><dt className="inline font-medium">{t.location}</dt> · <dd className="inline">{place.town}</dd></div>
          {place.type && <div><dt className="inline font-medium">{t.kind}</dt> · <dd className="inline">{place.type}</dd></div>}
          {place.operator && <div><dt className="inline font-medium">{t.management}</dt> · <dd className="inline">{place.operator}</dd></div>}
        </dl>
        {place.directions && <a className="mt-2 mr-4 inline-block text-sm underline" href={place.directions}>{t.drive}</a>}
        {place.visit && <a className="mt-2 inline-block text-sm underline" href={place.visit}>{t.source}</a>}
      </section>
    </>
  );
}

export function TopicPlaceRoute({ place, locale }: { place: TopicPlace; locale: string }) {
  const t = nearbyLabels[locale];
  return (
    <>
      {place.route && (
        <section className="mt-8">
          <h2 className="font-display text-2xl text-[var(--text-primary)]">{t.plan}</h2>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-[var(--text-secondary)]">
            {place.route.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>
      )}
      <section className="mt-8">
        <h2 className="font-display text-2xl text-[var(--text-primary)]">{t.reviews}</h2>
        <a className="mt-2 inline-block text-[var(--text-secondary)] underline" href={place.map}>{t.readReviews}</a>
      </section>
    </>
  );
}
