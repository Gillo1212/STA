// client/src/components/blog/FeaturedPost.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRegCalendarAlt, FaRegEye, FaRegClock, FaArrowRight } from 'react-icons/fa';
import { formatDate, badgeClass } from '../../utils/format';

const FeaturedPost = ({ post }) => {
  const { title, slug, excerpt, coverImage, author, categories, createdAt, viewCount, readingTime } = post;

  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-[460px] md:h-[540px] rounded-2xl overflow-hidden shadow-xl"
    >
      <img
        src={coverImage}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-spring group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-dark" />

      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
        <div className="max-w-2xl">
          {categories?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((category) => (
                <Link key={category._id} to={`/category/${category.slug}`} className={`badge ${badgeClass(category.type)}`}>
                  {category.name}
                </Link>
              ))}
            </div>
          )}

          <h2 className="text-white text-3xl md:text-5xl font-bold mb-4 text-shadow-lg leading-[1.1]">
            <Link to={`/post/${slug}`} className="hover:text-secondary transition-colors">{title}</Link>
          </h2>

          <p className="text-white/85 text-base md:text-lg mb-6 line-clamp-2 max-w-xl">{excerpt}</p>

          <div className="flex flex-wrap items-center gap-5 text-sm text-white/80 mb-7">
            {author && (
              <div className="flex items-center gap-2">
                {author.avatar && <img src={author.avatar} alt={author.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-white/40" />}
                <span className="font-medium text-white">{author.name}</span>
              </div>
            )}
            <span className="inline-flex items-center gap-1.5"><FaRegCalendarAlt className="text-secondary" /> {formatDate(createdAt)}</span>
            {readingTime && <span className="inline-flex items-center gap-1.5"><FaRegClock className="text-secondary" /> {readingTime} min</span>}
            <span className="inline-flex items-center gap-1.5"><FaRegEye className="text-secondary" /> {viewCount} vues</span>
          </div>

          <Link to={`/post/${slug}`} className="btn btn-secondary group/btn">
            Lire l'article
            <FaArrowRight className="transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default FeaturedPost;
