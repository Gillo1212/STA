// client/src/data/experiences.js
// Données de démonstration du CŒUR DE PLATEFORME : le catalogue d'expériences.
// Front-only, en attendant l'API (modèle Experience / Booking côté serveur).
// Modèle aligné sur RESTE-A-FAIRE.md § 0 : titre, description, région/géolocalisation,
// catégorie, durée, prix, capacité, médias, guide propriétaire, disponibilités, note.

// Régions touristiques du Sénégal (sert aux filtres et à la future carte).
export const regions = [
  { _id: 'dakar', name: 'Dakar', slug: 'dakar', description: 'Capitale vibrante, île de Gorée, marchés et art urbain.' },
  { _id: 'casamance', name: 'Casamance', slug: 'casamance', description: 'Forêts luxuriantes, villages diolas et plages sauvages au sud.' },
  { _id: 'sine-saloum', name: 'Sine-Saloum', slug: 'sine-saloum', description: 'Delta de mangroves, îles et villages de pêcheurs.' },
  { _id: 'saint-louis', name: 'Saint-Louis', slug: 'saint-louis', description: 'Ville coloniale classée UNESCO et parc aux oiseaux.' },
  { _id: 'lac-rose', name: 'Lac Rose', slug: 'lac-rose', description: 'Lac Retba aux eaux roses et récolte du sel.' },
];

// Catégories d'expériences. Le champ `type` réutilise la palette de badges existante
// (culture | nature | gastronomie | artisanat) pour la cohérence visuelle.
export const experienceCategories = [
  { _id: 'ec1', name: 'Culture & patrimoine', slug: 'culture-patrimoine', type: 'culture' },
  { _id: 'ec2', name: 'Nature & aventure', slug: 'nature-aventure', type: 'nature' },
  { _id: 'ec3', name: 'Gastronomie', slug: 'gastronomie', type: 'gastronomie' },
  { _id: 'ec4', name: 'Artisanat & savoir-faire', slug: 'artisanat', type: 'artisanat' },
];

