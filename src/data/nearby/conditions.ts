type Quartet = readonly [string, string, string, string];
type Mode = 'town' | 'walk' | 'exterior' | 'church' | 'ticket' | 'reserve' | 'private' | 'garden' | 'protected';
type Conditions = { mode: Mode; hours?: Quartet; admission?: Quartet; booking?: string };

export const localeIndex: Record<string, number> = { es: 0, en: 1, zh: 2, fr: 3 };
function local(text: Quartet, locale: string) {
  return text[localeIndex[locale]];
}

const publicStreet: Quartet = ['Paseo libre por el espacio público.', 'Free access on public streets and paths.', '公共街道与步道免费通行。', 'Accès libre par les voies publiques.'];
const bookingPrice: Quartet = ['Precio por modalidad en el calendario de reservas.', 'Choose a tour in the booking calendar to see its price.', '在售票日历选择参观路线后查看对应票价。', 'Choisissez le circuit dans le calendrier de réservation pour afficher son tarif.'];

const defaults: Record<Mode, readonly [Quartet, Quartet]> = {
  town: [
    ['Calles de acceso público. Para entrar a los monumentos, usa el horario de cada recinto.', 'Public streets. Individual monuments have their own visiting hours.', '公共街巷可步行游览。进入单独场馆按各自开放时段。', 'Rues publiques. Chaque monument applique ses propres horaires de visite.'],
    publicStreet,
  ],
  walk: [
    ['Planea el recorrido con luz de día y sigue los avisos del sendero.', 'Plan a daylight visit and follow trail notices.', '安排在白天步行，并遵循沿途通行公告。', 'Prévoyez une visite de jour et suivez les avis du sentier.'],
    ['El itinerario descrito discurre al aire libre. Usa los accesos públicos señalizados.', 'The route described is outdoors. Follow the marked public approaches.', '本页路线走户外公共步道，沿标记入口进入。', 'Le parcours décrit est en plein air. Empruntez les accès publics balisés.'],
  ],
  exterior: [
    ['La visita propuesta se hace desde el espacio público, preferiblemente de día.', 'This exterior visit takes place from public ground. Daylight is best.', '从公共空间看外观，安排在白天。', 'La visite extérieure se fait depuis l’espace public, de préférence de jour.'],
    publicStreet,
  ],
  church: [
    ['Para una visita interior, consulta los turnos de la parroquia o de la oficina de turismo. Deja libre el paso durante el culto.', 'For an interior visit, use the parish or tourism office timetable. Keep entrances clear during services.', '入内前查询堂区或旅游办公室安排。礼拜期间保持出入口畅通。', 'Pour visiter l’intérieur, consultez les créneaux de la paroisse ou de l’office de tourisme. Laissez les accès libres pendant les offices.'],
    ['El paseo exterior discurre por el espacio público. La visita interior sigue las condiciones de la entidad de acogida.', 'The exterior is viewed from public ground. Interior visits follow the arrangements of the host organisation.', '外观从公共区域观赏。室内参观按接待机构的安排入场。', 'L’extérieur se voit depuis l’espace public. La visite intérieure suit les modalités de l’organisme d’accueil.'],
  ],
  ticket: [
    ['Organiza la llegada según los turnos publicados por el recinto.', 'Plan your arrival around the venue’s published timetable.', '按场馆公布的参观时段安排到达。', 'Prévoyez votre arrivée selon les créneaux affichés par le site.'],
    bookingPrice,
  ],
  reserve: [
    ['La salida tiene un turno asignado al reservar. Llega primero al punto de encuentro.', 'The booking assigns your start time. Go to the meeting point first.', '按预约时段入场，先到集合点报到。', 'La réservation fixe le créneau. Présentez-vous d’abord au point de rendez-vous.'],
    bookingPrice,
  ],
  private: [
    ['Particular. Organiza el acceso interior con el responsable de visitas y empieza por el exterior desde el camino.', 'Privately owned. Arrange any interior visit with the venue contact and start from the public approach.', '私人产权场所。通过接待方安排入内参观，先从公共步道看外观。', 'Propriété privée. Organisez la visite intérieure avec le contact indiqué et commencez depuis le chemin public.'],
    ['Consulta la modalidad y el importe al concertar la visita.', 'Ask about the visit type and price when arranging admission.', '联系参观时一并了解参观方式及费用。', 'Renseignez-vous sur le type de visite et son prix lors de la réservation.'],
  ],
  garden: [
    ['Planea el paseo de día. Consulta la agenda de El Jardín Secreto para sus actividades.', 'Visit in daylight. Use the Secret Garden programme for events.', '白天来走花园。参加「秘密花园」活动时按活动日程到场。', 'Prévoyez une promenade de jour. Consultez le programme du Jardin secret pour les activités.'],
    ['Para actividades, consulta las condiciones de cada convocatoria.', 'Check the listing for individual events and activities.', '活动费用及报名方式以各活动页面为准。', 'Pour les activités, consultez les modalités de chaque événement.'],
  ],
  protected: [
    ['Haz la ruta de día y consulta los avisos de acceso al Monumento Natural de Monte Santiago.', 'Take the trail in daylight and read Monte Santiago’s access notices.', '在白天走步道，出发前查看圣地亚哥山自然纪念地的入场公告。', 'Parcourez le sentier de jour et consultez les avis d’accès à Monte Santiago.'],
    ['Consulta por separado el acceso de vehículos y el aparcamiento en la Casa del Parque.', 'Check vehicle access and parking separately with the park centre.', '机动车入场和停车按保护区游客中心公布的规则办理。', 'Consultez séparément les conditions d’accès en voiture et de stationnement auprès de la Maison du parc.'],
  ],
};

