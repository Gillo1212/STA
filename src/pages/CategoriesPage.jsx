// client/src/pages/CategoriesPage.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { stagger, fadeUp } from '../utils/motion';
import { bgByType } from '../utils/format';
import { categories } from '../data/sampleData';

const CategoriesPage = () => (
  <>
    <section className="relative pt-32 pb-20 bg-gradient-sunset text-white overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="container relative text-center max-w-3xl mx-auto">
        <span className="eyebrow block text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-3">Thématiques</span>
        <h1 className="text-white mb-4">Explorez par catégorie</h1>
        <p className="text-lg text-white/85">
          Quatre univers pour découvrir le Sénégal sous toutes ses facettes.
        </p>
      </div>
    </section>

    <section className="py-16">
      <div className="container">
        <motion.div
          variants={stagger(0.1)} initial="hidden" animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 gap-7"
        >
          {categories.map((c) => (
            <motion.div key={c._id} variants={fadeUp}>
              <Link to={`/category/${c.slug}`} className="group relative block h-72 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className={`absolute inset-0 ${bgByType(c.type)} opacity-70 group-hover:opacity-80 transition-opacity mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-7 text-white">
                  <span className="text-xs uppercase tracking-wider opacity-90 mb-1">{c.count} articles</span>
                  <h3 className="text-3xl font-bold mb-2 text-shadow-lg">{c.name}</h3>
                  <p className="text-sm text-white/90 mb-4 max-w-md">{c.description}</p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    Découvrir <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  </>
);

export default CategoriesPage;
