export type TopicCategory =
  | 'tobera'
  | 'frias'
  | 'comer'
  | 'rutas'
  | 'alojamiento'
  | 'practico';

export type TopicSection = {
  id: string;
  heading: string;
  body: string;
  link?: { label: string; href: string };
};

export type TopicFaq = {
  q: string;
  a: string;
};

export type TopicContent = {
  slug: string;
  category: TopicCategory;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: TopicSection[];
  faq: TopicFaq[];
  related: string[];
  place?: TopicPlace;
};

export type TopicLocaleContent = Record<string, TopicContent>;

export type TopicPlace = {
  town: string;
  type?: string;
  map: string;
  route?: string[];
  directions?: string;
  about?: { heading: string; role: string; entity: string; url: string; background: string };
  operator?: string;
  visit?: string;
  photo?: { src: string; source: string; credit?: string };
};