const parkSource = 'https://patrimonionatural.org/ficheros/MS_Manul%20de%20Bienvenida_informacion%20espacio%20natural%202026-20260227-130709.pdf#page=12';
const nearMena = 'https://www.valledemena.es/turismo';
const caveTickets = 'https://ticket.cuevaojoguarena.com/index.php?page=ventaentradas';
const tobera = { mode: 'walk', admission: ['Acceso libre, sin entrada.', 'Open access, with no entrance ticket.', '瀑布步道免费通行。', 'Accès libre, sans billet.'] } as const;
const mena = {
  mode: 'church',
  hours: ['Concertación de visitas en la Oficina de Turismo de Villasana de Mena, 947 141 341.', 'Arrange a visit through the Villasana de Mena Tourist Office, 947 141 341.', '入内参观请联系梅纳镇旅游办公室，电话 947 141 341。', 'Pour organiser la visite, contactez l’office de tourisme de Villasana de Mena au 947 141 341.'],
  booking: nearMena,
} as const;

const entries: Record<string, Conditions> = {
  'fortaleza-de-tedeja': { mode: 'walk' },
  'cuevas-de-los-portugueses': { mode: 'walk' },
  cillaperlata: { mode: 'town' },
  'desfiladero-de-herran': { mode: 'walk' },
  'monasterio-san-salvador-ona': {
    mode: 'ticket',
    hours: ['Visitas de martes a domingo. Consulta el calendario de la iglesia abacial.', 'Visits Tuesday to Sunday. Check the abbey church calendar for sessions.', '周二至周日开放参观，具体入场时段查询修道院教堂日历。', 'Visites du mardi au dimanche. Consultez le calendrier de l’abbatiale.'],
    admission: ['Audioguía individual: 4 € hasta el 31 de diciembre de 2026 y 5 € a partir del 1 de enero de 2027.', 'Individual audio guide: €4 through 31 December 2026 and €5 from 1 January 2027.', '个人语音导览票至 2026 年 12 月 31 日为 4 欧元，2027 年 1 月 1 日起为 5 欧元。', 'Audioguide individuel à 4 € jusqu’au 31 décembre 2026, puis à 5 € à partir du 1ᵉʳ janvier 2027.'],
  },
  'jardines-benedictinos-ona': { mode: 'garden' },
  'salinas-poza-de-la-sal': {
    mode: 'walk',
    admission: ['Recorrido exterior libre. El centro de interpretación tiene entrada propia.', 'Free self-guided outdoor circuit. The interpretation centre has separate admission.', '室外盐田可自行游览。盐业解说中心另设门票。', 'Parcours extérieur en accès libre. Le centre d’interprétation a sa propre billetterie.'],
    booking: 'https://turismo.pozadelasal.es/salinas/',
  },
  'castillo-poza-de-la-sal': {
    mode: 'walk',
    hours: ['Acceso libre. Haz la subida de día por los escalones tallados en la roca.', 'Open access. Make the climb in daylight using the rock-cut steps.', '自由参观。安排在白天，从岩凿台阶登堡。', 'Accès libre. Montez de jour par les marches taillées dans la roche.'],
    admission: ['Acceso libre, sin entrada.', 'Free access, with no entrance ticket.', '免费参观。', 'Accès libre, sans billet.'],
    booking: 'https://turismo.pozadelasal.es/castillo-de-los-rojas/',
  },
  'alcazar-condestables': {
    mode: 'ticket',
    hours: ['10:00–14:00 y 16:30–19:00. Cierra lunes, martes por la mañana y domingo por la tarde.', '10:00–14:00 and 16:30–19:00. Closed Mondays, Tuesday mornings and Sunday afternoons.', '10:00–14:00、16:30–19:00。周一全天、周二上午及周日下午闭馆。', '10 h–14 h et 16 h 30–19 h. Fermé le lundi, le mardi matin et le dimanche après-midi.'],
    admission: ['Entrada general con audioguía: 4 € en 2026.', 'General admission with audio guide: €4 in 2026.', '2026 年普通门票 4 欧元，含语音导览。', 'Entrée générale avec audioguide en 2026 : 4 €.'],
  },
  'monasterio-santa-clara': {
    mode: 'ticket',
    hours: ['El museo publica 10:30–14:00 y 16:30–19:00. Último acceso media hora antes. Cierra lunes, martes por la mañana y domingo por la tarde.', 'The museum lists 10:30–14:00 and 16:30–19:00. Last entry is 30 minutes before closing. Closed Mondays, Tuesday mornings and Sunday afternoons.', '馆方网站列出 10:30–14:00、16:30–19:00，闭馆前半小时停止入场。周一全天、周二上午及周日下午闭馆。', 'Le musée affiche 10 h 30–14 h et 16 h 30–19 h. Dernier accès une demi-heure avant la fermeture. Fermé lundi, mardi matin et dimanche après-midi.'],
    admission: ['Visita con audioguía: 4 €. Visita guiada mediante cita.', 'Audio-guide visit: €4. Guided visits by appointment.', '语音导览票 4 欧元，人工导览另约时段。', 'Visite avec audioguide : 4 €. Visites guidées sur rendez-vous.'],
    booking: 'https://turismo.medinadepomar.es/es/que-hacer-museos/museo-del-monasterio-de-santa-clara-medina-de-pomar',
  },
  'ermita-san-millan-medina': {
    mode: 'reserve',
    hours: ['08:00–21:00 todos los días. Solicita el acceso por Museos Vivos.', '08:00–21:00 daily. Request access through Museos Vivos.', '每日 08:00–21:00。通过 Museos Vivos 平台申请入场。', 'Tous les jours de 8 h à 21 h. Demandez l’accès via Museos Vivos.'],
    admission: ['Acceso gratuito mediante Museos Vivos.', 'Free access through Museos Vivos.', '通过 Museos Vivos 申请免费入场。', 'Accès gratuit via Museos Vivos.'],
    booking: 'https://www.museosvivos.com/',
  },
  'puente-natural-puentedey': { mode: 'walk' },
  'cascada-de-la-mea': { mode: 'walk' },
  'cueva-ermita-san-bernabe': { mode: 'reserve', booking: caveTickets },
  'cueva-palomera': { mode: 'reserve', booking: caveTickets },
  'palacio-chiloeches': { mode: 'exterior' },
  'torre-velasco-espinosa': { mode: 'exterior' },
  'iglesia-santa-cecilia-espinosa': { mode: 'church' },
  'ermita-san-pantaleon-losa': {
    mode: 'church',
    hours: ['De septiembre a diciembre de 2026, concertación para grupos de 6 o más en el 648 863 352. La asociación anuncia los turnos de festivos.', 'From September to December 2026, groups of six or more can book on 648 863 352. The association publishes holiday sessions separately.', '2026 年 9 至 12 月，6 人起的团队可致电 648 863 352 预约。节假日场次由协会另行公布。', 'De septembre à décembre 2026, groupes de six personnes ou plus sur rendez-vous au 648 863 352. L’association annonce les créneaux des jours fériés.'],
    booking: 'https://amigosdesanpantaleon.es/html/noticias.html',
  },
  'colegiata-valpuesta': {
    mode: 'church',
    hours: ['De miércoles a domingo, 10:00–14:00 y 16:00–19:30. Contacto de visitas: 678 896 216.', 'Wednesday to Sunday, 10:00–14:00 and 16:00–19:30. Visitor contact: 678 896 216.', '周三至周日 10:00–14:00、16:00–19:30。参观联系电话 678 896 216。', 'Du mercredi au dimanche, 10 h–14 h et 16 h–19 h 30. Contact visites : 678 896 216.'],
    booking: 'https://arsmuseorum.com/templos-en-red/colegiata-de-santa-maria-de-valpuesta/',
  },
  'salto-del-nervion': { mode: 'protected', booking: parkSource },
  'san-pedro-de-tejada': { mode: 'private' },
  'puerto-de-la-mazorra': { mode: 'walk' },
  'desfiladero-de-los-hocinos': { mode: 'walk' },
  'monasterio-santa-maria-rioseco': {
    mode: 'exterior',
    hours: ['Acceso diurno todos los días. En verano se programan recorridos con voluntariado.', 'Open daily during daylight. Volunteer-led visits run on selected summer dates.', '白天每天可参观。夏季另有志愿者陪同参观场次。', 'Accès de jour tous les jours. Des visites avec des bénévoles sont programmées en été.'],
    admission: ['Visita libre y acompañada individual gratuita. Grupos con reserva: 2 € por persona, salvo menores de diez años.', 'Free self-guided and individual accompanied visits. Booked groups: €2 per person, except children under ten.', '个人自由参观及志愿者陪同参观免费。团队须预约，每人 2 欧元，未满 10 岁儿童免票。', 'Visites libres et accompagnées individuelles gratuites. Groupes sur réservation : 2 € par personne, sauf enfants de moins de dix ans.'],
    booking: 'https://fundacionrioseco.com/informacion/',
  },
  'eremitorio-de-arges': { mode: 'walk' },
  'desfiladero-de-las-palancas': { mode: 'walk' },
  'orbaneja-del-castillo': { mode: 'town' },
  'pesquera-de-ebro': { mode: 'town' },
  'iglesia-santa-maria-siones': mena,
  'iglesia-san-lorenzo-vallejo': mena,
  'ruta-cascadas-tobera': tobera,
  'que-ver-en-tobera': { mode: 'town' },
  'rio-molinar-y-molinos': tobera,
  'ermitas-y-puente-tobera': { mode: 'exterior' },
  'que-ver-en-frias': { mode: 'town' },
  'castillo-de-frias': {
    mode: 'ticket',
    hours: ['La Oficina de Turismo publica 10:30–14:00 y 16:00–20:00. Para franjas de temporada, 947 358 011.', 'The Tourist Office lists 10:30–14:00 and 16:00–20:00. For seasonal hours call 947 358 011.', '旅游办公室页面列出 10:30–14:00、16:00–20:00。季节调整可致电 947 358 011。', 'L’office de tourisme affiche 10 h 30–14 h et 16 h–20 h. Horaires saisonniers au 947 358 011.'],
    admission: ['General: 2 €. Grupos de 20 o más: 1,50 € por persona.', 'General admission: €2. Groups of 20 or more: €1.50 per person.', '普通票 2 欧元。20 人起的团队每人 1.50 欧元。', 'Entrée normale : 2 €. Groupes de 20 personnes ou plus : 1,50 € par personne.'],
  },
  'puente-medieval-frias': { mode: 'town' },
  'casas-colgadas-frias': { mode: 'exterior' },
  'iglesia-san-vicente-frias': { mode: 'church' },
  'cascada-pedrosa-tobalina': { mode: 'walk' },
  'ona-desde-tobera': { mode: 'town' },
};

export function getConditions(slug: string, locale: string) {
  const entry = entries[slug];
  if (!entry) return;
  const [hours, admission] = defaults[entry.mode];
  return {
    mode: entry.mode, hours: local(entry.hours ?? hours, locale),
    admission: local(entry.admission ?? admission, locale), booking: entry.booking,
  };
}
