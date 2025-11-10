// client/src/components/blog/FeaturedPost.jsx
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser } from 'react-icons/fa';

const FeaturedPost = ({ post }) => {
  const { title, slug, excerpt, coverImage, author, categories, createdAt } = post;
  
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  
  return (
    <div className="relative h-[500px] rounded-lg overflow-hidden">
      <img 
        src={coverImage} 
        alt={title} 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent">
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="mb-4">
            {categories?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {categories.map((category) => (
                  <Link 
                    key={category._id} 
                    to={`/category/${category.slug}`}
                    className={`px-3 py-1 text-xs text-white font-medium rounded-full ${
                      category.type === 'culture' ? 'bg-culture' : 
                      category.type === 'nature' ? 'bg-nature' : 
                      category.type === 'gastronomie' ? 'bg-gastronomie' : 
                      'bg-artisanat'
                    }`}
                  >
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
            
            <div className="flex items-center text-sm text-white/80 mb-3">
              <div className="flex items-center mr-4">
                <FaCalendarAlt className="mr-2 text-secondary" />
                <span>{formatDate(createdAt)}</span>
              </div>
              {author && (
                <div className="flex items-center">
                  <FaUser className="mr-2 text-secondary" />
                  <span>{author.name}</span>
                </div>
              )}
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            <Link to={`/post/${slug}`} className="hover:text-secondary transition-colors">
              {title}
            </Link>
          </h2>
          
          <p className="text-white/80 mb-6 line-clamp-2">
            {excerpt}
          </p>
          
          <Link 
            to={`/post/${slug}`}
            className="btn btn-primary"
          >
            Lire l'article
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturedPost;