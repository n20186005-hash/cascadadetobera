import es from './es.json';
import en from './en.json';
import zh from './zh.json';
import fr from './fr.json';
import records from './places.json';
import photos from './photos.json';
import santaCruzCopy from './santa-cruz-copy.json';
import { describePlace } from './management';
import { placeAccess } from './access';
import { nearbyLabels } from './labels';
import type { TopicContent, TopicFaq, TopicLocaleContent } from '../topic-types';

type LocalCopy = { name: string; walk: string; photo: string; detail: string; background: string; extraFaq: TopicFaq };
type Labels = (typeof nearbyLabels)[string];
type Place = { town: string; kind: keyof Labels['types']; zone: keyof Labels['zones'] };
export type PlacePhoto = { src: string; source: string };
const copy: Record<string, Record<string, LocalCopy>> = { es, en, zh, fr };
export const nearbyPlaces = records as Record<string, Place>;
export const placePhotos: Record<string, PlacePhoto> = photos;

const visitSources: Record<string, string> = {
  'fortaleza-de-tedeja': 'https://www.lasmerindades.com/es/touristic-resources?field_type_tid=1592',
  'cuevas-de-los-portugueses': 'https://www.lasmerindades.com/es/node/19447',
  cillaperlata: 'https://www.lasmerindades.com/es/patrimonio-nuestros-pueblos/cillaperlata',
  'desfiladero-de-herran': 'https://www.lasmerindades.com/es/ruta/slc-bu-103-sendero-de-herran',
  'monasterio-san-salvador-ona': 'https://www.xn--monasteriodeoa-2nb.com/visita-turistica/',
  'jardines-benedictinos-ona': 'https://destinoburgos.com/pois/178/visita-el-jardin-secreto-de-ona-en-burgos',
  'salinas-poza-de-la-sal': 'https://pozadelasal.es/',
  'castillo-poza-de-la-sal': 'https://pozadelasal.es/',
  'alcazar-condestables': 'https://www.lasmerindades.com/es/que-hacer-museos/museo-historico-de-las-merindades-medina-de-pomar',
  'monasterio-santa-clara': 'https://www.spain.info/es/destino/medina-pomar/',
  'ermita-san-millan-medina': 'https://www.lasmerindades.com/es/node/19610',
  'puente-natural-puentedey': 'https://www.lasmerindades.com/es/naturaleza-paisajes/puente-natural-de-puentedey',
  'cascada-de-la-mea': 'https://www.lasmerindades.com/es/node/19569',
  'cueva-ermita-san-bernabe': 'https://www.cuevaojoguarena.com/entradas',
  'cueva-palomera': 'https://www.cuevaojoguarena.com/horarios',
  'palacio-chiloeches': 'https://www.lasmerindades.com/es/node/20035',
  'torre-velasco-espinosa': 'https://www.lasmerindades.com/es/node/20035',
  'iglesia-santa-cecilia-espinosa': 'https://www.lasmerindades.com/es/node/20035',
  'ermita-san-pantaleon-losa': 'https://www.burgos.es/provincia/cultura/monumentos/ermita-de-san-pantaleon-de-losa',
  'colegiata-valpuesta': 'https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/15158',
  'puerto-de-la-mazorra': 'https://www.lasmerindades.com/es/naturaleza-paisajes/alto-de-la-mazorra',
  'desfiladero-de-las-palancas': 'https://idj.burgos.es/deportes/promocion-deportiva/andando-por-la-provincia/rutas-de-senderismo/desfiladero-de-las',
  'iglesia-san-lorenzo-vallejo': 'https://www.lasmerindades.com/es/patrimonio-romanico/vallejo-de-mena-iglesia-de-san-lorenzo',
};

const santaCruzSlug = 'iglesia-santa-cruz-medina';

const regionalRoutes = 'https://www.burgos.es/rutas-de-la-zona-de-las-merindades';

export function mapSearch(place: string, town: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place}, ${town}, Burgos, España`)}`;
}

export function makeNearbyTopics(locale: string): TopicLocaleContent {
  const labels = nearbyLabels[locale];
  const topics = Object.fromEntries(Object.entries(nearbyPlaces).filter(([slug]) => slug !== santaCruzSlug).map(([slug, place]) => {
    const { name, walk, photo, detail, background, extraFaq } = copy[locale][slug];
    const { town, zone, kind } = place;
    const drive = labels.approach(town);
    const stay = labels.lodging(town);
    const access = placeAccess[slug]?.[locale] ?? labels.accessText[kind];
    const map = mapSearch(copy.es[slug].name, town);
    const visit = visitSources[slug] ?? regionalRoutes;
    const destination = new URL(map).searchParams.get('query')!;
    const directions = `https://www.google.com/maps/dir/?api=1&origin=Tobera%2C+Burgos%2C+Espa%C3%B1a&destination=${encodeURIComponent(destination)}&travelmode=driving`;
    const returnStep = background.match(/[^.!?。]+[.!?。]$/u)?.[0].trim() ?? background;
    const content: TopicContent = {
      slug,
      category: 'rutas',
      title: name,
      metaTitle: `${name} · ${town} | Cascada de Tobera`,
      metaDescription: walk,
      intro: walk,
      sections: [
        { id: 'highlights', heading: labels.highlights, body: detail },
        { id: 'access', heading: labels.access, body: access },
        { id: 'transport', heading: labels.drive, body: drive },
        { id: 'photos', heading: labels.photo, body: photo },
        { id: 'lodging', heading: labels.stay, body: stay },
      ],
      faq: [
        extraFaq,
        ...[drive, access, photo, stay].map((answer, index) => ({ q: labels.questions[index + 1], a: answer })),
      ],
      related: Object.entries(nearbyPlaces)
        .filter(([other, candidate]) => other !== slug && candidate.zone === zone)
        .slice(0, 4).map(([other]) => other),
      place: {
        town: `${town}, Burgos`, type: labels.types[kind], map,
        route: [walk, detail, returnStep],
        directions, about: describePlace(slug, locale, name, background, visit), visit,
        photo: placePhotos[slug],
      },
    };
    return [slug, content];
  }));
  const church = santaCruzCopy[locale as keyof typeof santaCruzCopy];
  const official = 'https://turismo.medinadepomar.es/patrimonio-de-medina-de-pomar-patrimonio-medieval/iglesia-de-santa-cruz';
  const destination = 'Iglesia de Santa Cruz, Calle Santa Cruz, Medina de Pomar, Burgos, España';
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;
  topics[santaCruzSlug] = {
    slug: santaCruzSlug, category: 'rutas', title: church.title,
    metaTitle: `${church.title} | Cascada de Tobera`, metaDescription: church.intro,
    intro: church.intro, sections: church.sections, faq: church.faq,
    related: ['alcazar-condestables', 'monasterio-santa-clara', 'ermita-san-millan-medina'],
    place: {
      town: 'Calle Santa Cruz, Medina de Pomar, Burgos', type: labels.types.church, map,
      directions: `https://www.google.com/maps/dir/?api=1&origin=Tobera%2C%20Burgos&destination=${encodeURIComponent(destination)}&travelmode=driving`,
      about: { heading: labels.highlights, role: labels.source, entity: 'Ayuntamiento de Medina de Pomar · Museo Histórico de Las Merindades', url: official, background: church.card },
      visit: official, photo: { src: '/nearby/santa-cruz-medina.jpg', source: 'https://commons.wikimedia.org/wiki/File:Medina_de_Pomar_-_Iglesia_de_Santa_Cruz_1.jpg', credit: 'Zarateman / Wikimedia Commons · CC0 1.0' },
    },
  };
  return topics;
}
