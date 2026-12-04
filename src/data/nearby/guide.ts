import practical from './practical.json';
import legacyCopy from './legacy-copy.json';
import { getConditions, localeIndex } from './conditions';
import { nearbyLabels } from './labels';
import type { TopicContent, TopicPlace } from '../topic-types';

const localLegacy: Record<string, Record<string, { name: string; walk: string; photo: string; detail: string; context: string }>> = legacyCopy;

const labels = {
  es: {
    explore: 'Explora el lugar', advice: 'Consejos para la visita', hours: 'Horario de visita', admission: 'Entradas y tarifas',
    discovery: 'Historia, paisaje y arquitectura', care: 'Antes de salir', directions: 'Dirección y mapa', book: 'Horarios y reservas',
    rating: 'Ver puntuación', priceFaq: '¿Cómo funciona la entrada?', arrivalFaq: '¿Qué preparo antes de salir?', routeFaq: '¿Cómo organizo la primera parada?',
    byCar: 'Ruta en coche desde Tobera', about: (name: string) => `Sobre ${name}`,
  },
  en: {
    explore: 'Explore the site', advice: 'Visiting tips', hours: 'Visiting hours', admission: 'Tickets and prices',
    discovery: 'History, landscape and architecture', care: 'Visitor information', directions: 'Address and map', book: 'Hours and bookings',
    rating: 'View visitor rating', priceFaq: 'How does admission work?', arrivalFaq: 'What should I arrange before setting out?', routeFaq: 'How should I plan the first stop?',
    byCar: 'Driving directions from Tobera', about: (name: string) => `About ${name}`,
  },
  zh: {
    explore: '探索景点', advice: '游览建议', hours: '开放时间', admission: '门票价格',
    discovery: '发现魅力', care: '游览须知', directions: '交通指南', book: '开放安排与预约',
    rating: '查看游客评分', priceFaq: '参观需要门票吗？', arrivalFaq: '出发前应该安排什么？', routeFaq: '第一站怎么走比较合适？',
    byCar: '从托贝拉驾车导航', about: (name: string) => `关于${name}`,
  },
  fr: {
    explore: 'Découvrir le site', advice: 'Conseils de visite', hours: 'Horaires de visite', admission: 'Billets et tarifs',
    discovery: 'Histoire, paysage et architecture', care: 'Informations avant le départ', directions: 'Adresse et carte', book: 'Horaires et réservation',
    rating: 'Voir la note des visiteurs', priceFaq: 'Quelles sont les modalités d’entrée ?', arrivalFaq: 'Que prévoir avant le départ ?', routeFaq: 'Comment organiser le premier arrêt ?',
    byCar: 'Itinéraire en voiture depuis Tobera', about: (name: string) => `À propos de ${name}`,
  },
};

export function guideLabels(locale: string) {
  return labels[locale as keyof typeof labels];
}

export function legacyGuideCopy(slug: string, locale: string) {
  return localLegacy[slug]?.[locale];
}

type SiteType = 'trail' | 'town' | 'church' | 'indoor' | 'exterior';
function typeFor(mode: string): SiteType {
  if (mode === 'walk' || mode === 'protected' || mode === 'garden') return 'trail';
  if (mode === 'ticket' || mode === 'reserve') return 'indoor';
  if (mode === 'private') return 'church';
  return mode as SiteType;
}

