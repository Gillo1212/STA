// client/src/pages/BlogPage.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import PostCard from '../components/blog/PostCard';
import { FaSearch, FaSpinner } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // For demo purposes
  const samplePosts = [
    // (Using same sample posts from HomePage)
    /* Reuse sampleRecentPosts data from HomePage */
  ];
  
  const sampleCategories = [
    // (Using same sample categories from HomePage)
    /* Reuse sampleCategories data from HomePage */
  ];
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // In a real implementation, you would use the API to fetch posts with filters
        // const response = await axios.get(`/api/posts?page=${currentPage}&limit=9&category=${selectedCategory}&search=${searchTerm}`);
        // setPosts(response.data.posts);
        // setTotalPages(response.data.totalPages);
        
        // For demo purposes, using samplePosts
        setPosts(sampleRecentPosts);
        setTotalPages(3);
        
        // Fetch categories if not already loaded
        if (categories.length === 0) {
          // const categoriesResponse = await axios.get('/api/categories');
          // setCategories(categoriesResponse.data);
          setCategories(sampleCategories);
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [currentPage, selectedCategory, searchTerm]);
  
  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Reset to first page when searching
  };
  
  const handleCategoryChange = (categorySlug) => {
    setSelectedCategory(categorySlug);
    setCurrentPage(1); // Reset to first page when changing category
  };
  
  return (
    <>
      {/* Blog Header */}
      <section className="bg-primary text-white py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-4">Blog SeneTech Adventures</h1>
            <p className="text-lg mb-8">
              Découvrez nos récits d'aventures, conseils de voyage et informations culturelles sur le Sénégal
            </p>
            <form onSubmit={handleSearch} className="flex max-w-md mx-auto">
              <input
                type="text"
                placeholder="Rechercher un article..."
                className="flex-grow px-4 py-3 rounded-l-full focus:outline-none text-dark"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button 
                type="submit" 
                className="bg-secondary text-primary px-6 py-3 rounded-r-full hover:bg-secondary/90 transition-colors"
              >
                <FaSearch />
              </button>
            </form>
          </div>
        </div>
      </section>
      
      {/* Blog Content */}
      <section className="py-16 bg-light">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-xl font-bold mb-4 border-b border-gray-light pb-2">Catégories</h3>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => handleCategoryChange('')}
                      className={`w-full text-left py-2 px-3 rounded-md hover:bg-light transition-colors flex justify-between items-center ${selectedCategory === '' ? 'bg-light text-primary font-medium' : ''}`}
                    >
                      <span>Toutes les catégories</span>
                      <span className="text-sm bg-gray-light px-2 py-1 rounded-full">
                        {posts.length}
                      </span>
                    </button>
                  </li>
                  {categories.map(category => (
                    <li key={category._id}>
                      <button
                        onClick={() => handleCategoryChange(category.slug)}
                        className={`w-full text-left py-2 px-3 rounded-md hover:bg-light transition-colors flex justify-between items-center ${selectedCategory === category.slug ? 'bg-light text-primary font-medium' : ''}`}
                      >
                        <span>{category.name}</span>
                        <span className="text-sm bg-gray-light px-2 py-1 rounded-full">
                          {category.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-xl font-bold mb-4 border-b border-gray-light pb-2">Articles récents</h3>
                <ul className="space-y-4">
                  {posts.slice(0, 4).map(post => (
                    <li key={`recent-${post._id}`} className="flex gap-3">
                      <Link to={`/post/${post.slug}`} className="shrink-0 w-20 h-20 overflow-hidden rounded">
                        <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                      </Link>
                      <div>
                        <h4 className="font-medium line-clamp-2 text-sm">
                          <Link to={`/post/${post.slug}`} className="hover:text-primary transition-colors">
                            {post.title}
                          </Link>
                        </h4>
                        <span className="text-xs text-gray-dark">
                          {new Date(post.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-primary text-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-4">Newsletter</h3>
                <p className="mb-4">Restez informé de nos dernières publications</p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="w-full px-4 py-2 rounded-md text-dark"
                  />
                  <button 
                    type="submit" 
                    className="w-full bg-white text-primary py-2 rounded-md hover:bg-white/90 transition-colors"
                  >
                    S'abonner
                  </button>
                </form>
              </div>
            </div>
            
            {/* Main Content */}
            <div className="lg:w-3/4">
              {loading ? (
                <div className="text-center py-12">
                  <FaSpinner className="animate-spin text-4xl text-primary mx-auto mb-4" />
                  <p>Chargement des articles...</p>
                </div>
              ) : posts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                    {posts.map(post => (
                      <PostCard key={post._id} post={post} />
                    ))}
                  </div>
                  
                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center mt-12">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          disabled={currentPage === 1}
                          className={`w-10 h-10 flex items-center justify-center rounded-full ${
                            currentPage === 1
                              ? 'bg-gray-light text-gray-dark cursor-not-allowed'
                              : 'bg-white text-primary hover:bg-primary hover:text-white transition-colors'
                          }`}
                        >
                          &lt;
                        </button>
                        
                        {Array.from({ length: totalPages }).map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentPage(index + 1)}
                            className={`w-10 h-10 flex items-center justify-center rounded-full ${
                              currentPage === index + 1
                                ? 'bg-primary text-white'
                                : 'bg-white text-primary hover:bg-primary hover:text-white transition-colors'
                            }`}
                          >
                            {index + 1}
                          </button>
                        ))}
                        
                        <button
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          disabled={currentPage === totalPages}
                          className={`w-10 h-10 flex items-center justify-center rounded-full ${
                            currentPage === totalPages
                              ? 'bg-gray-light text-gray-dark cursor-not-allowed'
                              : 'bg-white text-primary hover:bg-primary hover:text-white transition-colors'
                          }`}
                        >
                          &gt;
                        </button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12 bg-white rounded-lg shadow-md">
                  <h2 className="text-2xl font-bold mb-4">Aucun article trouvé</h2>
                  <p className="text-gray-dark mb-6">
                    Aucun article ne correspond à vos critères de recherche.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('');
                    }}
                    className="btn btn-primary"
                  >
                    Voir tous les articles
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;