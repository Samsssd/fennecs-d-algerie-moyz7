/**
 * Couche de contenu curaté — données éditoriales sur le fennec d'Algérie.
 * Servies via des getters asynchrones afin que les pages puissent gérer
 * explicitement les états loading / error / empty / populated.
 */

export type Stat = { label: string; value: string };

const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/* ──────────────────────────────── ANATOMIE ─────────────────────────────── */

export type AnatomyFeature = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  stats: Stat[];
};

export type AnatomyData = {
  intro: string;
  features: AnatomyFeature[];
  vitals: Stat[];
};

const ANATOMY: AnatomyData = {
  intro:
    "Le fennec (Vulpes zerda) est le plus petit canidé du monde. Chaque trait de son anatomie est une réponse millimétrée à l'extrême aridité du Sahara algérien — de ses oreilles disproportionnées à la fourrure qui garnit ses coussinets.",
  features: [
    {
      id: "oreilles",
      title: "Oreilles",
      subtitle: "Radiateurs sonores et thermiques",
      description:
        "Mesurant jusqu'à 15 cm, les oreilles du fennec sont les plus grandes proportionnellement au corps de tous les canidés. Elles dissiper la chaleur corporelle et captent les moindres frémissements du sable.",
      detail:
        "Le pavillon auditif orientable détecte les insectes et petits rongeurs se déplaçant sous la surface, ainsi que les prédateurs nocturnes. La vascularisation dense des oreilles fonctionne comme un échangeur thermique : le sang y est refroidi avant de retourner au corps.",
      stats: [
        { label: "Longueur", value: "jusqu'à 15 cm" },
        { label: "Rapport au corps", value: "record canidés" },
        { label: "Fonction", value: "audition + thermie" },
      ],
    },
    {
      id: "fourrure",
      title: "Fourrure",
      subtitle: "Bouclier contre le soleil et le froid",
      description:
        "Son pelage sable-crème se fond dans les dunes et réfléchit le rayonnement solaire. Étonnamment dense, il isole aussi contre la froidure nocturne du désert.",
      detail:
        "La teinte crème uniforme sert de camouflage diurne. Sous les poils de garde, un sous-poil isolant protège l'animal lorsque la température chute près de zéro la nuit. La queue touffue, enroulée autour du museau au repos, complète cette isolation.",
      stats: [
        { label: "Coloration", value: "sable-crème" },
        { label: "Sous-poil", value: "dense, isolant" },
        { label: "Camouflage", value: "mimétique" },
      ],
    },
    {
      id: "pattes",
      title: "Pattes",
      subtitle: "Pieds veloutés pour le sable brûlant",
      description:
        "Les coussinets du fennec sont recouverts d'une fourrure dense qui le protège du sable chauffé à blanc et lui permet de se déplacer en silence.",
      detail:
        "Cette pilosité plantaire agit comme une semelle isolante. Les griffes, courbes et robustes, sont faites pour creuser : un fennec peut dégager un terrier à une vitesse surprenante, jetant le sable entre ses pattes arrière.",
      stats: [
        { label: "Coussinets", value: "velus" },
        { label: "Griffes", value: "creuseuses" },
        { label: "Déplacement", value: "silencieux" },
      ],
    },
    {
      id: "thermoregulation",
      title: "Thermorégulation",
      subtitle: "Vivre sans boire",
      description:
        "Le fennec peut survivre de longues périodes sans eau libre. Il tire l'essentiel de son humidité de ses proies et de la rosée, et minimise les pertes par des reins exceptionnellement économes.",
      detail:
        "Ses reins concentrent l'urine pour réduire la déperdition hydrique. La transpiration est quasi nulle ; la régulation passe par les oreilles, le halètement et l'abri du terrier, où la température reste stable malgré les extrêmes de surface.",
      stats: [
        { label: "Eau libre", value: "non indispensable" },
        { label: "Reins", value: "ultra-concentrants" },
        { label: "Terrier", value: "microclimat stable" },
      ],
    },
  ],
  vitals: [
    { label: "Poids", value: "0,7 – 1,6 kg" },
    { label: "Longueur du corps", value: "24 – 41 cm" },
    { label: "Hauteur au garrot", value: "≈ 20 cm" },
    { label: "Longueur de la queue", value: "18 – 31 cm" },
    { label: "Espérance de vie", value: "≈ 10 ans" },
  ],
};

/* ─────────────────────────────── COMPORTEMENT ──────────────────────────── */

export type BehaviorTopic = {
  id: string;
  title: string;
  time: string;
  summary: string;
  details: string[];
};

export type BehaviorData = {
  intro: string;
  cycle: { phase: string; time: string; activity: string }[];
  topics: BehaviorTopic[];
};

