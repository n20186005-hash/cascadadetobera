const onia = {
  es: 'La audioguía individual cuesta 4 € hasta el 31 de diciembre de 2026 y 5 € desde el 1 de enero de 2027. La iglesia abre a las visitas de martes a domingo. Consulta las franjas y los cambios por culto y festivos.',
  en: 'Individual audio-guide admission is €4 through 31 December 2026 and €5 from 1 January 2027. Visits run Tuesday to Sunday. Check the monastery’s timetable for sessions, services and holiday changes.',
  zh: '个人语音导览门票至 2026 年 12 月 31 日为 4 欧元，2027 年 1 月 1 日起为 5 欧元。教堂周二至周日开放参观，具体场次和礼拜、节日调整请看修道院公告。',
  fr: 'L’entrée individuelle avec audioguide coûte 4 € jusqu’au 31 décembre 2026, puis 5 € à compter du 1er janvier 2027. Les visites ont lieu du mardi au dimanche. Consultez les créneaux et les changements liés aux offices et aux jours fériés.',
};

const alcazar = {
  es: 'Horario habitual de 10:00 a 14:00 y de 16:30 a 19:00. Cierra los lunes, los martes por la mañana y los domingos por la tarde. En 2026 la entrada general con audioguía cuesta 4 €. Consulta los festivos en la ficha del museo.',
  en: 'Standard hours are 10:00–14:00 and 16:30–19:00. Closed Mondays, Tuesday mornings and Sunday afternoons. In 2026 general admission including an audio guide is €4. Check the museum listing for holiday hours.',
  zh: '常规时段为 10:00–14:00 和 16:30–19:00。周一全天、周二上午和周日下午闭馆。2026 年普通门票含语音导览为 4 欧元，节假日请查看馆方公告。',
  fr: 'Horaires habituels de 10 h à 14 h et de 16 h 30 à 19 h. Fermé le lundi, le mardi matin et le dimanche après-midi. En 2026, l’entrée générale avec audioguide coûte 4 €. Consultez la fiche du musée pour les jours fériés.',
};

const bernabe = {
  es: 'La visita guiada dura unos 45 minutos y recorre unos 400 m de galerías. En el calendario de la cueva puedes elegir el turno y ver la tarifa antes de reservar.',
  en: 'The guided visit lasts about 45 minutes and covers roughly 400 m of galleries. Use the cave’s calendar to choose a time and see the price before booking.',
  zh: '导览约 45 分钟，经过约 400 米洞内廊道。可在洞穴售票日历选择时段，并在预订前查看票价。',
  fr: 'La visite guidée dure environ 45 minutes et parcourt près de 400 m de galeries. Le calendrier de la grotte indique les créneaux et les tarifs avant la réservation.',
};

const palomera = {
  es: 'Las visitas requieren reserva. El trayecto de 1,5 km termina en Sima Dolencias. La opción que añade el Museo de Cera recorre 2,5 km y dura unas cuatro horas. Consulta el precio del recorrido elegido al reservar.',
  en: 'Book in advance. The 1.5 km route ends at Sima Dolencias. The 2.5 km tour adds the Wax Museum chamber and takes about four hours. Check the price for your chosen route when booking.',
  zh: '导览须提前预约。1.5 公里的路线到多伦西亚斯竖井为止；2.5 公里路线加走「蜡像馆」洞厅，约四小时。票价随路线而定，订位时查看。',
  fr: 'La réservation est obligatoire. Le parcours de 1,5 km se termine à la Sima Dolencias. L’itinéraire de 2,5 km ajoute la salle du Musée de cire et dure environ quatre heures. Consultez le tarif du parcours choisi lors de la réservation.',
};

export const placeAccess: Record<string, Record<string, string>> = {
  'monasterio-san-salvador-ona': onia,
  'alcazar-condestables': alcazar,
  'cueva-ermita-san-bernabe': bernabe,
  'cueva-palomera': palomera,
};
