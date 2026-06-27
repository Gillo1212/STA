// client/src/data/sampleData.js
// Données de démonstration centralisées (front-only, en attendant l'API).
// Importées par HomePage, BlogPage, PostDetailPage, CategoriesPage…

export const categories = [
  {
    _id: '3', name: 'Culture', slug: 'culture', type: 'culture', count: 15,
    description: 'Traditions, patrimoine et art de vivre sénégalais.',
    image: '/images/cat-culture.jpg',
  },
  {
    _id: '5', name: 'Aventure', slug: 'aventure', type: 'nature', count: 12,
    description: 'Nature, grands espaces et escapades hors des sentiers battus.',
    image: '/images/cat-nature.jpg',
  },
  {
    _id: '4', name: 'Gastronomie', slug: 'gastronomie', type: 'gastronomie', count: 8,
    description: 'Saveurs, recettes et tables incontournables du Sénégal.',
    image: '/images/cat-gastronomie.jpg',
  },
  {
    _id: '7', name: 'Artisanat', slug: 'artisanat', type: 'artisanat', count: 9,
    description: 'Savoir-faire, créateurs et objets faits main.',
    image: '/images/cat-artisanat.jpg',
  },
];

export const featuredPost = {
  _id: '1',
  title: 'La renaissance du tourisme durable au Sénégal',
  slug: 'tourisme-durable-senegal',
  excerpt:
    "Découvrez comment les innovations numériques permettent de préserver l'authenticité culturelle tout en offrant des expériences immersives aux voyageurs.",
  coverImage: '/images/blog-tourisme-durable.jpg',
  author: { _id: '1', name: 'Mariama Diop', avatar: 'https://randomuser.me/api/portraits/women/65.jpg', bio: "Passionnée de tourisme durable et d'innovation sociale. Guide locale et entrepreneure tech." },
  categories: [
    { _id: '1', name: 'Écotourisme', slug: 'ecotourisme', type: 'nature' },
    { _id: '2', name: 'Innovation', slug: 'innovation', type: 'culture' },
  ],
  tags: ['tourisme durable', 'innovation', 'communautés locales', 'technologie'],
  createdAt: '2025-07-15T00:00:00.000Z',
  updatedAt: '2025-07-16T00:00:00.000Z',
  readingTime: 7,
  viewCount: 842,
  commentCount: 24,
};

