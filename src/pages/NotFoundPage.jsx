// client/src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaSearch } from 'react-icons/fa';

const NotFoundPage = () => (
  <section className="min-h-screen flex items-center justify-center bg-gradient-sunset text-white relative overflow-hidden px-4">
    <div className="absolute inset-0 bg-noise opacity-40" />
    <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-secondary/20 blur-3xl" />
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}
      className="relative text-center"
    >
      <h1 className="text-[8rem] md:text-[12rem] font-bold leading-none text-white/90 text-shadow-lg">404</h1>
      <h2 className="text-white text-2xl md:text-3xl font-bold mb-3 -mt-4">Page non trouvée</h2>
      <p className="text-white/80 max-w-md mx-auto mb-8">
        La page que vous recherchez n'existe pas ou a été déplacée. Reprenons la route ensemble.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="btn btn-secondary"><FaHome /> Retour à l'accueil</Link>
        <Link to="/blog" className="btn btn-light bg-white/15 text-white shadow-none hover:bg-white/25"><FaSearch /> Explorer le blog</Link>
      </div>
    </motion.div>
  </section>
);

export default NotFoundPage;
