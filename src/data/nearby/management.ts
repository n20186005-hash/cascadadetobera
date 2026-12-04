const tedeja = 'Centro de Interpretación de la Ruta Arqueológica de La Horadada';
const poza = 'Oficina de Turismo de Poza de la Sal';
const espinosa = 'Ayuntamiento de Espinosa de los Monteros';
const valdeporres = 'Ayuntamiento de la Merindad de Valdeporres';
const sedano = 'Ayuntamiento de Valle de Sedano';
const mena = 'Oficina de Turismo del Valle de Mena';

const entries = {
  'fortaleza-de-tedeja': ['archaeology', tedeja, 'https://turismoburgos.org/wp-content/uploads/2022/05/Ruta-de-las-Merindades-I.pdf#page=2'],
  'cuevas-de-los-portugueses': ['archaeology', tedeja, 'https://turismoburgos.org/wp-content/uploads/2022/05/Ruta-de-las-Merindades-I.pdf#page=2'],
  cillaperlata: ['municipal', 'Ayuntamiento de Cillaperlata', 'https://cillaperlata.sedelectronica.es/'],
  'desfiladero-de-herran': ['information', 'Turismo de Las Merindades'],
  'monasterio-san-salvador-ona': ['visits', 'Parroquia de Oña · Iglesia Abacial de San Salvador'],
  'jardines-benedictinos-ona': ['project', 'Ayuntamiento de Oña', 'https://www.burgos.es/sites/default/files/file/documento/jg251107-web.pdf#page=20'],
  'salinas-poza-de-la-sal': ['information', poza, 'https://turismo.pozadelasal.es/salinas/'],
  'castillo-poza-de-la-sal': ['information', poza, 'https://turismo.pozadelasal.es/castillo-de-los-rojas/'],
  'alcazar-condestables': ['visits', 'Ayuntamiento de Medina de Pomar · Museo Histórico de Las Merindades'],
  'monasterio-santa-clara': ['information', 'Turismo de España · Centro histórico de Medina de Pomar'],
  'ermita-san-millan-medina': ['visits', 'Museo Histórico de Las Merindades · Centro de Interpretación del Arte Románico'],
  'puente-natural-puentedey': ['information', valdeporres, 'https://turismoburgos.org/documentos-accesibles/pdfs/Puentedey/PUENTEDEY.pdf'],
  'cascada-de-la-mea': ['information', valdeporres, 'https://turismoburgos.org/documentos-accesibles/pdfs/Puentedey/PUENTEDEY.pdf#page=8'],
  'cueva-ermita-san-bernabe': ['visits', 'Ayuntamiento de la Merindad de Sotoscueva · Cuevas de Ojo Guareña'],
  'cueva-palomera': ['visits', 'Ayuntamiento de la Merindad de Sotoscueva · Cuevas de Ojo Guareña'],
  'palacio-chiloeches': ['information', espinosa, 'https://espinosadelosmonteros.es/edificios-interes/'],
  'torre-velasco-espinosa': ['information', espinosa, 'https://espinosadelosmonteros.es/edificios-interes/'],
  'iglesia-santa-cecilia-espinosa': ['parish', 'Parroquia de Santa Cecilia', 'https://espinosadelosmonteros.es/edificios-interes/'],
  'ermita-san-pantaleon-losa': ['visits', 'Asociación de Amigos de San Pantaleón de Losa', 'https://amigosdesanpantaleon.es/html/noticias.html'],
  'colegiata-valpuesta': ['archive', 'Portal de Archivos Españoles (PARES)'],
  'salto-del-nervion': ['park', 'Casa del Parque de Monte Santiago', 'https://patrimonionatural.org/ficheros/MS_Manul%20de%20Bienvenida_informacion%20espacio%20natural%202026-20260227-130709.pdf#page=12'],
  'san-pedro-de-tejada': ['privateProperty', 'Turismo de Castilla y León', 'https://www.turismocastillayleon.com/pt/horarios.ficheros/406059-Burgos%20provincia.pdf#page=2'],
  'puerto-de-la-mazorra': ['information', 'Turismo de Las Merindades'],
  'desfiladero-de-los-hocinos': ['information', 'Diputación Provincial de Burgos'],
  'monasterio-santa-maria-rioseco': ['conservation', 'Fundación Rioseco', 'https://fundacionrioseco.com/informacion/'],
  'eremitorio-de-arges': ['information', 'Diputación Provincial de Burgos'],
  'desfiladero-de-las-palancas': ['information', 'Instituto para el Deporte y Juventud · Diputación de Burgos'],
  'orbaneja-del-castillo': ['municipal', sedano, 'https://www.burgos.es/rutas-de-la-zona-de-las-merindades'],
  'pesquera-de-ebro': ['municipal', sedano, 'https://www.burgos.es/rutas-de-la-zona-de-las-merindades'],
  'iglesia-santa-maria-siones': ['visits', mena, 'https://www.valledemena.es/turismo'],
  'iglesia-san-lorenzo-vallejo': ['visits', mena, 'https://www.valledemena.es/turismo'],
} as const;

type Role = (typeof entries)[keyof typeof entries][0];
const titles: Record<string, (name: string) => string> = {
  es: (name) => `Sobre ${name}`, en: (name) => `About ${name}`,
  zh: (name) => `关于${name}`, fr: (name) => `À propos de ${name}`,
};

const roles: Record<string, Record<Role, string>> = {
  es: { archaeology: 'Interpretación de la ruta arqueológica', municipal: 'Municipio y espacio público', information: 'Información para visitantes', visits: 'Gestión de las visitas', project: 'Proyecto cultural', parish: 'Parroquia', archive: 'Información histórica', park: 'Atención a visitantes del espacio natural', conservation: 'Conservación y visitas', privateProperty: 'Propiedad privada · información de visita' },
  en: { archaeology: 'Archaeological trail interpretation', municipal: 'Municipality and public spaces', information: 'Visitor information', visits: 'Visit operator', project: 'Cultural project', parish: 'Parish', archive: 'Historical information', park: 'Protected area visitor centre', conservation: 'Conservation and visits', privateProperty: 'Private property · visitor information' },
  zh: { archaeology: '考古路线解说机构', municipal: '市镇及公共区域管理', information: '游览服务查询', visits: '参观管理主体', project: '文化项目负责单位', parish: '所属堂区', archive: '历史资料机构', park: '保护区游客服务', conservation: '遗址保护与参观', privateProperty: '私人产权景点 · 参观资讯' },
  fr: { archaeology: 'Interprétation du parcours archéologique', municipal: 'Commune et espaces publics', information: 'Renseignements aux visiteurs', visits: 'Gestion des visites', project: 'Projet culturel', parish: 'Paroisse', archive: 'Informations historiques', park: 'Accueil des visiteurs de l’espace protégé', conservation: 'Conservation et visites', privateProperty: 'Propriété privée · renseignements aux visiteurs' },
};

export function describePlace(slug: string, locale: string, name: string, background: string, fallback: string) {
  const [role, entity, url] = entries[slug as keyof typeof entries];
  return { heading: titles[locale](name), role: roles[locale][role], entity, url: url ?? fallback, background };
}
