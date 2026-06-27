// client/src/pages/BlogPage.jsx
import { useState, useEffect, useMemo } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaTimes } from 'react-icons/fa';
import PostCard from '../components/blog/PostCard';
import Newsletter from '../components/ui/Newsletter';
import { stagger } from '../utils/motion';
import { posts as allPosts, categories } from '../data/sampleData';

const PAGE_SIZE = 6;

const BlogPage = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const isTag = pathname.startsWith('/tag/');
  const isCategory = pathname.startsWith('/category/');

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [page, setPage] = useState(1);

  // Synchronise le filtre avec l'URL (/category/:slug)
  useEffect(() => {
    setSelectedCategory(isCategory ? slug || '' : '');
    setPage(1);
  }, [slug, isCategory]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, [slug, query, selectedCategory, page]);

  const filtered = useMemo(() => {
    let list = [...allPosts];
    if (isTag && slug) list = list.filter((p) => p.tags?.some((t) => t.toLowerCase() === slug.toLowerCase()));
    if (selectedCategory) list = list.filter((p) => p.categories?.some((c) => c.slug === selectedCategory));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [isTag, slug, selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagePosts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSearch = (e) => { e.preventDefault(); setQuery(searchTerm); setPage(1); };
  const resetFilters = () => { setSearchTerm(''); setQuery(''); setSelectedCategory(''); setPage(1); };

  const heading = isTag ? `#${slug}` : isCategory ? (categories.find((c) => c.slug === slug)?.name || slug) : 'Le Blog';

  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-gradient-sunset text-white overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-40" />
        <div className="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-secondary/20 blur-3xl" />
        <div className="container relative text-center max-w-3xl mx-auto">
          {(isTag || isCategory) && (
            <Link to="/blog" className="inline-block mb-4 text-sm text-white/70 hover:text-white">← Tous les articles</Link>
          )}
          <h1 className="text-white mb-4">{heading}</h1>
          <p className="text-lg text-white/85 mb-8">
            Récits d'aventures, conseils de voyage et trésors culturels du Sénégal.
          </p>
          <form onSubmit={handleSearch} className="flex max-w-md mx-auto">
            <input
              type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher un article…"
              className="flex-grow px-5 py-3.5 rounded-l-full text-dark placeholder:text-gray-medium focus:outline-none"
            />
            <button type="submit" aria-label="Rechercher" className="bg-secondary text-dark px-6 rounded-r-full hover:bg-secondary-light transition-colors">
              <FaSearch />
            </button>
          </form>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Sidebar */}
            <aside className="lg:w-1/4 space-y-8">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-bold mb-4 pb-3 border-b border-gray-light">Catégories</h3>
                <ul className="space-y-1.5">
                  <li>
                    <button onClick={() => setSelectedCategory('')}
                      className={`w-full flex justify-between items-center py-2 px-3 rounded-lg text-sm transition-colors ${selectedCategory === '' ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-light'}`}>
                      <span>Toutes</span>
                      <span className="text-xs bg-gray-light px-2 py-0.5 rounded-full">{allPosts.length}</span>
                    </button>
                  </li>
                  {categories.map((c) => (
                    <li key={c._id}>
                      <button onClick={() => { setSelectedCategory(c.slug); setPage(1); }}
                        className={`w-full flex justify-between items-center py-2 px-3 rounded-lg text-sm transition-colors ${selectedCategory === c.slug ? 'bg-primary/10 text-primary font-semibold' : 'hover:bg-light'}`}>
                        <span>{c.name}</span>
                        <span className="text-xs bg-gray-light px-2 py-0.5 rounded-full">{c.count}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-bold mb-4 pb-3 border-b border-gray-light">Articles récents</h3>
                <ul className="space-y-4">
                  {allPosts.slice(0, 4).map((post) => (
                    <li key={`recent-${post._id}`} className="flex gap-3 group">
                      <Link to={`/post/${post.slug}`} className="shrink-0 w-16 h-16 overflow-hidden rounded-lg">
                        <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      </Link>
                      <Link to={`/post/${post.slug}`} className="text-sm font-medium line-clamp-2 hover:text-primary transition-colors">
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <Newsletter variant="card" />
            </aside>

            {/* Main */}
            <div className="lg:w-3/4">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-dark">
                  {loading ? 'Chargement…' : `${filtered.length} article${filtered.length > 1 ? 's' : ''}`}
                </p>
                {(query || selectedCategory) && (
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
              ) : pagePosts.length > 0 ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedCategory}-${query}-${page}`}
                      variants={stagger(0.07)} initial="hidden" animate="show"
                      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7"
                    >
                      {pagePosts.map((post) => <PostCard key={post._id} post={post} />)}
                    </motion.div>
                  </AnimatePresence>

                  {totalPages > 1 && (
                    <div className="flex justify-center mt-12 gap-2">
                      <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1}
                        className="w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-sm text-primary disabled:opacity-40 hover:bg-primary hover:text-white transition-colors disabled:hover:bg-white disabled:hover:text-primary">‹</button>
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <button key={i} onClick={() => setPage(i + 1)}
                          className={`w-11 h-11 flex items-center justify-center rounded-full transition-colors ${page === i + 1 ? 'bg-gradient-primary text-white shadow-glow' : 'bg-white shadow-sm text-primary hover:bg-primary hover:text-white'}`}>
                          {i + 1}
                        </button>
                      ))}
                      <button onClick={() => setPage((p) => Math.min(p + 1, totalPages))} disabled={page === totalPages}
                        className="w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-sm text-primary disabled:opacity-40 hover:bg-primary hover:text-white transition-colors disabled:hover:bg-white disabled:hover:text-primary">›</button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
                  <div className="text-6xl mb-4">🔍</div>
                  <h2 className="text-2xl font-bold mb-3">Aucun article trouvé</h2>
                  <p className="text-gray-dark mb-6">Aucun article ne correspond à vos critères.</p>
                  <button onClick={resetFilters} className="btn btn-primary">Voir tous les articles</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;
