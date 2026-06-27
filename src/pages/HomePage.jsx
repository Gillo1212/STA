// client/src/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaChevronRight, FaCompass, FaUsers, FaMapMarkedAlt, FaLeaf, FaQuoteLeft, FaStar,
  FaSearch, FaMapMarkerAlt, FaShieldAlt, FaHandshake, FaMobileAlt,
} from 'react-icons/fa';
import FeaturedPost from '../components/blog/FeaturedPost';
import PostCard from '../components/blog/PostCard';
import ExperienceCard from '../components/experiences/ExperienceCard';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import Newsletter from '../components/ui/Newsletter';
import { stagger, fadeUp } from '../utils/motion';
import { bgByType } from '../utils/format';
import { getFeaturedPost, getRecentPosts, categories as sampleCategories } from '../data/sampleData';
import { getFeaturedExperiences, regions, experienceCategories } from '../data/experiences';

const trustItems = [
  { icon: FaShieldAlt, label: 'Guides vérifiés' },
  { icon: FaMobileAlt, label: 'Wave & Orange Money' },
  { icon: FaHandshake, label: 'Sans intermédiaire' },
];

const impactPillars = [
  {
    icon: FaHandshake, color: 'text-primary', bg: 'bg-primary/10',
    title: 'Tourisme équitable',
    text: "Commission de 15 % seulement, contre 30 à 40 % pour les agences classiques. Plus de valeur reste aux acteurs locaux.",
  },
  {
    icon: FaUsers, color: 'text-nature', bg: 'bg-nature/10',
    title: 'Impact communautaire',
    text: "Vos réservations rémunèrent directement les guides-entrepreneurs et leurs communautés, sans intermédiaire.",
  },
  {
    icon: FaLeaf, color: 'text-accent', bg: 'bg-accent/10',
    title: 'Expériences authentiques',
    text: "Des rencontres vraies, hors des sentiers battus, qui préservent le patrimoine culturel et naturel du Sénégal.",
  },
];

const HERO_IMG = '/images/hero-home.jpg';

const stats = [
  { icon: FaMapMarkedAlt, value: '40+', label: 'Destinations' },
  { icon: FaUsers, value: '120', label: 'Guides locaux' },
  { icon: FaCompass, value: '1.2k', label: 'Voyageurs' },
  { icon: FaLeaf, value: '100%', label: 'Durable' },
];

