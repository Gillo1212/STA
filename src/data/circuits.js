// client/src/data/circuits.js
// Circuits touristiques = séjours multi-jours combinant plusieurs régions et expériences.
// Front-only (en attendant l'API). Modèle proche d'Experience mais avec un itinéraire jour/jour.

const guides = {
  awa: { _id: 'g1', name: 'Awa Diédhiou', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', rating: 4.9, reviewCount: 87 },
  ousmane: { _id: 'g4', name: 'Ousmane Faye', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', rating: 4.9, reviewCount: 96 },
  cheikh: { _id: 'g2', name: 'Cheikh Mbaye', avatar: 'https://randomuser.me/api/portraits/men/64.jpg', rating: 4.8, reviewCount: 142 },
};

export const circuits = [
  {
    _id: 'c1',
    title: 'Grand Tour du Sénégal - 8 jours',
    slug: 'grand-tour-senegal-8-jours',
    excerpt: "De Dakar à la Casamance en passant par le Sine-Saloum : l'essentiel du Sénégal en une boucle.",
    description: "Un itinéraire complet pour découvrir la diversité du Sénégal : l'effervescence de Dakar et la mémoire de Gorée, les mangroves du delta du Saloum, puis la luxuriante Casamance et ses villages diolas. Transport, hébergements et guide local inclus - il ne vous reste qu'à vivre l'aventure.",
    regions: ['dakar', 'sine-saloum', 'casamance'],
    regionLabel: 'Dakar · Sine-Saloum · Casamance',
    durationDays: 8,
    nights: 7,
    price: 485000,
    groupSize: 12,
    difficulty: 'Modéré',
    rating: 4.9,
    reviewCount: 34,
    featured: true,
    coverImage: '/images/circuit-grand-tour-1.jpg',
    images: [
      '/images/circuit-grand-tour-1.jpg',
      '/images/circuit-grand-tour-2.jpg',
      '/images/circuit-grand-tour-3.jpg',
    ],
    highlights: ['Île de Gorée & Dakar', 'Pirogue dans le delta du Saloum', 'Villages diolas de Casamance', 'Plages sauvages du Cap Skirring'],
    itinerary: [
      { day: 1, title: 'Arrivée à Dakar', region: 'Dakar', desc: 'Accueil à l\'aéroport, installation et dîner de bienvenue.', meals: ['Dîner'], night: 'Hôtel à Dakar' },
      { day: 2, title: 'Dakar & Gorée', region: 'Dakar', desc: 'Visite de la ville et traversée vers l\'île de Gorée avec un historien.', meals: ['Petit-déjeuner'], night: 'Hôtel à Dakar' },
      { day: 3, title: 'Route vers le Sine-Saloum', region: 'Sine-Saloum', desc: 'Départ vers le delta, après-midi libre au bord de l\'eau.', meals: ['Petit-déjeuner', 'Dîner'], night: 'Campement à Ndangane' },
      { day: 4, title: 'Delta en pirogue', region: 'Sine-Saloum', desc: 'Journée pirogue : mangroves, îles aux coquillages, oiseaux.', meals: ['Petit-déjeuner', 'Déjeuner'], night: 'Campement à Ndangane' },
      { day: 5, title: 'Cap vers la Casamance', region: 'Casamance', desc: 'Trajet vers le sud, traversée des paysages changeants.', meals: ['Petit-déjeuner', 'Dîner'], night: 'Lodge à Oussouye' },
      { day: 6, title: 'Villages diolas & bolongs', region: 'Casamance', desc: 'Rencontre avec les communautés, forêts sacrées et navigation.', meals: ['Petit-déjeuner', 'Déjeuner'], night: 'Lodge à Oussouye' },
      { day: 7, title: 'Cap Skirring', region: 'Casamance', desc: 'Détente sur les plages, baignade et farniente.', meals: ['Petit-déjeuner'], night: 'Hôtel au Cap Skirring' },
      { day: 8, title: 'Retour & départ', region: 'Casamance', desc: 'Vol intérieur ou route vers Dakar, fin du circuit.', meals: ['Petit-déjeuner'], night: null },
    ],
    includes: ['Guide francophone', 'Transport privé', '7 nuits d\'hébergement', 'Repas mentionnés', 'Activités du programme'],
    notIncluded: ['Vols internationaux', 'Boissons', 'Dépenses personnelles', 'Pourboires'],
    departures: ['2026-07-05', '2026-07-19', '2026-08-02', '2026-08-16'],
    guide: guides.cheikh,
  },
  {
    _id: 'c2',
    title: 'Échappée Casamance - 5 jours',
    slug: 'echappee-casamance-5-jours',
    excerpt: "Au cœur du sud verdoyant : villages diolas, bolongs en pirogue et plages du Cap Skirring.",
    description: "Une immersion dans la région la plus authentique du Sénégal. Loin du tourisme de masse, partez à la rencontre des communautés diolas, naviguez dans les bolongs et terminez par les plages sauvages du Cap Skirring. Un rythme doux, au plus près des habitants.",
    regions: ['casamance'],
    regionLabel: 'Casamance',
    durationDays: 5,
    nights: 4,
    price: 295000,
    groupSize: 10,
    difficulty: 'Facile',
    rating: 4.9,
    reviewCount: 28,
    featured: true,
    coverImage: '/images/circuit-casamance-1.jpg',
    images: [
      '/images/circuit-casamance-1.jpg',
      '/images/circuit-casamance-2.jpg',
      '/images/circuit-casamance-3.jpg',
    ],
    highlights: ['Bolongs en pirogue', 'Forêts sacrées diolas', 'Repas chez l\'habitant', 'Plages du Cap Skirring'],
    itinerary: [
      { day: 1, title: 'Arrivée en Casamance', region: 'Casamance', desc: 'Accueil et installation à Oussouye, dîner local.', meals: ['Dîner'], night: 'Lodge à Oussouye' },
      { day: 2, title: 'Bolongs en pirogue', region: 'Casamance', desc: 'Navigation dans les mangroves et déjeuner au village.', meals: ['Petit-déjeuner', 'Déjeuner'], night: 'Lodge à Oussouye' },
      { day: 3, title: 'Villages & traditions', region: 'Casamance', desc: 'Rencontre avec les communautés, forêts sacrées.', meals: ['Petit-déjeuner'], night: 'Lodge à Oussouye' },
      { day: 4, title: 'Cap Skirring', region: 'Casamance', desc: 'Plages sauvages, baignade et détente.', meals: ['Petit-déjeuner'], night: 'Hôtel au Cap Skirring' },
      { day: 5, title: 'Retour', region: 'Casamance', desc: 'Temps libre puis route vers l\'aéroport.', meals: ['Petit-déjeuner'], night: null },
    ],
    includes: ['Guide local diola', 'Transferts', '4 nuits d\'hébergement', 'Repas mentionnés', 'Pirogue & activités'],
    notIncluded: ['Transport vers la Casamance', 'Boissons', 'Dépenses personnelles'],
    departures: ['2026-07-08', '2026-07-22', '2026-08-05', '2026-08-19'],
    guide: guides.awa,
  },
  {
    _id: 'c3',
    title: 'Delta du Saloum & Lac Rose - 3 jours',
    slug: 'delta-saloum-lac-rose-3-jours',
    excerpt: "Week-end nature : mangroves du Saloum, îles aux coquillages et eaux roses du lac Retba.",
    description: "Une escapade courte mais intense au plus près de la nature sénégalaise. Naviguez dans le delta classé à l'UNESCO, dormez au bord de l'eau, puis découvrez le célèbre Lac Rose et le travail du sel. Idéal pour une extension de séjour ou un week-end prolongé.",
    regions: ['sine-saloum', 'lac-rose'],
    regionLabel: 'Sine-Saloum · Lac Rose',
    durationDays: 3,
    nights: 2,
    price: 165000,
    groupSize: 12,
    difficulty: 'Facile',
    rating: 4.8,
    reviewCount: 41,
    featured: true,
    coverImage: '/images/circuit-saloum-lac-rose-1.jpg',
    images: [
      '/images/circuit-saloum-lac-rose-1.jpg',
      '/images/circuit-saloum-lac-rose-2.jpg',
      '/images/circuit-saloum-lac-rose-3.jpg',
    ],
    highlights: ['Pirogue dans le delta', 'Îles aux coquillages', 'Récolte du sel au Lac Rose', 'Couchers de soleil sur l\'eau'],
    itinerary: [
      { day: 1, title: 'Cap sur le Saloum', region: 'Sine-Saloum', desc: 'Route vers le delta, après-midi pirogue au coucher du soleil.', meals: ['Dîner'], night: 'Campement à Ndangane' },
      { day: 2, title: 'Delta & îles', region: 'Sine-Saloum', desc: 'Journée complète : mangroves, oiseaux, déjeuner sur une plage déserte.', meals: ['Petit-déjeuner', 'Déjeuner'], night: 'Campement à Ndangane' },
      { day: 3, title: 'Lac Rose & retour', region: 'Lac Rose', desc: 'Visite du lac Retba et de la récolte du sel, retour à Dakar.', meals: ['Petit-déjeuner'], night: null },
    ],
    includes: ['Guide local', 'Transport', '2 nuits d\'hébergement', 'Repas mentionnés', 'Pirogue & activités'],
    notIncluded: ['Boissons', 'Dépenses personnelles', 'Pourboires'],
    departures: ['2026-07-04', '2026-07-11', '2026-07-18', '2026-07-25'],
    guide: guides.ousmane,
  },
];

/* --------------------------- Sélecteurs --------------------------- */

export const getFeaturedCircuits = (limit = 3) =>
  circuits.filter((c) => c.featured).slice(0, limit);

export const getCircuitBySlug = (slug) =>
  circuits.find((c) => c.slug === slug) || null;

export const getRelatedCircuits = (slug, limit = 2) =>
  circuits.filter((c) => c.slug !== slug).slice(0, limit);
