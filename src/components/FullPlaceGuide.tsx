import { GuideSection, PlaceFacts, PlacePhoto } from './PlaceGuideSections';
import { getPlaceGuide, guideLabels } from '@/data/nearby/guide';
import { nearbyLabels } from '@/data/nearby/labels';
import type { TopicContent, TopicPlace } from '@/data/topic-types';

type Props = {
  content: TopicContent & { place: TopicPlace };
  locale: string;
  guide: NonNullable<ReturnType<typeof getPlaceGuide>>;
};

export default function FullPlaceGuide({ content, locale, guide }: Props) {
  const { title, place } = content;
  const t = nearbyLabels[locale];
  const g = guideLabels(locale);
  const drivingLabel = content.slug === 'ruta-cascadas-tobera'
    ? ({ es: 'De Frías al inicio del paseo', en: 'Drive from Frías to the trailhead', zh: '从弗里亚斯驾车到步道起点', fr: 'De Frías au départ de la promenade' } as Record<string, string>)[locale]
    : g.byCar;
  return (
    <>
      <header>
        <h1 className="font-display text-3xl text-[var(--text-primary)] md:text-4xl">{title}</h1>
        <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{place.type ?? t.types[guide.type]} · {place.town}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{guide.hours}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="underline" href={place.map}>{place.town} · {t.map}</a>
          <a className="underline" href={place.map}>{g.rating}</a>
        </div>
        {place.photo && <PlacePhoto title={title} photo={place.photo} sourceLabel={t.photoSource} />}
      </header>

      <GuideSection id="explore" title={g.explore}>
        <p>{content.intro}</p>
      </GuideSection>

      <GuideSection id="visit-tips" title={g.advice}>
        <p>{guide.decision}</p>
      </GuideSection>

      <GuideSection id="highlights" title={t.highlights}><p>{guide.highlights}</p></GuideSection>

      {place.about && (
        <GuideSection id="about-place" title={place.about.heading}>
          <p><strong>{place.about.role}</strong> · <a className="underline" href={place.about.url}>{place.about.entity}</a></p>
          <p className="mt-3">{guide.background}</p>
        </GuideSection>
      )}

      <GuideSection id="visit-facts" title={t.facts}>
        <PlaceFacts rows={[
          [t.location, place.town],
          [t.kind, place.type ?? t.types[guide.type]],
          [g.hours, guide.hours],
          [g.admission, guide.admission],
        ]} />
      </GuideSection>

      <GuideSection id="opening-hours" title={g.hours}>
        <p>{guide.hours}</p>
        {guide.booking && <a className="mt-2 inline-block underline" href={guide.booking}>{g.book}</a>}
      </GuideSection>

      <GuideSection id="admission" title={g.admission}>
        <p>{guide.admission}</p>
        {guide.rest.filter((section) => section.id === 'access').map((section) => <p key={section.id} className="mt-3">{section.body} {section.link && <a className="underline" href={section.link.href}>{section.link.label}</a>}</p>)}
      </GuideSection>

      <GuideSection id="getting-there" title={t.drive}>
        <p>{guide.travel}</p>
        <a className="mt-2 inline-block underline" href={guide.directions}>{drivingLabel}</a>
      </GuideSection>

      <GuideSection id="discover" title={g.discovery}>
        <p>{guide.discovery}</p>
        {guide.rest.some((section) => section.id !== 'access') ? (
          <div className="mt-4 space-y-4">
            {guide.rest.filter((section) => section.id !== 'access').map((section) => (
              <div key={section.id} id={section.id}>
                <h3 className="font-medium text-[var(--text-primary)]">{section.heading}</h3>
                <p className="mt-1">{section.body} {section.link && <a className="underline" href={section.link.href}>{section.link.label}</a>}</p>
              </div>
            ))}
          </div>
        ) : null}
      </GuideSection>

      <GuideSection id="visit-route" title={t.plan}>
        <ol className="list-decimal space-y-2 pl-5">
          {guide.route.map((step, index) => <li key={index}>{step}</li>)}
        </ol>
      </GuideSection>

      <GuideSection id="visit-notes" title={g.care}><p>{guide.care}</p></GuideSection>

      {guide.photo && <GuideSection id="photo-spots" title={t.photo}><p>{guide.photo}</p></GuideSection>}

      <GuideSection id="where-to-stay" title={t.stay}><p>{guide.lodge}</p></GuideSection>

      <GuideSection id="visitor-reviews" title={t.reviews}>
        <a className="underline" href={place.map}>{t.readReviews}</a>
      </GuideSection>

      <GuideSection id="address-and-map" title={g.directions}>
        <address className="not-italic">{place.town}</address>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
          <a className="underline" href={place.map}>{t.map}</a>
          <a className="underline" href={guide.directions}>{drivingLabel}</a>
        </div>
      </GuideSection>
    </>
  );
}
