import type { ReactNode } from 'react';
import type { TopicPlace } from '@/data/topic-types';

export function GuideSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-8 scroll-mt-24">
      <h2 className="font-display text-2xl text-[var(--text-primary)]">{title}</h2>
      <div className="mt-2 leading-relaxed text-[var(--text-secondary)]">{children}</div>
    </section>
  );
}

export function PlaceFacts({ rows }: { rows: [string, string][] }) {
  return (
    <table className="w-full border-collapse rounded-lg bg-[var(--bg-secondary)] text-left text-sm">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label} className="border-b border-[var(--border-color)]">
            <th scope="row" className="w-1/3 px-3 py-2 align-top font-medium text-[var(--text-primary)]">{label}</th>
            <td className="px-3 py-2 align-top">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function PlacePhoto({ title, photo, sourceLabel }: { title: string; photo: NonNullable<TopicPlace['photo']>; sourceLabel: string }) {
  return (
    <figure className="mt-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt={title} className="max-h-[30rem] w-full rounded-lg object-contain bg-[var(--bg-secondary)]" />
      <figcaption className="mt-2 text-sm text-[var(--text-muted)]">
        <a className="underline" href={photo.source}>{sourceLabel}</a>
      </figcaption>
    </figure>
  );
}
