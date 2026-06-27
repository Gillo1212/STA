// client/src/components/circuits/CircuitCard.jsx
// Carte d'un circuit touristique (séjour multi-jours).
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaRegCalendarAlt, FaStar, FaUsers, FaArrowRight, FaSignal } from 'react-icons/fa';
import { formatPrice } from '../../utils/format';
import { fadeUp } from '../../utils/motion';

const CircuitCard = ({ circuit }) => {
  const { title, slug, excerpt, coverImage, regionLabel, durationDays, nights, price, groupSize, difficulty, rating, reviewCount } = circuit;

  return (
    <motion.article variants={fadeUp} className="card group flex flex-col h-full">
      <Link to={`/circuit/${slug}`} className="block relative h-60 overflow-hidden">
        <img src={coverImage} alt={title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-spring group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/65 via-transparent to-transparent opacity-80" />
        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-dark text-2xs font-bold uppercase tracking-wider">
          <FaRegCalendarAlt /> {durationDays} jours / {nights} nuits
        </span>
        {rating && (
          <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-dark text-white text-2xs font-semibold">
            <FaStar className="text-secondary" /> {rating.toFixed(1)}
          </span>
        )}
        <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 text-white text-sm font-medium text-shadow-lg">
          <FaMapMarkerAlt className="text-secondary" /> {regionLabel}
        </span>
      </Link>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-dark mb-3">
          <span className="inline-flex items-center gap-1.5"><FaUsers className="text-secondary-dark" /> {groupSize} pers. max</span>
          <span className="inline-flex items-center gap-1.5"><FaSignal className="text-secondary-dark" /> {difficulty}</span>
          {reviewCount != null && <span>{reviewCount} avis</span>}
        </div>

        <h3 className="text-xl font-bold mb-3 leading-snug">
          <Link to={`/circuit/${slug}`} className="hover:text-primary transition-colors line-clamp-2">{title}</Link>
        </h3>

        <p className="text-gray-dark text-sm mb-5 line-clamp-2 flex-grow">{excerpt}</p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-light/70 mt-auto">
          <div>
            <div className="text-xs text-gray-dark">à partir de</div>
            <div className="text-lg font-bold text-primary leading-tight">{formatPrice(price)}</div>
          </div>
          <Link to={`/circuit/${slug}`} className="btn btn-outline btn-sm group/link">
            Détails <FaArrowRight className="transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default CircuitCard;
