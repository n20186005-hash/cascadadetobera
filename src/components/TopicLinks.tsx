import { topicSlugsForLocale, getTopic } from '@/data/topics';

const SECTION: Record<string, { title: string; subtitle: string }> = {
  es: {
    title: 'Guías y temas útiles',
    subtitle:
      'Rutas, acceso, aparcamiento, dónde comer y qué ver cerca de la Cascada de Tobera y Frías.',
  },
  en: {
    title: 'Useful guides & topics',
    subtitle:
      'Routes, access, parking, where to eat and what to see near the Cascada de Tobera and Frías.',
  },
  zh: {
    title: '实用指南与主题',
    subtitle: '托贝拉瀑布与弗里亚斯周边的路线、交通、停车、美食与看点。',
  },
  fr: {
    title: 'Guides et sujets utiles',
    subtitle:
      'Itinéraires, accès, parking, où manger et que voir près de la cascade de Tobera et Frías.',
  },
};

export default function TopicLinks({ locale }: { locale: string }) {
  const slugs = topicSlugsForLocale(locale);
  if (slugs.length === 0) return null;
  const t = SECTION[locale] ?? SECTION.es;
  const home = locale === 'es' ? '/es' : `/${locale}`;

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h2 className="font-display text-2xl text-[var(--text-primary)] md:text-3xl">
        {t.title}
      </h2>
      <p className="mt-2 text-[var(--text-secondary)]">{t.subtitle}</p>
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {slugs.map((s) => {
          const c = getTopic(s, locale);
          if (!c) return null;
          return (
            <li key={s}>
              <a
                href={`/${locale}/${s}`}
                className="block h-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--text-primary)]"
              >
                <span className="font-medium text-[var(--text-primary)]">{c.title}</span>
                <span className="mt-1 line-clamp-2 block text-sm text-[var(--text-muted)]">
                  {c.intro}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-sm text-[var(--text-muted)]">
        <a href={home} className="underline hover:text-[var(--text-primary)]">
          {locale === 'es' ? 'Inicio' : locale === 'zh' ? '首页' : locale === 'fr' ? 'Accueil' : 'Home'}
        </a>{' '}
        · Guía independiente sin ánimo de lucro.
      </p>
    </section>
  );
}
