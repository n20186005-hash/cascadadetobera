import type { TopicLocaleContent } from '../topic-types';

export const fr: TopicLocaleContent = {
  'cascade-de-tobera': {
    slug: "cascade-de-tobera",
    category: "tobera",
    title: "De Frías à la cascade de Tobera en voiture ou à pied",
    metaTitle: "De Frías à la cascade de Tobera en voiture ou à pied",
    metaDescription: "Accès par la BU-504, départ du PR-BU 15 et repères pour rejoindre les cascades du Molinar sans confondre trajet et boucle locale.",
    intro: "Depuis Frías, prenez la BU-504 vers Briviesca. Vous arrivez à Tobera au bout de 2 km environ. Continuez quelques centaines de mètres jusqu’au parking à droite, face à l’ermitage de Santa María de la Hoz.",
    sections: [
      {
        id: "acces",
        heading: "Quel point enregistrer ?",
        body: "Le repère de la cascade se trouve dans le village. Pour commencer près du pont de pierre, enregistrez plutôt le départ de la promenade dans les gorges. Si le parking est complet, poursuivez jusqu’à un endroit où vous pouvez manœuvrer en sécurité.",
        link: {
          label: "Départ sur Google Maps",
          href: "https://maps.app.goo.gl/H2RC9icZS3KVTWzs9"
        }
      },
      {
        id: "sentier",
        heading: "À pied depuis Frías",
        body: "Suivez le PR-BU 15 vers Oña. La fiche décrit le trajet en sens inverse. Téléchargez la trace et repérez le tronçon Frías–Tobera. Quittez le PR à Tobera avant de poursuivre vers Ranera. Les 27 km indiqués couvrent toute l’étape Oña–Frías.",
        link: {
          label: "Fiche et trace du PR-BU 15",
          href: "https://www.raicesdecastilla.com/pr-bu-15-raices-de-castilla/"
        }
      },
      {
        id: "regles",
        heading: "Avant de partir",
        body: "Consultez les incidents sur la BU-504 et respectez les déviations sur place. À pied, revenez au dernier balisage reconnu en cas de doute. Évitez les raccourcis par la route des gorges.",
        link: {
          label: "Carte routière de la DGT",
          href: "https://www.dgt.es/conoce-el-estado-del-trafico/informacion-e-incidencias-de-trafico/"
        }
      },
      {
        id: "frias",
        heading: "Préparer le retour",
        body: "Si vous arrivez en bus, vérifiez le lieu et l’heure du dernier départ pour votre date. Gardez assez de jour pour revenir à pied ou convenez d’un rendez-vous avec un taxi avant le départ."
      }
    ],
    faq: [
      {
        q: "Les 2 km correspondent-ils à la marche ?",
        a: "C’est la distance routière approximative jusqu’au village. Mesurez votre parcours sur la trace du PR depuis votre point de départ."
      },
      {
        q: "Faut-il aller jusqu’à Ranera ?",
        a: "Non. En venant de Frías, vous atteignez Tobera avant Ranera. Cherchez les flèches de la promenade locale."
      },
      {
        q: "Que voir en premier depuis le parking ?",
        a: "Commencez par le pont et l’extérieur de l’ermitage. Le sentier descend ensuite vers les belvédères."
      },
      {
        q: "La boucle ramène-t-elle à Frías ?",
        a: "Elle reste dans Tobera. Pour rentrer à pied, reprenez le PR en direction de Frías."
      },
      {
        q: "Combien de temps ajouter pour les cascades ?",
        a: "Le panneau indique 30 à 60 minutes pour la boucle seule. Prévoyez en plus les pauses et le trajet aller-retour."
      },
      {
        q: "Le bus s’arrête-t-il au pied des cascades ?",
        a: "Vérifiez la liste des arrêts de votre service. Si le terminus est Frías, organisez séparément la liaison avec Tobera."
      }
    ],
    related: [
      "ruta-cascadas-tobera",
      "ermitas-y-puente-tobera",
      "que-ver-en-frias"
    ]
  },
  'ruta-cascadas-tobera': {
    slug: "ruta-cascadas-tobera",
    category: "tobera",
    title: "Cascade de Tobera : la boucle du Molinar depuis l’ermitage",
    metaTitle: "Cascade de Tobera : la boucle du Molinar depuis l’ermitage",
    metaDescription: "Un circuit de 1 km entre le pont, les belvédères et les cascades de Tobera, avec un passage à gué à évaluer avant de traverser.",
    intro: "Commencez près du pont de pierre et de l’ermitage de Santa María de la Hoz. Depuis le panneau, descendez vers les cascades du Molinar. Le retour par le village comporte un passage sur des pierres et une rampe raide.",
    sections: [
      {
        id: "transport",
        heading: "Depuis Frías",
        body: "Suivez la BU-504 vers Briviesca sur environ 2 km jusqu’à Tobera. Continuez quelques centaines de mètres jusqu’au parking à droite face à l’ermitage. Le repère de la cascade indique la chute dans le village."
      },
      {
        id: "start",
        heading: "Du pont aux belvédères",
        body: "Repérez les flèches de la promenade près de l’ermitage. Descendez sur la rive droite du Molinar. Après le premier belvédère, suivez les marches de pierre puis prenez à gauche. Depuis le belvédère en pierre, retournez-vous pour voir les gorges.",
        link: {
          label: "Plan de la Confédération hydrographique de l’Èbre",
          href: "https://www.chebro.es/documents/20121/3557414/10%2BFri%CC%81as%2By%2BTobera.pdf/7d7145b2-7d3f-494f-0994-b5f77f7963f9"
        }
      },
      {
        id: "crossing",
        heading: "Après les cascades",
        body: "Revenez sur vos pas pour trouver les pierres de franchissement. Si elles sont submergées ou glissantes, faites demi-tour. Sur l’autre rive, remontez les rues du village puis traversez le pont indiqué pour retrouver les marches du départ."
      }
    ],
    faq: [
      {
        q: "Combien de temps dure la promenade ?",
        a: "Le panneau indique 30 à 60 minutes pour 1 km et environ 45 m de dénivelé. Ajoutez les pauses et le trajet depuis Frías."
      },
      {
        q: "Faut-il descendre pour voir l’ermitage ?",
        a: "Depuis le parking des gorges, repérez le pont et la façade. Vous pouvez voir l’ensemble de l’extérieur sans descendre aux cascades."
      },
      {
        q: "Y a-t-il plusieurs chutes ?",
        a: "Le circuit passe par deux cascades. Le belvédère en pierre offre aussi une vue sur les maisons et le pont du village."
      },
      {
        q: "Peut-on faire le tour en poussette ?",
        a: "Les marches, les pierres dans la rivière et la pente rendent le circuit peu adapté. Examinez le terrain près du pont avant de descendre."
      },
      {
        q: "Que faire après de fortes pluies ?",
        a: "Respectez les fermetures et restez en haut si les marches glissent. Ne traversez pas dans l’eau pour contourner un passage submergé."
      },
      {
        q: "Comment éviter de partir vers Frías ?",
        a: "Suivez les flèches de la promenade du Molinar. Le début est commun au PR-BU 15 et à d’autres itinéraires, les couleurs seules ne suffisent pas."
      }
    ],
    related: [
      "cascade-de-tobera",
      "ermitas-y-puente-tobera",
      "que-ver-en-frias"
    ]
  },
};
