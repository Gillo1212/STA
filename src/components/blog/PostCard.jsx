// client/src/components/blog/PostCard.jsx
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser, FaEye, FaComment } from 'react-icons/fa';

const PostCard = ({ post }) => {
  const { title, slug, excerpt, coverImage, author, categories, createdAt, viewCount, commentCount } = post;
  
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
    <div className="card">
      <Link to={`/post/${slug}`} className="block">
        <div className="relative h-60 overflow-hidden">
          <img 
            src={coverImage} 
            alt={title} 
            className="w-full h-full object-cover transition-transform hover:scale-105"
          />
          {categories?.length > 0 && (
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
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
                  onClick={(e) => e.stopPropagation()}
                >
                  {category.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-dark mb-3 flex-wrap gap-y-2">
          <div className="flex items-center mr-4">
            <FaCalendarAlt className="mr-2 text-primary" />
            <span>{formatDate(createdAt)}</span>
          </div>
          {author && (
            <div className="flex items-center mr-4">
              <FaUser className="mr-2 text-primary" />
              <span>{author.name}</span>
            </div>
          )}
          <div className="flex items-center mr-4">
            <FaEye className="mr-2 text-primary" />
            <span>{viewCount} vues</span>
          </div>
          <div className="flex items-center">
            <FaComment className="mr-2 text-primary" />
            <span>{commentCount} commentaires</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold mb-3">
          <Link to={`/post/${slug}`} className="hover:text-primary transition-colors">
            {title}
          </Link>
        </h3>
        
        <p className="text-gray-dark mb-4 line-clamp-3">
          {excerpt}
        </p>
        
        <Link 
          to={`/post/${slug}`}
          className="inline-flex items-center font-medium text-primary hover:underline"
        >
          Lire la suite
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default PostCard;