const testimonials = [
  { name: 'Élodie R.', role: 'Voyageuse', text: "Une plateforme qui change tout : j'ai vécu le Sénégal de l'intérieur, au plus près des habitants.", avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { name: 'Karim B.', role: 'Guide local', text: 'Grâce à SeneTech, je partage ma région et je vis de ma passion. Une vraie révolution.', avatar: 'https://randomuser.me/api/portraits/men/64.jpg' },
  { name: 'Anna L.', role: 'Voyageuse', text: 'Des récits inspirants et des expériences authentiques. Mon prochain voyage est déjà réservé !', avatar: 'https://randomuser.me/api/portraits/women/90.jpg' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [featuredPost, setFeaturedPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [featuredExperiences, setFeaturedExperiences] = useState([]);
  const [search, setSearch] = useState({ region: '', category: '', q: '' });

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.region) params.set('region', search.region);
    if (search.category) params.set('category', search.category);
    if (search.q.trim()) params.set('q', search.q.trim());
    navigate(`/experiences${params.toString() ? `?${params}` : ''}`);
  };

  useEffect(() => {
    // À brancher sur l'API ; fallback sur les données de démonstration.
    const t = setTimeout(() => {
      setFeaturedPost(getFeaturedPost());
      setRecentPosts(getRecentPosts(6));
      setCategories(sampleCategories);
      setFeaturedExperiences(getFeaturedExperiences(3));
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img src={HERO_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/55 to-dark/80" />
        <div className="absolute inset-0 bg-noise opacity-40" />

        <div className="container relative z-10 text-center text-white pt-24 pb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-sm font-medium mb-6"
          >
            <FaStar className="text-secondary" /> Tourisme collaboratif au Sénégal
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-white text-5xl md:text-7xl font-bold mb-6 text-shadow-lg max-w-4xl mx-auto"
          >
            Voyagez connecté,<br /><span className="text-gradient-gold">vivez l'authentique</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-white/85 mb-9 max-w-2xl mx-auto"
          >
            Réservez en direct des expériences uniques avec des guides locaux,
            partout au Sénégal. Sans agence, sans intermédiaire.
          </motion.p>

          {/* Widget de recherche d'expériences */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="glass rounded-2xl md:rounded-full p-3 max-w-3xl mx-auto flex flex-col md:flex-row gap-3 md:gap-2 shadow-xl"
          >
            <div className="relative flex-1 min-w-0">
              <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-primary z-10" />
              <select
                value={search.region} onChange={(e) => setSearch((s) => ({ ...s, region: e.target.value }))}
                className="w-full appearance-none bg-white/95 rounded-full md:rounded-l-full pl-11 pr-4 py-3.5 text-dark focus:outline-none cursor-pointer"
                aria-label="Région"
              >
                <option value="">Toutes les régions</option>
                {regions.map((r) => <option key={r._id} value={r.slug}>{r.name}</option>)}
              </select>
            </div>
            <div className="relative flex-1 min-w-0">
              <FaCompass className="absolute left-4 top-1/2 -translate-y-1/2 text-primary z-10" />
              <select
                value={search.category} onChange={(e) => setSearch((s) => ({ ...s, category: e.target.value }))}
                className="w-full appearance-none bg-white/95 rounded-full pl-11 pr-4 py-3.5 text-dark focus:outline-none cursor-pointer"
                aria-label="Catégorie"
              >
                <option value="">Toutes catégories</option>
                {experienceCategories.map((c) => <option key={c._id} value={c.slug}>{c.name}</option>)}
              </select>
            </div>
            <button type="submit" className="btn btn-primary shrink-0 px-7 py-3.5 justify-center">
              <FaSearch /> Rechercher
            </button>
          </motion.form>

          {/* Bandeau de confiance */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-wrap justify-center gap-x-7 gap-y-2 mt-7 text-sm text-white/85"
          >
            {trustItems.map(({ icon: Icon, label }) => (
              <span key={label} className="inline-flex items-center gap-2"><Icon className="text-secondary" /> {label}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="relative -mt-16 z-20">
        <div className="container">
          <motion.div
            variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            {stats.map(({ icon: Icon, value, label }) => (
              <motion.div key={label} variants={fadeUp} className="text-center px-2 py-3">
                <Icon className="text-3xl text-primary mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold text-dark font-heading">{value}</div>
                <div className="text-sm text-gray-dark mt-1">{label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ IMPACT ============ */}
      <section className="py-20">
        <div className="container">
          <SectionTitle
            eyebrow="Pourquoi SeneTech"
            title="Voyager utile, pour vous et pour eux"
            subtitle="Plus qu'une marketplace : un modèle pensé pour faire vivre les communautés locales."
          />
          <motion.div
            variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {impactPillars.map(({ icon: Icon, color, bg, title, text }) => (
              <motion.div
                key={title} variants={fadeUp}
                className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl ${bg} ${color} flex items-center justify-center text-2xl`}>
                  <Icon />
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-gray-dark text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ EXPÉRIENCES À LA UNE ============ */}
      <section className="py-20">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <span className="eyebrow block text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-2">Le cœur de l'aventure</span>
              <h2>Expériences à vivre</h2>
              <p className="text-gray-dark mt-3 max-w-xl">Réservez en direct avec des guides locaux, sans intermédiaire.</p>
            </div>
            <Link to="/experiences" className="link-underline">Toutes les expériences <FaChevronRight className="ml-1 text-xs" /></Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-light rounded-2xl overflow-hidden">
                  <div className="h-56 skeleton" />
                  <div className="p-6 space-y-3"><div className="h-4 skeleton w-2/3" /><div className="h-6 skeleton" /><div className="h-16 skeleton" /></div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {featuredExperiences.map((exp) => <ExperienceCard key={exp._id} experience={exp} />)}
            </motion.div>
          )}
        </div>
      </section>

      {/* ============ À LA UNE ============ */}
      <section className="py-20 bg-light">
        <div className="container">
          <SectionTitle eyebrow="À ne pas manquer" title="À la Une" subtitle="Notre sélection éditoriale du moment." />
          {loading || !featuredPost
            ? <div className="h-[460px] md:h-[540px] skeleton rounded-2xl" />
            : <FeaturedPost post={featuredPost} />}
        </div>
      </section>

      {/* ============ ARTICLES RÉCENTS ============ */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <span className="eyebrow block text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-2">Le journal</span>
              <h2>Articles récents</h2>
            </div>
            <Link to="/blog" className="link-underline">Tous les articles <FaChevronRight className="ml-1 text-xs" /></Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-light rounded-2xl overflow-hidden">
                  <div className="h-56 skeleton" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 skeleton w-2/3" />
                    <div className="h-6 skeleton" />
                    <div className="h-16 skeleton" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {recentPosts.map((post) => <PostCard key={post._id} post={post} />)}
            </motion.div>
          )}
        </div>
      </section>

      {/* ============ CATÉGORIES ============ */}
      <section className="py-20">
        <div className="container">
          <SectionTitle eyebrow="Thématiques" title="Explorez par catégorie" subtitle="Plongez dans les univers qui façonnent le Sénégal." />
          <motion.div
            variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {categories.map((category) => (
              <motion.div key={category._id} variants={fadeUp}>
                <Link to={`/category/${category.slug}`} className="group relative block h-52 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                  <img src={category.image} alt={category.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className={`absolute inset-0 ${bgByType(category.type)} opacity-70 group-hover:opacity-80 transition-opacity mix-blend-multiply`} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-5">
                    <h3 className="text-2xl font-bold mb-1 text-shadow-lg">{category.name}</h3>
                    <p className="text-sm text-white/90">{category.count} articles</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      Explorer <FaChevronRight />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ TÉMOIGNAGES ============ */}
      <section className="py-20 bg-white">
        <div className="container">
          <SectionTitle eyebrow="Ils nous font confiance" title="Ce qu'ils en disent" />
          <motion.div
            variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.figure key={t.name} variants={fadeUp} className="relative bg-light rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow">
                <FaQuoteLeft className="text-3xl text-secondary/60 mb-4" />
                <blockquote className="text-dark/80 mb-6 leading-relaxed">{t.text}</blockquote>
                <figcaption className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-white" />
                  <div>
                    <div className="font-semibold text-dark text-sm">{t.name}</div>
                    <div className="text-xs text-gray-dark">{t.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ NEWSLETTER CTA ============ */}
      <section className="py-20">
        <div className="container">
          <ScrollReveal className="relative overflow-hidden rounded-3xl bg-gradient-sunset px-6 py-16 md:py-20 text-center text-white shadow-glow">
            <div className="absolute inset-0 bg-noise opacity-40" />
            <div className="absolute -top-16 -left-10 w-48 h-48 rounded-full bg-secondary/30 blur-3xl" />
            <div className="relative max-w-2xl mx-auto">
              <h2 className="text-white mb-4">Rejoignez l'aventure</h2>
              <p className="text-white/85 mb-8 text-lg">
                Recevez nos derniers récits et conseils de voyage directement dans votre boîte mail.
              </p>
              <Newsletter variant="banner" />
              <p className="text-sm mt-4 text-white/70">
                En vous inscrivant, vous acceptez notre{' '}
                <Link to="/privacy-policy" className="underline hover:text-secondary">politique de confidentialité</Link>.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default HomePage;
