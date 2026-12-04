import type { TopicLocaleContent } from '../topic-types';

export const fr: TopicLocaleContent = {
  'cascade-de-tobera': {
    slug: 'cascade-de-tobera',
    category: 'tobera',
    title: 'Guide de la cascade de Tobera (Burgos, Espagne)',
    metaTitle: 'Cascade de Tobera : comment y aller, randonnée et que voir près de Frías',
    metaDescription: `Guide complet de la cascade de Tobera : accès en voiture, sentier du Molinar, points de vue, baignade interdite et visite de Frías.`,
    intro: `La cascade de Tobera (Cascada de Tobera) est une chute d'eau sur travertin dans la commune de Frías, en Castille-et-Léon. Ce guide pratique, indépendant et sans but lucratif, rassemble ce qu'il faut savoir pour préparer la visite.`,
    sections: [
      { id: 'acces', heading: 'Comment y aller', body: `Tobera est un hameau de la commune de Frías (Burgos). En voiture, depuis Burgos (environ 78 km, ~1 h 10), prenez la N-234 vers Briviesca puis les routes BU-V-1001 et BU-V-1002. Les 3 derniers kilomètres sont sinueux. En transport en commun, bus jusqu'à Frías puis taxi ou marche pour le dernier tronçon.` },
      { id: 'sentier', heading: 'Le sentier du Molinar', body: `Le Paseo del Molinar est une boucle balisée (sentier local SL-BU 17) qui part de l'Aire de Loisirs de Tobera, à environ 400 m de la cascade. Compter 1,5 à 2,5 h. Deux points de vue : le supérieur (accessible, vue plongeante) et l'inférieur (à la base de la chute).` },
      { id: 'regles', heading: 'Règles et baignade', body: `La baignade dans les vasques est interdite (protection d'une espèce aquatique et risque de crues). Feu et barbecues sont strictement interdits dans tout le périmètre protégé (Natura 2000). Le pique-nique n'est autorisé que sur les tables de l'Aire de Loisirs.` },
      { id: 'frias', heading: 'Frias à proximité', body: `À 2 km, Frías est l'un des plus beaux bourgs médiévaux de Burgos (château, pont fortifié, maisons suspendues, église San Vicente). Combinez les deux pour une journée complète.` },
    ],
    faq: [
      { q: 'La visite est-elle payante ?', a: `Non. L'accès à la cascade et le parking sont libres toute l'année.` },
      { q: 'Peut-on nager ?', a: `Non, la baignade est interdite dans les vasques pour protéger l'habitat et pour des raisons de sécurité.` },
      { q: 'Quelle est la meilleure saison ?', a: `Le printemps (mars-juin) pour le débit d'eau, l'automne pour les couleurs. Évitez les heures centrales en été.` },
      { q: 'Y a-t-il une randonnée plus longue vers Frías ?', a: `Oui, le PR-BU 15 (Raíces de Castilla) relie plusieurs villages ; un variant balisé joint Tobera à Frías par la berge du Molinar.` },
    ],
    related: ['como-llegar', 'aparcamiento', 'frias-y-tobera-un-dia', 'que-ver-en-frias', 'bano-y-normas'],
  },
};
