// client/src/components/experiences/ExperienceCard.jsx
// Carte d'une expérience pour le catalogue. Réutilise le style de PostCard.
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaRegClock, FaStar, FaUsers, FaArrowRight } from 'react-icons/fa';
import { badgeClass, formatPrice, formatDuration } from '../../utils/format';
import { fadeUp } from '../../utils/motion';

const ExperienceCard = ({ experience }) => {
  const { title, slug, excerpt, coverImage, category, location, duration, price, capacity, rating, reviewCount, guide } = experience;

  return (
    <motion.article variants={fadeUp} className="card group flex flex-col h-full">
      <Link to={`/experience/${slug}`} className="block relative h-56 overflow-hidden">
        <img
          src={coverImage}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-spring group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/55 via-transparent to-transparent opacity-70" />
        {category && (
          <span className={`badge ${badgeClass(category.type)} absolute top-4 left-4`}>{category.name}</span>
        )}
        {rating && (
          <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-dark text-white text-2xs font-semibold">
            <FaStar className="text-secondary" /> {rating.toFixed(1)}
          </span>
        )}
        <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 text-white text-sm font-medium text-shadow-lg">
          <FaMapMarkerAlt className="text-secondary" /> {location?.region}
        </span>
      </Link>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-4 text-xs text-gray-dark mb-3">
          <span className="inline-flex items-center gap-1.5"><FaRegClock className="text-secondary-dark" /> {formatDuration(duration)}</span>
          <span className="inline-flex items-center gap-1.5"><FaUsers className="text-secondary-dark" /> {capacity} max</span>
          {reviewCount != null && <span className="inline-flex items-center gap-1.5">{reviewCount} avis</span>}
        </div>

        <h3 className="text-xl font-bold mb-3 leading-snug">
          <Link to={`/experience/${slug}`} className="hover:text-primary transition-colors line-clamp-2">{title}</Link>
        </h3>

        <p className="text-gray-dark text-sm mb-5 line-clamp-2 flex-grow">{excerpt}</p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-light/70 mt-auto">
          {guide && (
            <div className="flex items-center gap-2.5">
              <img src={guide.avatar} alt={guide.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-light" />
              <span className="text-xs font-medium text-dark">{guide.name}</span>
            </div>
          )}
          <div className="text-right">
            <div className="text-xs text-gray-dark">à partir de</div>
            <div className="text-base font-bold text-primary leading-tight">{formatPrice(price)}</div>
          </div>
        </div>

        <Link
          to={`/experience/${slug}`}
          className="mt-4 btn btn-outline btn-sm w-full justify-center group/link"
          aria-label={`Voir ${title}`}
        >
          Voir l'expérience
          <FaArrowRight className="transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
};

export default ExperienceCard;
