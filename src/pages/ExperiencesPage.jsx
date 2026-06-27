// client/src/pages/ExperiencesPage.jsx
// Catalogue d'expériences (cœur de plateforme) : recherche, filtres région/catégorie, tri.
// Front-only (données src/data/experiences.js) - à brancher sur GET /api/experiences.
import { useState, useEffect, useMemo } from 'react';
import { useParams, useLocation, useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes, FaMapMarkerAlt } from 'react-icons/fa';
import ExperienceCard from '../components/experiences/ExperienceCard';
import { stagger } from '../utils/motion';
import { experiences as allExperiences, regions, experienceCategories } from '../data/experiences';

const SORTS = [
  { value: 'popular', label: 'Les mieux notées' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'duration', label: 'Durée' },
];

const ExperiencesPage = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const isRegion = pathname.startsWith('/experiences/region/');
  const paramsStr = params.toString();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('popular');

  // Initialise les filtres depuis l'URL : /experiences/region/:slug ou ?region=&category=&q=
  useEffect(() => {
    setRegion(isRegion ? slug || '' : params.get('region') || '');
    setCategory(params.get('category') || '');
    const q = params.get('q') || '';
    setQuery(q);
    setSearchTerm(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, isRegion, paramsStr]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [slug, query, region, category, sort]);

  const filtered = useMemo(() => {
    let list = [...allExperiences];
    if (region) list = list.filter((e) => e.region === region);
    if (category) list = list.filter((e) => e.category.slug === category);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((e) =>
        e.title.toLowerCase().includes(q) ||
        e.excerpt.toLowerCase().includes(q) ||
        e.location?.region?.toLowerCase().includes(q) ||
        e.location?.place?.toLowerCase().includes(q),
      );
    }
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'duration': list.sort((a, b) => a.duration - b.duration); break;
      default: list.sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [region, category, query, sort]);

  const handleSearch = (e) => { e.preventDefault(); setQuery(searchTerm); };
  const resetFilters = () => { setSearchTerm(''); setQuery(''); setRegion(''); setCategory(''); setSort('popular'); };
  const hasFilters = query || region || category || sort !== 'popular';
  const regionName = regions.find((r) => r.slug === region)?.name;

  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-gradient-sunset text-white overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-40" />
        <div className="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-secondary/20 blur-3xl" />
        <div className="container relative text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-sm font-medium mb-5">
            <FaMapMarkerAlt className="text-secondary" /> Expériences authentiques au Sénégal
          </span>
          <h1 className="text-white mb-4">{isRegion && regionName ? `Expériences en ${regionName}` : 'Vivez le Sénégal autrement'}</h1>
          <p className="text-lg text-white/85 mb-8">
            Réservez en direct avec des guides-entrepreneurs locaux. Sans agence, sans intermédiaire.
          </p>
          <form onSubmit={handleSearch} className="flex max-w-md mx-auto">
            <input
              type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher une expérience, une région…"
              className="flex-grow px-5 py-3.5 rounded-l-full text-dark placeholder:text-gray-medium focus:outline-none"
            />
            <button type="submit" aria-label="Rechercher" className="bg-secondary text-dark px-6 rounded-r-full hover:bg-secondary-light transition-colors">
              <FaSearch />
            </button>
          </form>
        </div>
      </section>

      {/* Filtres régions (pills) */}
      <section className="bg-white border-b border-gray-light sticky top-0 z-30">
        <div className="container py-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setRegion('')}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${region === '' ? 'bg-primary text-white' : 'bg-light text-dark hover:bg-gray-light'}`}
          >
            Toutes les régions
          </button>
          {regions.map((r) => (
            <button
              key={r._id}
              onClick={() => setRegion(r.slug)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${region === r.slug ? 'bg-primary text-white' : 'bg-light text-dark hover:bg-gray-light'}`}
            >
              {r.name}
            </button>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container">
          {/* Barre catégories + tri */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setCategory('')}
                className={`px-3.5 py-1.5 rounded-full text-sm transition-colors ${category === '' ? 'bg-dark text-white' : 'bg-light text-dark hover:bg-gray-light'}`}
              >
                Toutes catégories
              </button>
              {experienceCategories.map((c) => (
                <button
                  key={c._id}
                  onClick={() => setCategory(c.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-sm transition-colors ${category === c.slug ? 'bg-dark text-white' : 'bg-light text-dark hover:bg-gray-light'}`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <label htmlFor="sort" className="text-gray-dark">Trier :</label>
              <select
                id="sort" value={sort} onChange={(e) => setSort(e.target.value)}
                className="rounded-full border border-gray-light bg-white px-4 py-2 text-dark focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-dark">
              {loading ? 'Chargement…' : `${filtered.length} expérience${filtered.length > 1 ? 's' : ''}`}
            </p>
            {hasFilters && (
              <button onClick={resetFilters} className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                <FaTimes /> Réinitialiser
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden">
                  <div className="h-56 skeleton" />
                  <div className="p-6 space-y-3"><div className="h-4 skeleton w-2/3" /><div className="h-6 skeleton" /><div className="h-16 skeleton" /></div>
                </div>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${region}-${category}-${query}-${sort}`}
                variants={stagger(0.07)} initial="hidden" animate="show"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7"
              >
                {filtered.map((exp) => <ExperienceCard key={exp._id} experience={exp} />)}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
              <div className="text-6xl mb-4">🧭</div>
              <h2 className="text-2xl font-bold mb-3">Aucune expérience trouvée</h2>
              <p className="text-gray-dark mb-6">Aucune expérience ne correspond à vos critères.</p>
              <button onClick={resetFilters} className="btn btn-primary">Voir toutes les expériences</button>
            </div>
          )}

          {/* Bandeau "devenir guide" */}
          <div className="mt-16 relative overflow-hidden rounded-3xl bg-gradient-primary text-white px-6 py-12 text-center">
            <div className="absolute inset-0 bg-noise opacity-40" />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-white mb-3">Vous êtes guide ou hôte au Sénégal ?</h2>
              <p className="text-white/85 mb-6">
                Créez vos expériences, fixez vos prix et touchez des voyageurs du monde entier.
                Commission réduite à 15 %, paiement par Wave et Orange Money.
              </p>
              <Link to="/register" className="btn btn-secondary btn-lg">Devenir guide-partenaire</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExperiencesPage;