const visitorNotes: Record<SiteType, readonly string[]> = {
  trail: [
    'Sigue el trazado público. Junto al agua y sobre piedra mojada, usa calzado con agarre y mantente en la senda.',
    'Follow public paths. Wear grippy shoes by the water or on wet rock and stay on the marked route.',
    '沿公共步道前行。临水或石面潮湿时穿防滑鞋，按标记通过。',
    'Suivez le chemin public. Près de l’eau ou sur la roche humide, portez des chaussures adhérentes et restez sur le sentier.',
  ],
  town: [
    'Deja libres los portales y el paso de los vecinos al hacer fotos. Separa el paseo de la visita a los recintos con entrada propia.',
    'Keep doorways and residents’ paths clear when taking photos. Plan ticketed sites separately from the village walk.',
    '拍照时让出住户门口和通道。沿街散步与需要单独入场的古迹分开安排。',
    'Laissez libres les portes et le passage des riverains lorsque vous photographiez. Prévoyez à part les monuments avec billet.',
  ],
  church: [
    'Deja libre el acceso durante el culto. Dentro, sigue los avisos sobre fotografía y limita el ruido.',
    'Keep the entrance clear during services. Indoors, follow photography signs and keep voices low.',
    '礼拜期间让出出入口。进入堂内后放低声音，按场馆标识拍摄。',
    'Laissez l’entrée libre pendant les offices. À l’intérieur, respectez les consignes de photographie et parlez à voix basse.',
  ],
  indoor: [
    'Conserva la entrada a mano y consulta en la recepción el último acceso y las normas para fotografías.',
    'Keep your ticket handy and check last admission and photography rules at reception.',
    '把门票放在易取处。到接待处先留意最后入场时间和拍照规定。',
    'Gardez le billet à portée de main et vérifiez le dernier accès et les règles de photographie à l’accueil.',
  ],
  exterior: [
    'Haz las paradas desde el paso público y deja libres los accesos particulares y los tramos cerrados.',
    'Make viewing stops from public ground and keep private entrances and closed sections clear.',
    '从公共区域停留观赏，留出私人入口，也避开封闭路段。',
    'Observez depuis l’espace public et laissez libres les accès privés et les secteurs fermés.',
  ],
};

const stayBases: Record<string, string> = {
  // Use service towns for rural stops, and the appointment town for early cave or museum visits.
  'fortaleza-de-tedeja': 'Trespaderne', 'cuevas-de-los-portugueses': 'Trespaderne', cillaperlata: 'Trespaderne',
  'desfiladero-de-herran': 'Frías', 'cascada-pedrosa-tobalina': 'Frías',
  'monasterio-san-salvador-ona': 'Oña', 'jardines-benedictinos-ona': 'Oña', 'ona-desde-tobera': 'Oña',
  'salinas-poza-de-la-sal': 'Poza de la Sal', 'castillo-poza-de-la-sal': 'Poza de la Sal',
  'alcazar-condestables': 'Medina de Pomar', 'monasterio-santa-clara': 'Medina de Pomar', 'ermita-san-millan-medina': 'Medina de Pomar',
  'puente-natural-puentedey': 'Villarcayo', 'cascada-de-la-mea': 'Villarcayo',
  'cueva-ermita-san-bernabe': 'Espinosa de los Monteros', 'cueva-palomera': 'Espinosa de los Monteros',
  'palacio-chiloeches': 'Espinosa de los Monteros', 'torre-velasco-espinosa': 'Espinosa de los Monteros',
  'iglesia-santa-cecilia-espinosa': 'Espinosa de los Monteros',
  'ermita-san-pantaleon-losa': 'Medina de Pomar', 'colegiata-valpuesta': 'Berberana', 'salto-del-nervion': 'Berberana',
  'san-pedro-de-tejada': 'Villarcayo', 'puerto-de-la-mazorra': 'Villarcayo', 'desfiladero-de-los-hocinos': 'Villarcayo',
  'monasterio-santa-maria-rioseco': 'Villarcayo', 'eremitorio-de-arges': 'Villarcayo', 'desfiladero-de-las-palancas': 'Soncillo',
  'orbaneja-del-castillo': 'Orbaneja del Castillo', 'pesquera-de-ebro': 'Pesquera de Ebro',
  'iglesia-santa-maria-siones': 'Villasana de Mena', 'iglesia-san-lorenzo-vallejo': 'Villasana de Mena',
};

