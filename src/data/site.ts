export const site = {
  name: 'SmartVision Congo',
  url: 'https://smartvision.cg',
  description: "Agence de communication 360° et de transformation digitale à Brazzaville : conseil, événementiel, audiovisuel, création graphique, logiciel, presse et réseaux sociaux.",
  email: 'contact@smartvision.cg',
  phone: '(+242) 06 710 15 15',
  tel: '+242067101515',
  address: '93, avenue Gallieni, Mpila, Brazzaville',
  socials: [
    ['Facebook', 'https://www.facebook.com/smartvisioncongo'],
    ['Instagram', 'https://www.instagram.com/smart_vision_cg/'],
    ['LinkedIn', 'https://www.linkedin.com/company/smart-vision-congo/'],
    ['YouTube', 'https://www.youtube.com/@Smart_Vision_cg'],
  ],
  nav: [
    ['/a-propos.html', "L'agence"],
    ['/services.html', 'Services'],
    ['/portfolio.html', 'Portfolio'],
    ['/blog.html', 'Blog'],
    ['/contact.html', 'Contact'],
  ],
};

export const services = [
  { id: 'conseil', name: 'Conseil & accompagnement', short: 'Conseil', text: "Une stratégie de communication claire et cohérente, des messages au choix des canaux médias et hors médias.", image: 'misc/equipe-bureau' },
  { id: 'evenementiel', name: 'Événementiel', short: 'Événementiel', text: "Des rencontres internes aux grands rassemblements, des expériences qui marquent le public et renforcent votre image.", image: 'portfolio/ciar' },
  { id: 'audiovisuel', name: 'Production audiovisuelle', short: 'Audiovisuel', text: "Spots, films institutionnels, témoignages et contenus pour les réseaux, de l'écriture au montage.", image: 'video/ciar-afforestation' },
  { id: 'graphisme', name: 'Création graphique', short: 'Graphisme', text: "Logos, chartes, affiches, brochures, packaging, enseignes 3D et PLV : une image vaut mille mots.", image: 'portfolio/kakemono' },
  { id: 'logiciel', name: 'Software engineering', short: 'Logiciel', text: "Sites web, CRM et applications mobiles sur mesure, quelle que soit la taille de votre entreprise.", image: 'portfolio/soluxad' },
  { id: 'presse', name: 'Relations presse & publiques', short: 'Presse', text: "Des liens durables avec les médias, des supports de presse et une réputation bien gérée.", image: 'video/cese-spot' },
  { id: 'social', name: 'Community management', short: 'Réseaux sociaux', text: "Des contenus créatifs publiés sur vos réseaux, pensés pour votre cible, qui racontent votre marque.", image: 'misc/streamer' },
];

export const method = [
  ['Identification', "Nous analysons votre projet pour comprendre vos besoins, fixer les objectifs et repérer les enjeux clés."],
  ['Analyse', "Nous étudions les aspects techniques, fonctionnels et stratégiques pour concevoir la bonne solution."],
  ['Planification', "Délais, tâches, ressources et calendrier : un plan d'action clair et structuré."],
  ['Exécution', "Votre projet prend vie, avec des standards de qualité et un suivi à chaque étape."],
];

export const stats = [
  [50, 'clients'],
  [9, 'personnes qualifiées'],
  [6, "années d'existence"],
  [15, 'consultants nationaux et internationaux'],
];

type P = { slug: string; name: string; kind: 'Site web' | 'Design'; url?: string };
export const projects: P[] = [
  { slug: 'amc-assurance', name: 'AMC Assurances', kind: 'Site web', url: 'https://amc-assurances.com/' },
  { slug: 'ciar', name: 'Conférence CIAR', kind: 'Design' },
  { slug: 'axiome-capital', name: 'Axiome Capital', kind: 'Site web', url: 'https://axiome-capital.com/' },
  { slug: 'congo-handling', name: 'Congo Handling', kind: 'Design' },
  { slug: 'soluxad', name: 'SoluxAd', kind: 'Site web', url: 'https://soluxad.com/' },
  { slug: 'ajm-enseigne', name: 'Enseigne AJM', kind: 'Design' },
  { slug: 'telema', name: 'Fondation Telema', kind: 'Site web', url: 'https://fondationtelema.cg' },
  { slug: 'kakemono', name: 'Kakémonos', kind: 'Design' },
  { slug: 'bch', name: 'BCH', kind: 'Site web', url: 'https://bcg.cg' },
  { slug: 'police', name: 'Forces de police', kind: 'Design' },
  { slug: 'bms', name: 'BMS', kind: 'Site web', url: 'https://bms.cg' },
  { slug: 'budget', name: 'Ministère du Budget', kind: 'Site web' },
  { slug: 'aconoq', name: 'ACONOQ', kind: 'Site web' },
  { slug: 'startrading-oil', name: 'Star Trading Oil', kind: 'Site web', url: 'https://star-tradingoil.com/' },
  { slug: 'ajm-web', name: 'AJM Trading', kind: 'Site web' },
  { slug: 'polyglotte', name: 'Polyglotte', kind: 'Site web', url: 'https://polyglotte-interpretariat.com/' },
];

export const videos = [
  { img: 'ciar-afforestation', client: 'CIAR', title: "Conférence internationale sur l'afforestation et le reboisement", time: '1:30', yt: '1ZfKsLjgUhg' },
  { img: 'cese-spot', client: 'CESE', title: 'Spot publicitaire', time: '1:04', yt: '8lTyKbKmTEI' },
  { client: 'SICOM', title: 'Témoignage de Bibiane', time: '3:04', file: '/videos/sicom-bibiane.mp4' },
  { client: 'SICOM', title: 'Témoignage de Hugues', time: '3:18', file: '/videos/sicom-hugues.mp4' },
  { client: 'SICOM', title: 'Témoignage de Jean-Claude', time: '3:17', file: '/videos/jean-claude.mp4' },
  { client: 'SICOM', title: 'Témoignage de Joachim Mbanza', time: '3:44', file: '/videos/joachim-mbanza.mp4' },
];

export const clients = [
  ['1', 'ACPE et AJM Trading'], ['2', 'ACONOQ'], ['3', 'APPO'], ['4', 'BGFIBank'], ['5', 'MUCODEC'],
  ['6', 'Canal+'], ['7', 'Crédit du Congo'], ['8', 'CNS Services'], ['9', 'AMC Assurances'],
];

export const team = [
  ["Angelique M'BOLA", 'Directrice', 'angelique-pp'],
  ['Joanna NGOMA', 'Assistante de direction & PMO', 'joanna-pp'],
  ['Sthen BANTOU', 'Chargée administrative, financière & RH', 'sthen'],
  ['Bienvenu KITUTU', 'Responsable pôle développement web & application', 'kitutu-pp'],
  ['Franck IBARA', 'Responsable pôle créa, design & illustration', 'franck-pp'],
  ['Euloge TABALA', 'Développeur web & application', 'euloge-pp'],
  ['Chantie EBARA', 'Community manager', 'chantie-pp'],
  ['Janick BALECKITA', 'Commercial, chef de publicité & chargé de projet', 'janick'],
  ["Christ AMPHA", 'Graphic designer, illustrateur & vidéaste', 'christ'],
];