const BEHAVIOR: BehaviorData = {
  intro:
    "Créature de l'ombre, le fennec orchestre sa vie autour de la fraîcheur nocturne. Toute son organisation — sociale, alimentaire, communicationnelle — est dictée par la nécessité d'échapper à la fournaise du jour.",
  cycle: [
    { phase: "Aube", time: "05h – 07h", activity: "Retour au terrier, toilette, repli" },
    { phase: "Jour", time: "07h – 17h", activity: "Sommeil profond dans le terrier frais" },
    { phase: "Crépuscule", time: "17h – 20h", activity: "Émergence, étirement, marquage" },
    { phase: "Nuit", time: "20h – 05h", activity: "Chasse, exploration, jeu des jeunes" },
  ],
  topics: [
    {
      id: "nocturne",
      title: "Vie nocturne",
      time: "Crépuscule → Aube",
      summary:
        "Le fennec est strictement nocturne et crépusculaire. Il émerge au crépuscule pour chasser et explore jusqu'à l'aube, évitant ainsi les températures mortelles de la journée.",
      details: [
        "Sortie progressive au crépuscule, quand le sable commence à refroidir",
        "Périmètre de chasse pouvant atteindre plusieurs kilomètres autour du terrier",
        "Les grandes oreilles scrutent l'obscurité ; la vision nocturne est excellente",
        "Retour au terrier avant le lever du soleil pour échapper à la chaleur",
      ],
    },
    {
      id: "social",
      title: "Vie sociale",
      time: "Famille",
      summary:
        "Contrairement à beaucoup de renards solitaires, le fennec vit en petits groupes familiaux : un couple souvent uni pour la vie, accompagné de ses jeunes de l'année.",
      details: [
        "Couples monogames partageant et défendant un même territoire",
        "Les jeunes restent avec les parents plusieurs mois avant de se disperser",
        "Le mâle participe à la protection et à l'éducation des petits",
        "Jeu et toilettage mutuel renforcent les liens familiaux",
      ],
    },
    {
      id: "alimentation",
      title: "Alimentation",
      time: "Omnivore opportuniste",
      summary:
        "Omnivore et opportuniste, le fennec consigne insectes, rongeurs, lézards, oiseaux, œufs, fruits et racines. Il tire de ses proies l'eau dont il a besoin.",
      details: [
        "Insectes (sauterelles, coléoptères) et arthropées : base de l'alimentation",
        "Petits rongeurs, gerbilles et lézards chassés à l'affût",
        "Fruits, baies et racines complètent un régime varié selon la saison",
        "Capable de survivre sans point d'eau grâce à l'humidité des proies",
      ],
    },
    {
      id: "communication",
      title: "Communication",
      time: "Voix, odeurs, gestes",
      summary:
        "Le fennec dispose d'un répertoire vocal étendu pour un si petit canidé — glapissements, grondements, jappements — complété par le marquage olfactif et la signalétique des oreilles.",
      details: [
        "Glapissements aigus pour le contact entre membres de la famille",
        "Marquage olfactif du territoire par les glandes anales et urinaire",
        "Position des oreilles exprimant vigilance, peur ou apaisement",
        "La queue, mobile, accompagne les postures sociales",
      ],
    },
  ],
};

/* ───────────────────────────────── REGIONS ─────────────────────────────── */

export type Region = {
  id: string;
  name: string;
  tagline: string;
  area: string;
  location: string;
  climate: string;
  rainfall: string;
  landscape: string;
  vegetation: string;
  fennecPresence: string;
  highlights: string[];
  accent: "dawn" | "day" | "dusk";
};

