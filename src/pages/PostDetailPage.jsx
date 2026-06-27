// client/src/pages/PostDetailPage.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaRegCalendarAlt, FaUser, FaRegEye, FaRegClock, FaTags, FaShareAlt,
  FaFacebookF, FaTwitter, FaLinkedinIn, FaWhatsapp,
} from 'react-icons/fa';
import Newsletter from '../components/ui/Newsletter';
import { formatDate, badgeClass } from '../utils/format';
import { getPostBySlug, getRelatedPosts } from '../data/sampleData';

const PostDetailPage = () => {
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    const t = setTimeout(() => {
      setPost(getPostBySlug(slug));
      setRelatedPosts(getRelatedPosts(slug, 3));
      setLoading(false);
    }, 500);
    return () => clearTimeout(t);
  }, [slug]);

  const handleComment = (e) => {
    e.preventDefault();
    e.target.reset();
    toast.success('Merci ! Votre commentaire sera publié après modération.');
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareLinks = post ? [
    { icon: FaFacebookF, color: '#3b5998', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` },
    { icon: FaTwitter, color: '#1da1f2', href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}` },
    { icon: FaLinkedinIn, color: '#0077b5', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` },
    { icon: FaWhatsapp, color: '#25d366', href: `https://wa.me/?text=${encodeURIComponent(post.title + ' ' + shareUrl)}` },
  ] : [];

  if (loading) {
    return (
      <div className="pt-32 pb-16 container max-w-3xl">
        <div className="space-y-4">
          <div className="h-10 skeleton w-3/4" />
          <div className="h-6 skeleton w-1/2" />
          <div className="h-96 skeleton" />
          <div className="space-y-2">{[...Array(5)].map((_, i) => <div key={i} className="h-4 skeleton" />)}</div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-32 pb-16 container max-w-3xl text-center">
        <h1 className="text-3xl font-bold mb-4">Article non trouvé</h1>
        <Link to="/blog" className="btn btn-primary">Retour aux articles</Link>
      </div>
    );
  }

  return (
    <>
      {/* Barre de progression de lecture */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-gold origin-left z-[60]"
      />

      {/* Header */}
      <section className="relative h-[60vh] min-h-[460px]">
        <img src={post.coverImage} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-dark" />
        <div className="container relative h-full flex flex-col justify-end pb-14">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl text-white">
            {post.categories?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.categories.map((c) => (
                  <Link key={c._id} to={`/category/${c.slug}`} className={`badge ${badgeClass(c.type)}`}>{c.name}</Link>
                ))}
              </div>
            )}
            <h1 className="text-white text-3xl md:text-5xl font-bold mb-5 text-shadow-lg">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-5 text-sm text-white/85">
              {post.author && (
                <span className="flex items-center gap-2">
                  {post.author.avatar && <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-white/40" />}
                  <span className="font-medium text-white">{post.author.name}</span>
                </span>
              )}
              <span className="flex items-center gap-1.5"><FaRegCalendarAlt className="text-secondary" /> {formatDate(post.createdAt)}</span>
              {post.readingTime && <span className="flex items-center gap-1.5"><FaRegClock className="text-secondary" /> {post.readingTime} min</span>}
              <span className="flex items-center gap-1.5"><FaRegEye className="text-secondary" /> {post.viewCount} vues</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Article */}
            <article className="lg:w-2/3">
              <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10">
                <div className="prose-article" dangerouslySetInnerHTML={{ __html: post.content }} />

                {post.tags?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 border-t border-gray-light pt-6 mt-10">
                    <FaTags className="text-primary mr-1" />
                    {post.tags.map((tag) => (
                      <Link key={tag} to={`/tag/${tag}`} className="px-3 py-1 bg-light text-gray-dark text-xs rounded-full hover:bg-primary hover:text-white transition-colors">
                        {tag}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Share */}
                <div className="border-t border-gray-light pt-6 mt-6">
                  <h4 className="font-bold mb-4 flex items-center gap-2"><FaShareAlt className="text-primary" /> Partager cet article</h4>
                  <div className="flex gap-3">
                    {shareLinks.map(({ icon: Icon, color, href }, i) => (
                      <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                        className="w-11 h-11 rounded-full text-white flex items-center justify-center hover:-translate-y-1 transition-transform"
                        style={{ backgroundColor: color }}>
                        <Icon />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Author */}
                {post.author && (
                  <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-light p-6 rounded-2xl mt-10">
                    {post.author.avatar && <img src={post.author.avatar} alt={post.author.name} className="w-24 h-24 rounded-full object-cover ring-4 ring-white shadow-md" />}
                    <div className="text-center sm:text-left">
                      <span className="text-xs uppercase tracking-wider text-accent font-semibold">À propos de l'auteur</span>
                      <h4 className="text-primary font-bold my-1">{post.author.name}</h4>
                      {post.author.bio && <p className="text-sm text-gray-dark">{post.author.bio}</p>}
                    </div>
                  </div>
                )}

                {/* Comments */}
                {post.comments?.length > 0 && (
                  <div className="border-t border-gray-light pt-10 mt-10">
                    <h3 className="text-2xl font-bold mb-6">Commentaires ({post.commentCount})</h3>
                    <div className="space-y-5">
                      {post.comments.map((comment) => (
                        <div key={comment._id} className="flex gap-4">
                          {comment.user.avatar && <img src={comment.user.avatar} alt={comment.user.name} className="w-11 h-11 rounded-full object-cover shrink-0" />}
                          <div className="bg-light p-4 rounded-2xl w-full">
                            <div className="flex justify-between items-center mb-1.5">
                              <h4 className="font-bold text-sm">{comment.user.name}</h4>
                              <span className="text-xs text-gray-dark">{formatDate(comment.createdAt)}</span>
                            </div>
                            <p className="text-sm text-dark/80">{comment.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-10">
                      <h3 className="text-xl font-bold mb-4">Laisser un commentaire</h3>
                      <form onSubmit={handleComment} className="space-y-4">
                        <textarea required rows="4" placeholder="Votre commentaire" className="input resize-none" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input required type="text" placeholder="Votre nom" className="input" />
                          <input required type="email" placeholder="Votre email" className="input" />
                        </div>
                        <button type="submit" className="btn btn-primary">Publier le commentaire</button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:w-1/3 space-y-8">
              {relatedPosts.length > 0 && (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <h3 className="text-lg font-bold mb-5 pb-3 border-b border-gray-light">Articles similaires</h3>
                  <div className="space-y-5">
                    {relatedPosts.map((rp) => (
                      <div key={rp._id} className="group">
                        <Link to={`/post/${rp.slug}`} className="block mb-2 overflow-hidden rounded-xl">
                          <img src={rp.coverImage} alt={rp.title} className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105" />
                        </Link>
                        <h4 className="font-bold text-sm mb-1 line-clamp-2">
                          <Link to={`/post/${rp.slug}`} className="hover:text-primary transition-colors">{rp.title}</Link>
                        </h4>
                        <div className="flex justify-between text-xs text-gray-dark">
                          <span>{formatDate(rp.createdAt)}</span>
                          <span>{rp.author?.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="sticky top-24">
                <Newsletter variant="card" />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default PostDetailPage;