export function getPlaceGuide(content: TopicContent, locale: string) {
  const { place, slug } = content;
  const conditions = getConditions(slug, locale);
  if (!place || !conditions) return;
  const legacy = legacyGuideCopy(slug, locale);
  const type = typeFor(conditions.mode);
  const decision = (practical as Record<string, string[]>)[slug]?.[localeIndex[locale]] ?? legacy?.walk ?? content.intro;
  const byId = (id: string) => content.sections.find((section) => section.id === id)?.body;
  const lodging = nearbyLabels[locale].lodging(stayBases[slug] ?? 'Frías');
  const highlights = byId('highlights');
  const target = new URL(place.map).searchParams.get('query') ?? place.town;
  const directions = place.directions ?? `https://www.google.com/maps/dir/?api=1&origin=Tobera%2C+Burgos&destination=${encodeURIComponent(target)}&travelmode=driving`;
  const background = sentences(place.about?.background ?? legacy?.detail ?? content.intro, locale);
  const discovery = legacy?.detail ?? (background.slice(1).join(locale === 'zh' ? '' : ' ') || highlights || content.intro);
  return {
    ...conditions, background: background[0], discovery, lodge: lodging, type, decision, directions,
    booking: conditions.booking ?? place.visit,
    highlights: highlights ?? sentences(legacy?.detail ?? content.intro, locale)[0],
    route: place.route ?? sentences(legacy?.walk ?? content.intro, locale),
    photo: byId('photos') ?? legacy?.photo,
    travel: byId('transport') ?? decision,
    care: visitorNotes[type][localeIndex[locale]],
    rest: content.sections.filter((section) => !['highlights', 'transport', 'photos', 'lodging'].includes(section.id)),
  };
}

function sentences(value: string, locale: string) {
  return (value.match(locale === 'zh' ? /[^。！？]+[。！？]?/gu : /[^.!?]+[.!?]?/gu) ?? [value]).map((part) => part.trim());
}

export function extendGuideFaq(content: TopicContent, locale: string) {
  const guide = getPlaceGuide(content, locale);
  if (!guide) return content.faq;
  const t = guideLabels(locale);
  return [
    ...content.faq,
    { q: t.arrivalFaq, a: guide.hours },
    { q: t.routeFaq, a: guide.decision },
  ];
}

export function addLegacyGuide(
  content: TopicContent | undefined,
  slug: string,
  locale: string,
  place: TopicPlace,
): TopicContent {
  const copy = legacyGuideCopy(slug, locale)!;
  const t = nearbyLabels[locale];
  const conditions = getConditions(slug, locale)!;
  const type = t.types[typeFor(conditions.mode)];
  const about = place.about ?? {
    heading: guideLabels(locale).about(copy.name),
    role: place.operator ? t.management : t.source,
    entity: place.operator ?? t.source,
    url: place.visit!,
    background: copy.detail,
  };
  const photo = place.photo?.source === '/es#gallery'
    ? { ...place.photo, source: `/${locale}#gallery` }
    : place.photo;
  if (content) return { ...content, place: { ...place, type, about, photo } };
  return {
    slug, category: 'rutas', title: copy.name, intro: copy.walk,
    metaTitle: `${copy.name} | Cascada de Tobera`, metaDescription: copy.walk,
    sections: [{ id: 'visit-context', heading: t.highlights, body: copy.context }],
    faq: [
      { q: t.questions[2], a: conditions.admission },
      { q: t.questions[3], a: copy.photo },
      { q: t.questions[4], a: t.lodging(stayBases[slug] ?? 'Frías') },
      { q: t.questions[1], a: copy.walk },
      { q: t.questions[0], a: sentences(copy.walk, locale)[0] },
    ],
    related: ['ruta-cascadas-tobera', 'que-ver-en-frias', 'monasterio-san-salvador-ona'].filter((related) => related !== slug),
    place: { ...place, type, about, photo },
  };
}