// Guides-entrepreneurs locaux (propriétaires des expériences).
const guides = {
  awa: { _id: 'g1', name: 'Awa Diédhiou', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', region: 'Casamance', languages: ['Français', 'Diola', 'Anglais'], rating: 4.9, reviewCount: 87, bio: "Native d'Oussouye, je fais découvrir la Casamance authentique depuis 8 ans : forêts sacrées, bolongs et hospitalité diola." },
  cheikh: { _id: 'g2', name: 'Cheikh Mbaye', avatar: 'https://randomuser.me/api/portraits/men/64.jpg', region: 'Dakar', languages: ['Français', 'Wolof', 'Anglais'], rating: 4.8, reviewCount: 142, bio: "Historien de formation, passionné par Gorée et la mémoire de Dakar. Je transforme chaque visite en récit vivant." },
  fatou: { _id: 'g3', name: 'Fatou Sarr', avatar: 'https://randomuser.me/api/portraits/women/22.jpg', region: 'Dakar', languages: ['Français', 'Wolof'], rating: 5.0, reviewCount: 53, bio: "Cuisinière et cheffe à domicile. Ma cuisine, c'est la teranga dans l'assiette : thiéboudienne, yassa, marchés et secrets de famille." },
  ousmane: { _id: 'g4', name: 'Ousmane Faye', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', region: 'Sine-Saloum', languages: ['Français', 'Sérère', 'Wolof'], rating: 4.9, reviewCount: 96, bio: "Pêcheur et piroguier dans le delta du Saloum. Mangroves, oiseaux et îles isolées n'ont aucun secret pour moi." },
  mariama: { _id: 'g5', name: 'Mariama Ndoye', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', region: 'Saint-Louis', languages: ['Français', 'Wolof', 'Anglais'], rating: 4.7, reviewCount: 64, bio: "Guide à Saint-Louis, ville de mon enfance. Architecture coloniale, calèches et oiseaux du Djoudj." },
  pape: { _id: 'g6', name: 'Pape Sène', avatar: 'https://randomuser.me/api/portraits/men/52.jpg', region: 'Lac Rose', languages: ['Français', 'Wolof'], rating: 4.8, reviewCount: 71, bio: "Récolteur de sel au Lac Rose. Je partage le quotidien des travailleurs du lac et les couleurs uniques du Retba." },
};

export const experiences = [
  {
    _id: 'e1',
    title: 'Immersion dans les bolongs de Casamance en pirogue',
    slug: 'bolongs-casamance-pirogue',
    excerpt: "Naviguez au cœur des mangroves, visitez un village diola et partagez un repas chez l'habitant.",
    description: "Embarquez à l'aube pour une navigation paisible dans les bolongs (bras de mer) de Basse-Casamance. Au fil de l'eau, observez la faune des mangroves, accostez dans un village diola où l'on vous expliquera l'organisation traditionnelle et les forêts sacrées, puis partagez un déjeuner préparé par les femmes du village. Une journée hors du temps, loin du tourisme de masse.",
    region: 'casamance',
    location: { region: 'Casamance', place: 'Oussouye', lat: 12.485, lng: -16.547 },
    category: experienceCategories[1],
    duration: 6,
    price: 28000,
    capacity: 8,
    rating: 4.9,
    reviewCount: 41,
    featured: true,
    languages: ['Français', 'Diola', 'Anglais'],
    includes: ['Guide local', 'Pirogue & gilets', 'Déjeuner chez l\'habitant', 'Eau minérale'],
    program: [
      { time: '07:00', title: 'Départ en pirogue', desc: "Embarquement au ponton d'Oussouye au lever du soleil." },
      { time: '08:30', title: 'Mangroves & oiseaux', desc: 'Navigation dans les bolongs, observation de la faune.' },
      { time: '10:30', title: 'Village diola', desc: "Visite guidée, rencontre avec les habitants, forêt sacrée." },
      { time: '13:00', title: 'Déjeuner traditionnel', desc: 'Repas préparé par les femmes du village.' },
      { time: '15:00', title: 'Retour', desc: 'Navigation retour, fin de l\'expérience.' },
    ],
    images: [
      '/images/exp-casamance-bolongs-1.jpg',
      '/images/exp-casamance-bolongs-2.jpg',
      '/images/exp-casamance-bolongs-3.jpg',
    ],
    coverImage: '/images/exp-casamance-bolongs-1.jpg',
    guide: guides.awa,
    availability: ['2026-07-04', '2026-07-08', '2026-07-12', '2026-07-19'],
  },
  {
    _id: 'e2',
    title: "Gorée intime : mémoire et récits avec un historien",
    slug: 'goree-memoire-historien',
    excerpt: "Traversée vers l'île de Gorée et visite de la Maison des Esclaves loin des sentiers battus.",
    description: "Accompagné d'un historien sénégalais, embarquez pour l'île de Gorée et parcourez ses ruelles chargées d'histoire. Visite approfondie de la Maison des Esclaves, du castel et des galeries d'art, avec un éclairage humain et nuancé sur la mémoire de la traite. Temps libre pour flâner et déjeuner face à l'océan.",
    region: 'dakar',
    location: { region: 'Dakar', place: 'Île de Gorée', lat: 14.667, lng: -17.398 },
    category: experienceCategories[0],
    duration: 4,
    price: 18000,
    capacity: 12,
    rating: 4.8,
    reviewCount: 58,
    featured: true,
    languages: ['Français', 'Wolof', 'Anglais'],
    includes: ['Guide historien', 'Billet de chaloupe A/R', 'Entrées des sites'],
    program: [
      { time: '09:00', title: 'Embarquement', desc: 'Rendez-vous à l\'embarcadère de Dakar.' },
      { time: '09:30', title: 'Traversée', desc: '20 min de chaloupe vers Gorée.' },
      { time: '10:00', title: 'Maison des Esclaves', desc: 'Visite commentée et temps de recueillement.' },
      { time: '11:30', title: 'Ruelles & castel', desc: 'Architecture coloniale, panorama, galeries.' },
      { time: '13:00', title: 'Retour libre', desc: 'Déjeuner libre puis retour selon les chaloupes.' },
    ],
    images: [
      '/images/exp-goree-1.jpg',
      '/images/exp-goree-2.jpg',
      '/images/exp-goree-3.jpg',
    ],
    coverImage: '/images/exp-goree-1.jpg',
    guide: guides.cheikh,
    availability: ['2026-07-02', '2026-07-05', '2026-07-09', '2026-07-15'],
  },
  {
    _id: 'e3',
    title: 'Atelier thiéboudienne : cuisiner le plat national',
    slug: 'atelier-thieboudienne-dakar',
    excerpt: "Marché, achats et préparation du thiéboudienne avec une cheffe dakaroise, puis dégustation.",
    description: "Suivez Fatou au marché pour choisir poisson, légumes et épices, puis cuisinez ensemble le thiéboudienne, plat emblématique du Sénégal. Vous repartez avec la recette, les bons gestes et le ventre plein. Convivialité garantie, en petit groupe, dans une maison familiale de Dakar.",
    region: 'dakar',
    location: { region: 'Dakar', place: 'Médina, Dakar', lat: 14.679, lng: -17.452 },
    category: experienceCategories[2],
    duration: 5,
    price: 22000,
    capacity: 6,
    rating: 5.0,
    reviewCount: 33,
    featured: true,
    languages: ['Français', 'Wolof'],
    includes: ['Cheffe à domicile', 'Achats au marché', 'Repas complet', 'Fiche recette'],
    program: [
      { time: '10:00', title: 'Marché de la Médina', desc: 'Choix des produits frais et des épices.' },
      { time: '11:30', title: 'Préparation', desc: 'Découpe, marinade et cuisson pas à pas.' },
      { time: '13:30', title: 'Dégustation', desc: 'On partage le plat autour de la table.' },
      { time: '14:30', title: 'Échanges', desc: 'Astuces, variantes régionales, questions.' },
    ],
    images: [
      '/images/exp-thieboudienne-1.jpg',
      '/images/exp-thieboudienne-2.jpg',
      '/images/exp-thieboudienne-3.jpg',
    ],
    coverImage: '/images/exp-thieboudienne-1.jpg',
    guide: guides.fatou,
    availability: ['2026-07-03', '2026-07-07', '2026-07-10', '2026-07-14'],
  },
  {
    _id: 'e4',
    title: 'Delta du Saloum : îles, mangroves et coquillages',
    slug: 'delta-saloum-iles-mangroves',
    excerpt: "Journée en pirogue dans le delta du Sine-Saloum : îles aux coquillages, oiseaux et pêcheurs.",
    description: "Naviguez avec Ousmane à travers le labyrinthe de bolongs du delta du Saloum, classé au patrimoine mondial. Accostage sur les célèbres îles aux coquillages, observation des colonies d'oiseaux, rencontre avec les pêcheurs et déjeuner de fruits de mer sur une plage déserte.",
    region: 'sine-saloum',
    location: { region: 'Sine-Saloum', place: 'Ndangane', lat: 14.107, lng: -16.748 },
    category: experienceCategories[1],
    duration: 7,
    price: 32000,
    capacity: 10,
    rating: 4.9,
    reviewCount: 47,
    featured: false,
    languages: ['Français', 'Sérère', 'Wolof'],
    includes: ['Piroguier-guide', 'Pirogue & gilets', 'Déjeuner fruits de mer', 'Eau'],
    program: [
      { time: '08:00', title: 'Départ de Ndangane', desc: 'Briefing et embarquement.' },
      { time: '09:30', title: 'Île aux coquillages', desc: 'Visite des amas coquilliers et baobabs.' },
      { time: '11:00', title: 'Réserve d\'oiseaux', desc: 'Observation des colonies (pélicans, flamants).' },
      { time: '13:00', title: 'Déjeuner sur la plage', desc: 'Grillade de poisson face à la mer.' },
      { time: '15:30', title: 'Retour', desc: 'Navigation retour au coucher du soleil.' },
    ],
    images: [
      '/images/exp-saloum-1.jpg',
      '/images/exp-saloum-2.jpg',
      '/images/exp-saloum-3.jpg',
    ],
    coverImage: '/images/exp-saloum-1.jpg',
    guide: guides.ousmane,
    availability: ['2026-07-06', '2026-07-11', '2026-07-18', '2026-07-25'],
  },
  {
    _id: 'e5',
    title: 'Saint-Louis en calèche : la cité coloniale classée UNESCO',
    slug: 'saint-louis-caleche-unesco',
    excerpt: "Tour en calèche de l'île de Saint-Louis, son pont Faidherbe et son quartier des pêcheurs.",
    description: "Découvrez l'ancienne capitale de l'AOF au rythme de la calèche. Maisons à balcons, pont Faidherbe, marché et quartier de pêcheurs de Guet Ndar : Mariama vous raconte l'histoire et la vie quotidienne de cette ville inscrite au patrimoine mondial de l'UNESCO.",
    region: 'saint-louis',
    location: { region: 'Saint-Louis', place: 'Île de Saint-Louis', lat: 16.027, lng: -16.500 },
    category: experienceCategories[0],
    duration: 3,
    price: 15000,
    capacity: 6,
    rating: 4.7,
    reviewCount: 29,
    featured: false,
    languages: ['Français', 'Wolof', 'Anglais'],
    includes: ['Guide local', 'Calèche', 'Visite du marché'],
    program: [
      { time: '16:00', title: 'Départ', desc: 'Rendez-vous Place Faidherbe.' },
      { time: '16:30', title: 'Île historique', desc: 'Architecture coloniale et anecdotes.' },
      { time: '17:30', title: 'Guet Ndar', desc: 'Quartier des pêcheurs et bord de mer.' },
      { time: '18:30', title: 'Coucher de soleil', desc: 'Panorama depuis le pont Faidherbe.' },
    ],
    images: [
      '/images/exp-saint-louis-1.jpg',
      '/images/exp-saint-louis-2.jpg',
      '/images/exp-saint-louis-3.jpg',
    ],
    coverImage: '/images/exp-saint-louis-1.jpg',
    guide: guides.mariama,
    availability: ['2026-07-04', '2026-07-08', '2026-07-13', '2026-07-20'],
  },
  {
    _id: 'e6',
    title: 'Lac Rose : récolte du sel et villages peuls',
    slug: 'lac-rose-recolte-sel',
    excerpt: "Comprenez la récolte du sel aux côtés des travailleurs et admirez les eaux roses du Retba.",
    description: "Au bord du lac Retba aux eaux roses, Pape vous initie au travail du sel : récolte à la main, protection au beurre de karité, tas de sel scintillants. Rencontre avec les travailleurs venus de toute la sous-région, puis balade vers les dunes et l'océan tout proche.",
    region: 'lac-rose',
    location: { region: 'Lac Rose', place: 'Lac Retba', lat: 14.838, lng: -17.235 },
    category: experienceCategories[3],
    duration: 3,
    price: 12000,
    capacity: 8,
    rating: 4.8,
    reviewCount: 38,
    featured: false,
    languages: ['Français', 'Wolof'],
    includes: ['Guide local', 'Tour du lac', 'Démonstration de récolte'],
    program: [
      { time: '09:00', title: 'Accueil au lac', desc: 'Présentation du site et de son écosystème.' },
      { time: '09:45', title: 'Récolte du sel', desc: 'Démonstration et échange avec les travailleurs.' },
      { time: '11:00', title: 'Dunes & océan', desc: 'Balade jusqu\'à la langue de Barbarie.' },
      { time: '12:00', title: 'Fin', desc: 'Retour au point de départ.' },
    ],
    images: [
      '/images/exp-lac-rose-1.jpg',
      '/images/exp-lac-rose-2.jpg',
    ],
    coverImage: '/images/exp-lac-rose-1.jpg',
    guide: guides.pape,
    availability: ['2026-07-02', '2026-07-06', '2026-07-12', '2026-07-16'],
  },
];

/* --------------------------- Sélecteurs --------------------------- */

export const getFeaturedExperiences = (limit = 3) =>
  experiences.filter((e) => e.featured).slice(0, limit);

export const getExperienceBySlug = (slug) =>
  experiences.find((e) => e.slug === slug) || null;

export const getRelatedExperiences = (slug, limit = 3) => {
  const current = getExperienceBySlug(slug);
  if (!current) return experiences.slice(0, limit);
  // Priorité aux mêmes région/catégorie, complété par les autres.
  const sameContext = experiences.filter(
    (e) => e.slug !== slug && (e.region === current.region || e.category._id === current.category._id),
  );
  const others = experiences.filter((e) => e.slug !== slug && !sameContext.includes(e));
  return [...sameContext, ...others].slice(0, limit);
};
