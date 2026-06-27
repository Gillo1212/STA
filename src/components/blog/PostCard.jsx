// client/src/components/blog/PostCard.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRegCalendarAlt, FaRegEye, FaRegComment, FaArrowRight, FaRegClock } from 'react-icons/fa';
import { formatDate, badgeClass } from '../../utils/format';
import { fadeUp } from '../../utils/motion';

const PostCard = ({ post }) => {
  const { title, slug, excerpt, coverImage, author, categories, createdAt, viewCount, commentCount, readingTime } = post;

  return (
    <motion.article variants={fadeUp} className="card group flex flex-col h-full">
      <Link to={`/post/${slug}`} className="block relative h-56 overflow-hidden">
        <img
          src={coverImage}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-spring group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent opacity-60" />
        {categories?.length > 0 && (
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {categories.slice(0, 2).map((category) => (
              <Link
                key={category._id}
                to={`/category/${category.slug}`}
                onClick={(e) => e.stopPropagation()}
                className={`badge ${badgeClass(category.type)}`}
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
        {readingTime && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass-dark text-white text-2xs font-medium">
            <FaRegClock /> {readingTime} min
          </span>
        )}
      </Link>

      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-4 text-xs text-gray-dark mb-3">
          <span className="inline-flex items-center gap-1.5"><FaRegCalendarAlt className="text-secondary-dark" /> {formatDate(createdAt)}</span>
          <span className="inline-flex items-center gap-1.5"><FaRegEye className="text-secondary-dark" /> {viewCount}</span>
          <span className="inline-flex items-center gap-1.5"><FaRegComment className="text-secondary-dark" /> {commentCount}</span>
        </div>

        <h3 className="text-xl font-bold mb-3 leading-snug">
          <Link to={`/post/${slug}`} className="hover:text-primary transition-colors line-clamp-2">{title}</Link>
        </h3>

        <p className="text-gray-dark text-sm mb-5 line-clamp-3 flex-grow">{excerpt}</p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-light/70 mt-auto">
          {author && (
            <div className="flex items-center gap-2.5">
              {author.avatar
                ? <img src={author.avatar} alt={author.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-light" />
                : <span className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center text-xs font-bold text-dark">{author.name?.[0]}</span>}
              <span className="text-xs font-medium text-dark">{author.name}</span>
            </div>
          )}
          <Link to={`/post/${slug}`} className="text-primary group/link inline-flex items-center gap-1 text-sm font-semibold" aria-label={`Lire ${title}`}>
            Lire
            <FaArrowRight className="transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default PostCard;
