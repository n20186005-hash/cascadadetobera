import { ADDRESS, MAPS_SHARE_URL } from '@/lib/site';
import { mapSearch } from './index';
import type { TopicPlace } from '../topic-types';

const friasTourism = 'https://www.lasmerindades.com/es/que-hacer-oficina-de-turismo/oficina-de-turismo-de-frias';
function galleryPhoto(number: number) {
  return { src: `/gallery/cascada-de-tobera-${number}.jpg`, source: '/es#gallery' };
}

const tobera = {
  town: ADDRESS, map: MAPS_SHARE_URL,
  visit: 'https://lospueblosmasbonitosdeespana.org/recursos/cascadas-de-tobera-frias',
  photo: galleryPhoto(1),
};

export const legacyPlaces: Record<string, TopicPlace> = {
  'ruta-cascadas-tobera': {
    ...tobera,
    directions: 'https://www.google.com/maps/dir/?api=1&origin=Fr%C3%ADas%2C+Burgos&destination=42.748291%2C-3.307248&travelmode=driving',
    visit: 'https://www.chebro.es/en-GB/100-itinerarios-ruta-10',
  },
  'que-ver-en-tobera': { ...tobera, map: mapSearch('Tobera', 'Frías') },
  'rio-molinar-y-molinos': {
    town: 'Tobera, Burgos',
    map: mapSearch('Río Molinar Tobera', 'Tobera'), visit: friasTourism, photo: galleryPhoto(17),
  },
  'ermitas-y-puente-tobera': {
    town: 'Tobera, Burgos',
    map: mapSearch('Ermita de Santa María de la Hoz', 'Tobera'), visit: friasTourism, photo: galleryPhoto(2),
  },
  'que-ver-en-frias': {
    town: 'Frías, Burgos', map: mapSearch('Casco histórico de Frías', 'Frías'), visit: friasTourism, photo: galleryPhoto(7),
  },
  'castillo-de-frias': {
    town: 'Calle del Castillo, Frías, Burgos', map: mapSearch('Castillo de los Duques de Frías', 'Frías'),
    operator: 'Ayuntamiento de Frías · Oficina de Turismo', visit: friasTourism, photo: galleryPhoto(3),
  },
  'puente-medieval-frias': {
    town: 'Frías, Burgos', map: mapSearch('Puente Medieval de Frías', 'Frías'), visit: friasTourism,
  },
  'casas-colgadas-frias': {
    town: 'Frías, Burgos', map: mapSearch('Casas Colgadas de Frías', 'Frías'), visit: friasTourism,
  },
  'iglesia-san-vicente-frias': {
    town: 'Frías, Burgos', map: mapSearch('Iglesia de San Vicente Mártir', 'Frías'), visit: friasTourism,
  },
  'cascada-pedrosa-tobalina': {
    town: 'Pedrosa de Tobalina, Burgos',
    map: mapSearch('Cascada de Pedrosa de Tobalina', 'Valle de Tobalina'),
    visit: 'https://www.lasmerindades.com/sites/merindades/files/marco_topo_mapa_juego.pdf#page=3',
  },
  'ona-desde-tobera': {
    town: 'Oña, Burgos', map: mapSearch('Oña', 'Oña'), visit: 'https://www.turismocastillayleon.com/en/heritage-culture/ona',
  },
};
