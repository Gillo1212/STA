// client/src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import FeaturedPost from '../components/blog/FeaturedPost';
import PostCard from '../components/blog/PostCard';
import { Link } from 'react-router-dom';
import { FaNewspaper, FaChevronRight } from 'react-icons/fa';

/** Normalise une réponse potentielle en tableau en testant plusieurs conventions {data|results|items|payload} */
const toArray = (v) => {
  if (Array.isArray(v)) return v;
  if (Array.isArray(v?.data)) return v.data;
  if (Array.isArray(v?.results)) return v.results;
  if (Array.isArray(v?.items)) return v.items;
  if (Array.isArray(v?.payload)) return v.payload;
  return [];
};

/** Essaie d’extraire un objet “post” d’une réponse qui peut être un objet, un tableau, ou un objet avec data */
const toPostObject = (v) => {
  if (!v) return null;
  if (Array.isArray(v)) return v[0] ?? null;
  if (Array.isArray(v?.data)) return v.data[0] ?? null;
  if (typeof v?.data === 'object') return v.data;
  if (typeof v === 'object') return v;
  return null;
};

const HomePage = () => {
  const [loading, setLoading] = useState(true);
  const [featuredPost, setFeaturedPost] = useState(null); // objet
  const [recentPosts, setRecentPosts] = useState([]);     // tableau
  const [categories, setCategories] = useState([]);       // tableau

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Featured
        const featuredResponse = await axios.get('/api/posts/featured');
        setFeaturedPost(toPostObject(featuredResponse?.data));

        // Recent
        const recentResponse = await axios.get('/api/posts/recent?limit=6');
        setRecentPosts(toArray(recentResponse?.data));

        // Categories
        const categoriesResponse = await axios.get('/api/categories');
        setCategories(toArray(categoriesResponse?.data));
      } catch (error) {
        console.error('Error fetching data:', error);
        // States sûrs pour empêcher les .map de planter
        setFeaturedPost((prev) => prev ?? null);
        setRecentPosts([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Données de démonstration (fallback)
  const sampleFeaturedPost = {
    _id: '1',
    title: 'La renaissance du tourisme durable au Sénégal',
    slug: 'tourisme-durable-senegal',
    excerpt:
      "Découvrez comment les innovations numériques permettent de préserver l'authenticité culturelle tout en offrant des expériences immersives aux voyageurs.",
    coverImage:
      'https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    author: {
      _id: '1',
      name: 'Mariama Diop',
    },
    categories: [
      {
        _id: '1',
        name: 'Écotourisme',
        slug: 'ecotourisme',
        type: 'nature',
      },
      {
        _id: '2',
        name: 'Innovation',
        slug: 'innovation',
        type: 'culture',
      },
    ],
    createdAt: '2025-07-15T00:00:00.000Z',
    viewCount: 842,
    commentCount: 24,
  };

  const sampleRecentPosts = [
    {
      _id: '2',
      title: '5 traditions sénégalaises méconnues à découvrir',
      slug: 'traditions-senegalaises-meconnues',
      excerpt:
        'Au-delà de la teranga, le Sénégal regorge de traditions culturelles fascinantes qui offrent un aperçu authentique de la vie locale.',
      coverImage:
        'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
      author: {
        _id: '2',
        name: 'Amadou Sow',
      },
      categories: [
        {
          _id: '3',
          name: 'Culture',
          slug: 'culture',
          type: 'culture',
        },
      ],
      createdAt: '2025-07-10T00:00:00.000Z',
      viewCount: 621,
      commentCount: 15,
    },
    {
      _id: '3',
      title: 'La gastronomie sénégalaise expliquée',
      slug: 'gastronomie-senegalaise',
      excerpt:
        'Le Sénégal est reconnu pour sa richesse culinaire qui mêle influences africaines, arabes et européennes.',
      coverImage:
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
      author: {
        _id: '3',
        name: 'Fatou Ndiaye',
      },
      categories: [
        {
          _id: '4',
          name: 'Gastronomie',
          slug: 'gastronomie',
          type: 'gastronomie',
        },
      ],
      createdAt: '2025-07-02T00:00:00.000Z',
      viewCount: 547,
      commentCount: 19,
    },
    {
      _id: '4',
      title: 'Explorer le Sine-Saloum: Itinéraire de 3 jours',
      slug: 'explorer-sine-saloum',
      excerpt:
        'Entre mangroves, îles isolées et villages de pêcheurs, le delta du Sine-Saloum offre une échappée nature exceptionnelle.',
      coverImage:
        'https://images.unsplash.com/photo-1506953823976-52e1fdc0149a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
      author: {
        _id: '4',
        name: 'Ibrahima Diallo',
      },
      categories: [
        {
          _id: '5',
          name: 'Aventure',
          slug: 'aventure',
          type: 'nature',
        },
      ],
      createdAt: '2025-06-25T00:00:00.000Z',
      viewCount: 430,
      commentCount: 12,
    },
    {
      _id: '5',
      title: "De touriste à locale: Ma transformation personnelle",
      slug: 'touriste-a-locale',
      excerpt:
        'Récit d’une voyageuse qui partage comment sa connexion avec les communautés locales a changé sa perception du voyage.',
      coverImage:
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
      author: {
        _id: '5',
        name: 'Sophie Martin',
      },
      categories: [
        {
          _id: '6',
          name: 'Témoignage',
          slug: 'temoignage',
          type: 'culture',
        },
      ],
      createdAt: '2025-06-18T00:00:00.000Z',
      viewCount: 389,
      commentCount: 21,
    },
    {
      _id: '6',
      title: "L'artisanat sénégalais: Entre tradition et innovation",
      slug: 'artisanat-senegalais',
      excerpt:
        "Comment les artisans sénégalais préservent leurs traditions tout en embrassant l'innovation pour le marché mondial.",
      coverImage:
        'https://images.unsplash.com/photo-1553604567-d570c5a6b718?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
      author: {
        _id: '6',
        name: 'Moussa Gueye',
      },
      categories: [
        {
          _id: '7',
          name: 'Artisanat',
          slug: 'artisanat',
          type: 'artisanat',
        },
      ],
      createdAt: '2025-06-05T00:00:00.000Z',
      viewCount: 312,
      commentCount: 9,
    },
    {
      _id: '7',
      title: 'Les meilleurs spots de surf au Sénégal',
      slug: 'spots-surf-senegal',
      excerpt:
        'Des plages de Dakar aux côtes sauvages de la Casamance, découvrez les meilleurs endroits pour surfer au Sénégal.',
      coverImage:
        'https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
      author: {
        _id: '7',
        name: 'Pierre Durand',
      },
      categories: [
        {
          _id: '8',
          name: 'Sport',
          slug: 'sport',
          type: 'nature',
        },
      ],
      createdAt: '2025-05-29T00:00:00.000Z',
      viewCount: 267,
      commentCount: 14,
    },
  ];

  const sampleCategories = [
    { _id: '3', name: 'Culture', slug: 'culture', type: 'culture', count: 15 },
    { _id: '5', name: 'Aventure', slug: 'aventure', type: 'nature', count: 12 },
    { _id: '4', name: 'Gastronomie', slug: 'gastronomie', type: 'gastronomie', count: 8 },
    { _id: '7', name: 'Artisanat', slug: 'artisanat', type: 'artisanat', count: 9 },
  ];

  // Sécurise les listes pour le rendu (évite .map sur non-tableau)
  const safeRecent = Array.isArray(recentPosts) && recentPosts.length > 0 ? recentPosts : sampleRecentPosts;
  const safeCategories = Array.isArray(categories) && categories.length > 0 ? categories : sampleCategories;
  const safeFeatured = featuredPost ?? sampleFeaturedPost;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-light py-20 md:py-32">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="mb-6 text-primary">Voyagez connecté, vivez l'authentique</h1>
            <p className="text-lg md:text-xl text-gray-dark mb-8">
              Découvrez le Sénégal autrement grâce à la première plateforme numérique de tourisme collaboratif
              qui vous connecte directement aux communautés locales.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/about" className="btn btn-primary">
                Découvrir le projet
              </Link>
              <Link to="/blog" className="btn btn-outline">
                Lire notre blog
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="section-title">
            <h2>À la Une</h2>
          </div>

          {loading ? (
            <div className="h-[500px] bg-gray-light animate-pulse rounded-lg"></div>
          ) : (
            <FeaturedPost post={safeFeatured} />
          )}
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="py-16 bg-light">
        <div className="container">
          <div className="flex justify-between items-center mb-12">
            <div className="section-title mb-0">
              <h2>Articles Récents</h2>
            </div>
            <Link to="/blog" className="flex items-center text-primary font-medium hover:underline">
              Tous les articles
              <FaChevronRight className="ml-2" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="h-60 bg-gray-light animate-pulse"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-4 bg-gray-light animate-pulse rounded"></div>
                    <div className="h-8 bg-gray-light animate-pulse rounded"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-light animate-pulse rounded"></div>
                      <div className="h-4 bg-gray-light animate-pulse rounded"></div>
                      <div className="h-4 bg-gray-light animate-pulse rounded"></div>
                    </div>
                    <div className="h-8 w-32 bg-gray-light animate-pulse rounded-full"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {safeRecent.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="section-title">
            <h2>Explorez par Catégorie</h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="h-40 bg-gray-light animate-pulse rounded-lg"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {safeCategories.map((category) => (
                <Link
                  key={category._id}
                  to={`/category/${category.slug}`}
                  className={`relative rounded-lg overflow-hidden h-40 group`}
                >
                  <div
                    className={`absolute inset-0 ${
                      category.type === 'culture'
                        ? 'bg-culture'
                        : category.type === 'nature'
                        ? 'bg-nature'
                        : category.type === 'gastronomie'
                        ? 'bg-gastronomie'
                        : 'bg-artisanat'
                    } bg-opacity-80 group-hover:bg-opacity-90 transition-all`}
                  >
                    <div className="flex flex-col items-center justify-center h-full text-white p-6 text-center">
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p>{category.count} articles</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <FaNewspaper className="mx-auto text-5xl mb-6" />
            <h2 className="text-3xl font-bold mb-4">Rejoignez notre newsletter</h2>
            <p className="mb-8">
              Recevez nos derniers articles et conseils de voyage directement dans votre boîte mail.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-grow px-4 py-3 rounded-full focus:outline-none text-dark"
                required
              />
              <button type="submit" className="btn bg-white text-primary hover:bg-white/90">
                S'inscrire
              </button>
            </form>

            <p className="text-sm mt-4 text-white/80">
              En vous inscrivant, vous acceptez notre{' '}
              <Link to="/privacy-policy" className="underline">
                politique de confidentialité
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