export const REGIONS: Region[] = [
  {
    id: "grand-erg-oriental",
    name: "Grand Erg Oriental",
    tagline: "L'océan de sable du Sahara septentrional",
    area: "≈ 192 000 km²",
    location: "Nord-Est du Sahara algérien",
    climate: "Hyper-aride, étés au-delà de 50 °C",
    rainfall: "Moins de 50 mm / an",
    landscape:
      "Vaste mer de dunes longitudinales (seifs) culminant à près de 300 m. L'erg s'étend de l'Algérie vers la Tunisie, dessinant l'archétype du désert de sable.",
    vegetation:
      "Clairsemée : drinn, calligonum, retrama. Quelques ghouts et palméraies dans les dépressions.",
    fennecPresence:
      "Habitat de prédilection. Le sable meuble et stable permet le creusement de terriers profonds ; la faune nocturne (insectes, rongeurs) y abonde.",
    highlights: [
      "Dunes seif atteignant 300 m de haut",
      "Oasis de El Oued et de Ouargla en lisière",
      "L'erg s'étend jusqu'en Tunisie",
    ],
    accent: "day",
  },
  {
    id: "ahaggar",
    name: "Ahaggar (Hoggar)",
    tagline: "Hauts plateaux volcaniques du Sud",
    area: "≈ 550 000 km²",
    location: "Sud de l'Algérie, région de Tamanrasset",
    climate: "Désertique d'altitude, nuits froides",
    rainfall: "Variable, < 100 mm / an",
    landscape:
      "Massif volcanique ancien dominé par le mont Tahat (2 908 m). Paysages de roches éruptives, de regs et de wadis, ponctués de cuvettes sableuses.",
    vegetation:
      "Plus riche qu'au nord : tamarix, acacia, lavande sauvage dans les oueds.",
    fennecPresence:
      "Présent dans les poches sableuses et les plaines bordant les reliefs, où il s'abrite dans les éboulis meubles et les wadis.",
    highlights: [
      "Point culminant d'Algérie : mont Tahat, 2 908 m",
      "Parc national de l'Ahaggar",
      "Assekrem et ses célébres couchers de soleil",
    ],
    accent: "dusk",
  },
  {
    id: "tassili-n-ajjer",
    name: "Tassili n'Ajjer",
    tagline: "Le plateau de grès et ses forêts de pierre",
    area: "≈ 72 000 km²",
    location: "Sud-Est de l'Algérie, frontière du Niger",
    climate: "Aride, gel possible en altitude l'hiver",
    rainfall: "< 50 mm / an",
    landscape:
      "Vaste plateau gréseux érodé en « forêts de pierre » d'arches et de tours. Patrimoine mondial de l'UNESCO, il abrite plus de 15 000 gravures et peintures rupestres.",
    vegetation:
      "Cupressus dupreziana (cyprès du Tassili), espèce relique exceptionnelle.",
    fennecPresence:
      "Le fennec fréquente les sables au pied du plateau. Sa silhouette apparaît d'ailleurs dans certaines gravures rupestres néolithiques de la région.",
    highlights: [
      "Patrimoine mondial UNESCO",
      "Plus de 15 000 œuvres d'art rupestre",
      "Cyprès du Tassili, arbre-relique millénaire",
    ],
    accent: "dawn",
  },
];

/* ─────────────────────────────── CONSERVATION ──────────────────────────── */

export type Threat = {
  id: string;
  title: string;
  severity: "Critique" | "Élevée" | "Modérée";
  description: string;
};

export type Effort = {
  id: string;
  title: string;
  scope: string;
  description: string;
};

export type ConservationData = {
  intro: string;
  status: {
    iucn: string;
    cites: string;
    algeria: string;
    trend: string;
  };
  threats: Threat[];
  efforts: Effort[];
};

const CONSERVATION: ConservationData = {
  intro:
    "Si le fennec reste classé « Préoccupation mineure » à l'échelle mondiale, sa situation en Algérie mérite vigilance. La capture, la dégradation de l'habitat et le trafic pèsent sur les populations locales du Sahara.",
  status: {
    iucn: "Préoccupation mineure (LC)",
    cites: "Annexe II — commerce réglementé",
    algeria: "Espèce protégée (décret exécutif)",
    trend: "Population décroissante localement",
  },
  threats: [
    {
      id: "trafic",
      title: "Capture et trafic",
      severity: "Critique",
      description:
        "Capturé pour le commerce d'animaux de compagnie et la photographie touristique, le fennec est prélevé dans la nature malgré son statut protégé. Le trafic représente la menace la plus directe.",
    },
    {
      id: "habitat",
      title: "Dégradation de l'habitat",
      severity: "Élevée",
      description:
        "L'extension des oasis, l'urbanisation et les infrastructures fragmentent les territoires de chasse et détruisent les zones de terriers du Grand Erg et de ses lisières.",
    },
    {
      id: "routes",
      title: "Mortalité routière",
      severity: "Modérée",
      description:
        "Les routes traversant le désert, notamment vers le Sud, provoquent des collisions nocturnes avec des fennecs en chasse, attirés par la faune bordant les axes.",
    },
    {
      id: "climat",
      title: "Changement climatique",
      severity: "Élevée",
      description:
        "L'aridification et le déplacement des isohyètes modifient la répartition des proies et des zones favorables au creusement, stressant des populations déjà isolées.",
    },
  ],
  efforts: [
    {
      id: "decret",
      title: "Protection juridique",
      scope: "National",
      description:
        "Le fennec figure sur la liste des espèces animales non domestiques protégées en Algérie (décret exécutif), interdisant sa capture, sa détention et son commerce.",
    },
    {
      id: "parcs",
      title: "Parcs nationaux",
      scope: "Ahaggar · Tassili",
      description:
        "Les parcs nationaux de l'Ahaggar et du Tassili n'Ajjer protègent de vastes étendues d'habitat saharien, offrant au fennec des zones refuge peu perturbées.",
    },
    {
      id: "cites",
      title: "Régulation internationale",
      scope: "CITES Annexe II",
      description:
        "L'inscription à la CITES encadre le commerce international du fennec, exigeant des permis et traçant les échanges pour limiter le prélèvement sauvage.",
    },
    {
      id: "sensibilisation",
      title: "Sensibilisation",
      scope: "Local",
      description:
        "Actions de communication auprès des populations sahariennes et des touristes pour décourager la capture et valoriser le fennec comme patrimoine vivant de l'Algérie.",
    },
  ],
};