export const posts = [
  featuredPost,
  {
    _id: '2', title: '5 traditions sénégalaises méconnues à découvrir',
    slug: 'traditions-senegalaises-meconnues',
    excerpt: "Au-delà de la teranga, le Sénégal regorge de traditions culturelles fascinantes qui offrent un aperçu authentique de la vie locale.",
    coverImage: '/images/blog-traditions.jpg',
    author: { _id: '2', name: 'Amadou Sow', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    categories: [{ _id: '3', name: 'Culture', slug: 'culture', type: 'culture' }],
    tags: ['traditions', 'culture', 'teranga'],
    createdAt: '2025-07-10T00:00:00.000Z', readingTime: 5, viewCount: 621, commentCount: 15,
  },
  {
    _id: '3', title: 'La gastronomie sénégalaise expliquée',
    slug: 'gastronomie-senegalaise',
    excerpt: "Le Sénégal est reconnu pour sa richesse culinaire qui mêle influences africaines, arabes et européennes.",
    coverImage: '/images/blog-gastronomie.jpg',
    author: { _id: '3', name: 'Fatou Ndiaye', avatar: 'https://randomuser.me/api/portraits/women/22.jpg' },
    categories: [{ _id: '4', name: 'Gastronomie', slug: 'gastronomie', type: 'gastronomie' }],
    tags: ['cuisine', 'thieboudienne', 'saveurs'],
    createdAt: '2025-07-02T00:00:00.000Z', readingTime: 6, viewCount: 547, commentCount: 19,
  },
  {
    _id: '4', title: 'Explorer le Sine-Saloum : itinéraire de 3 jours',
    slug: 'explorer-sine-saloum',
    excerpt: "Entre mangroves, îles isolées et villages de pêcheurs, le delta du Sine-Saloum offre une échappée nature exceptionnelle.",
    coverImage: '/images/blog-sine-saloum.jpg',
    author: { _id: '4', name: 'Ibrahima Diallo', avatar: 'https://randomuser.me/api/portraits/men/75.jpg' },
    categories: [{ _id: '5', name: 'Aventure', slug: 'aventure', type: 'nature' }],
    tags: ['aventure', 'nature', 'mangrove'],
    createdAt: '2025-06-25T00:00:00.000Z', readingTime: 8, viewCount: 430, commentCount: 12,
  },
  {
    _id: '5', title: 'De touriste à locale : ma transformation personnelle',
    slug: 'touriste-a-locale',
    excerpt: "Récit d'une voyageuse qui partage comment sa connexion avec les communautés locales a changé sa perception du voyage.",
    coverImage: '/images/blog-temoignage.jpg',
    author: { _id: '5', name: 'Sophie Martin', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
    categories: [{ _id: '6', name: 'Témoignage', slug: 'temoignage', type: 'culture' }],
    tags: ['témoignage', 'voyage', 'rencontres'],
    createdAt: '2025-06-18T00:00:00.000Z', readingTime: 5, viewCount: 389, commentCount: 21,
  },
  {
    _id: '6', title: "L'artisanat sénégalais : entre tradition et innovation",
    slug: 'artisanat-senegalais',
    excerpt: "Comment les artisans sénégalais préservent leurs traditions tout en embrassant l'innovation pour le marché mondial.",
    coverImage: '/images/blog-artisanat.jpg',
    author: { _id: '6', name: 'Moussa Gueye', avatar: 'https://randomuser.me/api/portraits/men/52.jpg' },
    categories: [{ _id: '7', name: 'Artisanat', slug: 'artisanat', type: 'artisanat' }],
    tags: ['artisanat', 'créateurs', 'fait main'],
    createdAt: '2025-06-05T00:00:00.000Z', readingTime: 4, viewCount: 312, commentCount: 9,
  },
  {
    _id: '7', title: 'Les meilleurs spots de surf au Sénégal',
    slug: 'spots-surf-senegal',
    excerpt: "Des plages de Dakar aux côtes sauvages de la Casamance, découvrez les meilleurs endroits pour surfer au Sénégal.",
    coverImage: '/images/blog-surf.jpg',
    author: { _id: '7', name: 'Pierre Durand', avatar: 'https://randomuser.me/api/portraits/men/41.jpg' },
    categories: [{ _id: '8', name: 'Sport', slug: 'sport', type: 'nature' }],
    tags: ['surf', 'océan', 'sport'],
    createdAt: '2025-05-29T00:00:00.000Z', readingTime: 6, viewCount: 267, commentCount: 14,
  },
];

const RICH_CONTENT = `
  <p>Le Sénégal, avec ses paysages variés allant des plages dorées aux savanes sauvages, a toujours été une destination prisée des voyageurs en quête d'authenticité. Cependant, comme dans de nombreux pays, le tourisme de masse a souvent laissé les communautés locales en marge des bénéfices économiques tout en impactant négativement l'environnement.</p>
  <h2>L'émergence d'un nouveau modèle touristique</h2>
  <p>Aujourd'hui, une transformation profonde est en cours dans le secteur touristique sénégalais. À la croisée de la tradition et de l'innovation numérique, un nouveau modèle émerge : le tourisme collaboratif facilité par la technologie.</p>
  <p>Ce modèle repose sur plusieurs principes fondamentaux :</p>
  <ul>
    <li><strong>Connexion directe</strong> entre voyageurs et communautés locales</li>
    <li><strong>Partage équitable</strong> des retombées économiques</li>
    <li><strong>Préservation active</strong> du patrimoine culturel et naturel</li>
    <li><strong>Expériences authentiques</strong> et personnalisées</li>
  </ul>
  <h2>La technologie au service de l'authenticité</h2>
  <p>Paradoxalement, c'est grâce aux avancées technologiques que ce retour à l'authenticité devient possible à grande échelle. Les plateformes numériques permettent désormais aux guides locaux, artisans, et petites structures d'hébergement de se connecter directement avec les voyageurs du monde entier.</p>
  <h3>Applications mobiles communautaires</h3>
  <p>Des applications permettant aux habitants de devenir guides-entrepreneurs, de créer leurs propres expériences touristiques et de les commercialiser directement.</p>
  <h3>Paiements mobiles inclusifs</h3>
  <p>Systèmes permettant aux acteurs locaux sans compte bancaire traditionnel de recevoir des paiements via les services financiers mobiles très répandus au Sénégal.</p>
  <blockquote>« Le vrai voyage commence là où s'arrêtent les guides touristiques : dans la rencontre. »</blockquote>
`;

const sampleComments = [
  {
    _id: '1', user: { _id: '2', name: 'Thomas Klein', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    content: "Article très inspirant ! J'ai visité le Sénégal l'année dernière et j'ai pu constater cette évolution du tourisme. Les expériences avec les guides locaux ont été les moments forts de mon voyage.",
    createdAt: '2025-07-16T00:00:00.000Z',
  },
  {
    _id: '2', user: { _id: '3', name: 'Fatou Ndiaye', avatar: 'https://randomuser.me/api/portraits/women/22.jpg' },
    content: "En tant que Sénégalaise de la diaspora, je suis ravie de voir ce type d'initiative qui valorise notre culture tout en créant des opportunités économiques pour nos communautés.",
    createdAt: '2025-07-17T00:00:00.000Z',
  },
];

/* --------------------------- Sélecteurs --------------------------- */

export const getFeaturedPost = () => featuredPost;

export const getRecentPosts = (limit = 6) =>
  [...posts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, limit);

export const getPostBySlug = (slug) => {
  const post = posts.find((p) => p.slug === slug) || featuredPost;
  return { ...post, content: post.content || RICH_CONTENT, comments: sampleComments };
};

export const getRelatedPosts = (slug, limit = 3) =>
  posts.filter((p) => p.slug !== slug).slice(0, limit);

export const getPostsByCategory = (categorySlug) =>
  categorySlug
    ? posts.filter((p) => p.categories?.some((c) => c.slug === categorySlug))
    : posts;

export const searchPosts = (term) => {
  if (!term) return posts;
  const q = term.toLowerCase();
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags?.some((t) => t.toLowerCase().includes(q))
  );
};