/* ───────────────────────────────── CULTURE ─────────────────────────────── */

export type CultureEntry = {
  id: string;
  category: string;
  title: string;
  body: string;
  quote?: string;
};

export type CultureData = {
  intro: string;
  entries: CultureEntry[];
  closing: string;
};

const CULTURE: CultureData = {
  intro:
    "Au cœur de l'imaginaire saharien, le fennec n'est pas qu'un animal : c'est une figure. Dans les contes amazighs, sur les roches du Tassili, jusque dans le surnom de l'équipe nationale, il incarne l'esprit rusé et indestructible du désert algérien.",
  entries: [
    {
      id: "folklore",
      category: "Contes amazighs",
      title: "Le rusé du désert",
      body: "Dans la tradition orale amazigh et touarègue, le fennec tient le rôle du malin : trop petit pour la force, il triomphe par la ruse. Les contes le montrent déjouant les pièges du chacal ou du fennec plus grand, usant de la nuit et de la connaissance du sable comme armes. Il enseigne l'adaptabilité — survivre non par le combat, mais par l'intelligence.",
      quote: "« Le grand court après l'ombre ; le fennec, lui, connaît le chemin de l'eau. »",
    },
    {
      id: "symbolique",
      category: "Symbolique",
      title: "L'esprit du Sahara",
      body: "Le fennec symbolise la survie dans l'extrême, la discrétion et l'ouïe fine. Ses oreilles immenses en font l'emblème de l'écoute du désert. Pour les nomades, croiser un fennec au crépuscule est un présage : il faut faire silence et observer, car le désert parle à qui sait l'entendre.",
    },
    {
      id: "art-rupestre",
      category: "Art rupestre",
      title: "Gravé dans la pierre du Tassili",
      body: "Les parois du Tassili n'Ajjer conservent des milliers de gravures néolithiques. Parmi la faune représentée — aujourd'hui disparue du plateau pour partie —, des petits canidés rappellent le fennec, témoignant de sa présence millénaire dans l'imaginaire comme dans l'écosystème du Sahara.",
    },
    {
      id: "football",
      category: "Emblème national",
      title: "Les Fennecs",
      body: "L'équipe nationale de football d'Algérie porte le surnom des « Fennecs » — ou « Fennecs du désert ». Adopté pour l'agilité, la combativité et l'audace de l'animal, ce surnom a fait du fennec un symbole populaire de fierté algérienne, porté lors des plus grandes campagnes internationales.",
    },
    {
      id: "moderne",
      category: "Arts & design",
      title: "Du timbre au logo",
      body: "Le fennec orne timbres, logos et mascottes en Algérie. Sa silhouette à oreilles démesurées est immédiatement reconnaissable, et les illustrateurs contemporains s'en emparent pour célébrer la faune saharienne : entre patrimoine naturel et identité visuelle nationale.",
    },
  ],
  closing:
    "Du conte au stade, de la roche gravée au timbre, le fennec traverse la culture algérienne comme un fil discret mais tenace — l'empreinte vive du désert.",
};

/* ──────────────────────────────── GETTERS ──────────────────────────────── */

export async function getAnatomyData(): Promise<AnatomyData> {
  await delay(420);
  return ANATOMY;
}

export async function getBehaviorData(): Promise<BehaviorData> {
  await delay(420);
  return BEHAVIOR;
}

export async function getRegions(): Promise<Region[]> {
  await delay(420);
  return REGIONS;
}

export async function getRegion(id: string): Promise<Region | null> {
  await delay(420);
  return REGIONS.find((r) => r.id === id) ?? null;
}

export async function getConservationData(): Promise<ConservationData> {
  await delay(420);
  return CONSERVATION;
}

export async function getCultureData(): Promise<CultureData> {
  await delay(420);
  return CULTURE;
}
