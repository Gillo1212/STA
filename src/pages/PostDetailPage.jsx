// client/src/pages/PostDetailPage.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaCalendarAlt, FaUser, FaEye, FaTags, FaShare, FaFacebookF, FaTwitter, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

const PostDetailPage = () => {
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        // In a real implementation, fetch post from API
        // const response = await axios.get(`/api/posts/${slug}`);
        // setPost(response.data);
        
        // Simulate API call for demo
        setTimeout(() => {
          // Using sample post data
          const samplePost = {
            _id: '1',
            title: 'La renaissance du tourisme durable au Sénégal',
            slug: 'tourisme-durable-senegal',
            content: `<p>Le Sénégal, avec ses paysages variés allant des plages dorées aux savanes sauvages, a toujours été une destination prisée des voyageurs en quête d'authenticité. Cependant, comme dans de nombreux pays, le tourisme de masse a souvent laissé les communautés locales en marge des bénéfices économiques tout en impactant négativement l'environnement.</p>
                     <h2>L'émergence d'un nouveau modèle touristique</h2>
                     <p>Aujourd'hui, une transformation profonde est en cours dans le secteur touristique sénégalais. À la croisée de la tradition et de l'innovation numérique, un nouveau modèle émerge : le tourisme collaboratif facilité par la technologie.</p>
                     <p>Ce modèle repose sur plusieurs principes fondamentaux :</p>
                     <ul>
                       <li><strong>Connexion directe</strong> entre voyageurs et communautés locales</li>
                       <li><strong>Partage équitable</strong> des retombées économiques</li>
                       <li><strong>Préservation active</strong> du patrimoine culturel et naturel</li>
                       <li><strong>Expériences authentiques</strong> et personnalisées</li>
                     </ul>
                     <h2>La technologie au service de l'authenticité</h2>
                     <p>Paradoxalement, c'est grâce aux avancées technologiques que ce retour à l'authenticité devient possible à grande échelle. Les plateformes numériques permettent désormais aux guides locaux, artisans, et petites structures d'hébergement de se connecter directement avec les voyageurs du monde entier.</p>
                     <p>Les innovations clés qui transforment le paysage touristique sénégalais incluent :</p>
                     <h3>Applications mobiles communautaires</h3>
                     <p>Des applications permettant aux habitants de devenir guides-entrepreneurs, de créer leurs propres expériences touristiques et de les commercialiser directement.</p>
                     <h3>Réalité augmentée culturelle</h3>
                     <p>Technologies qui enrichissent la découverte du patrimoine en superposant des informations historiques et culturelles lors des visites de sites.</p>
                     <h3>Paiements mobiles inclusifs</h3>
                     <p>Systèmes permettant aux acteurs locaux sans compte bancaire traditionnel de recevoir des paiements via les services financiers mobiles très répandus au Sénégal.</p>
                     <h3>Certification blockchain d'authenticité</h3>
                     <p>Traçabilité des produits artisanaux garantissant leur origine et permettant aux artisans de toucher une juste rémunération.</p>`,
            excerpt: 'Découvrez comment les innovations numériques permettent de préserver l\'authenticité culturelle tout en offrant des expériences immersives aux voyageurs.',
            coverImage: 'https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
            author: {
              _id: '1',
              name: 'Mariama Diop',
              avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
              bio: 'Passionnée de tourisme durable et d\'innovation sociale. Guide locale et entrepreneure tech.'
            },
            categories: [
              {
                _id: '1',
                name: 'Écotourisme',
                slug: 'ecotourisme',
                type: 'nature'
              },
              {
                _id: '2',
                name: 'Innovation',
                slug: 'innovation',
                type: 'culture'
              }
            ],
            tags: ['tourisme durable', 'innovation', 'communautés locales', 'technologie'],
            createdAt: '2025-07-15T00:00:00.000Z',
            updatedAt: '2025-07-16T00:00:00.000Z',
            viewCount: 842,
            commentCount: 24,
            comments: [
              {
                _id: '1',
                user: {
                  _id: '2',
                  name: 'Thomas Klein',
                  avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
                },
                content: 'Article très inspirant ! J\'ai visité le Sénégal l\'année dernière et j\'ai pu constater cette évolution du tourisme. Les expériences avec les guides locaux ont été les moments forts de mon voyage.',
                createdAt: '2025-07-16T00:00:00.000Z'
              },
              {
                _id: '2',
                user: {
                  _id: '3',
                  name: 'Fatou Ndiaye',
                  avatar: 'https://randomuser.me/api/portraits/women/22.jpg'
                },
                content: 'En tant que Sénégalaise de la diaspora, je suis ravie de voir ce type d\'initiative qui valorise notre culture tout en créant des opportunités économiques pour nos communautés.',
                createdAt: '2025-07-17T00:00:00.000Z'
              }
            ]
          };
          setPost(samplePost);
          
          // Sample related posts
          const sampleRelatedPosts = [
            {
              _id: '2',
              title: 'Les 5 principes du tourisme responsable au Sénégal',
              slug: 'principes-tourisme-responsable',
              excerpt: 'Guide pratique pour un voyage éthique et durable au Sénégal.',
              coverImage: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
              author: { name: 'Amadou Sow' },
              createdAt: '2025-07-05T00:00:00.000Z'
            },
            {
              _id: '3',
              title: 'Comment la technologie transforme le tourisme en Afrique',
              slug: 'technologie-tourisme-afrique',
              excerpt: 'Les innovations qui changent la façon dont nous découvrons le continent.',
              coverImage: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
              author: { name: 'Pierre Durand' },
              createdAt: '2025-06-20T00:00:00.000Z'
            },
            {
              _id: '4',
              title: 'Réalité augmentée : l\'avenir des visites culturelles',
              slug: 'realite-augmentee-visites-culturelles',
              excerpt: 'Comment la RA enrichit l\'expérience des visiteurs dans les sites historiques.',
              coverImage: 'https://images.unsplash.com/photo-1551739440-5dd934d3a94a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
              author: { name: 'Fatou Diop' },
              createdAt: '2025-06-12T00:00:00.000Z'
            }
          ];
          setRelatedPosts(sampleRelatedPosts);
          
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching post:', error);
        setLoading(false);
      }
    };
    
    fetchPost();
    
    // Scroll to top when navigating to this page
    window.scrollTo(0, 0);
  }, [slug]);
  
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };
  
  if (loading) {
    return (
      <div className="container py-16">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            <div className="h-10 bg-gray-light animate-pulse rounded-md w-3/4"></div>
            <div className="h-6 bg-gray-light animate-pulse rounded-md w-1/2"></div>
            <div className="h-96 bg-gray-light animate-pulse rounded-md"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-light animate-pulse rounded-md"></div>
              <div className="h-4 bg-gray-light animate-pulse rounded-md"></div>
              <div className="h-4 bg-gray-light animate-pulse rounded-md"></div>
              <div className="h-4 bg-gray-light animate-pulse rounded-md"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  if (!post) {
    return (
      <div className="container py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-4">Article non trouvé</h1>
          <p className="mb-8">L'article que vous recherchez n'existe pas ou a été supprimé.</p>
          <Link to="/blog" className="btn btn-primary">
            Retour aux articles
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <>
      {/* Post Header */}
      <section className="relative h-[500px]">
        <div className="absolute inset-0">
          <img 
            src={post.coverImage} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 flex flex-col justify-end h-full pb-16">
          <div className="max-w-3xl text-white">
            {post.categories?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {post.categories.map((category) => (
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
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center text-sm gap-4">
              <div className="flex items-center">
                <FaCalendarAlt className="mr-2 text-secondary" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
              
              {post.author && (
                <div className="flex items-center">
                  <FaUser className="mr-2 text-secondary" />
                  <span>{post.author.name}</span>
                </div>
              )}
              
              <div className="flex items-center">
                <FaEye className="mr-2 text-secondary" />
                <span>{post.viewCount} vues</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Post Content */}
      <section className="py-16 bg-light">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-md p-6 md:p-10">
                <div 
                  className="prose prose-lg max-w-none mb-10"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
                
                {/* Tags */}
                {post.tags?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 border-t border-gray-light pt-6 mb-6">
                    <FaTags className="text-primary" />
                    {post.tags.map((tag, index) => (
                      <Link
                        key={index}
                        to={`/tag/${tag}`}
                        className="px-3 py-1 bg-gray-light text-gray-dark text-sm rounded-full hover:bg-primary hover:text-white transition-colors"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                )}
                
                {/* Share */}
                <div className="border-t border-gray-light pt-6 mb-10">
                  <h4 className="font-bold mb-4 flex items-center">
                    <FaShare className="mr-2 text-primary" />
                    Partager cet article
                  </h4>
                  <div className="flex space-x-3">
                    <a 
                      href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#3b5998] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      <FaFacebookF />
                    </a>
                    <a 
                      href={`https://twitter.com/intent/tweet?url=${window.location.href}&text=${post.title}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#1da1f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      <FaTwitter />
                    </a>
                    <a 
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      <FaLinkedinIn />
                    </a>
                    <a 
                      href={`https://wa.me/?text=${post.title} ${window.location.href}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-[#25d366] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                    >
                      <FaWhatsapp />
                    </a>
                  </div>
                </div>
                
                {/* Author */}
                {post.author && (
                  <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-light p-6 rounded-lg mb-10">
                    {post.author.avatar && (
                      <img 
                        src={post.author.avatar} 
                        alt={post.author.name} 
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
                      />
                    )}
                    <div className="text-center sm:text-left">
                      <h3 className="text-xl font-bold mb-2">À propos de l'auteur</h3>
                      <h4 className="text-primary font-medium mb-3">{post.author.name}</h4>
                      {post.author.bio && <p>{post.author.bio}</p>}
                    </div>
                  </div>
                )}
                
                {/* Comments */}
                {post.comments?.length > 0 && (
                  <div className="border-t border-gray-light pt-10">
                    <h3 className="text-2xl font-bold mb-6">Commentaires ({post.commentCount})</h3>
                    <div className="space-y-6">
                      {post.comments.map(comment => (
                        <div key={comment._id} className="flex gap-4">
                          {comment.user.avatar && (
                            <img 
                              src={comment.user.avatar} 
                              alt={comment.user.name}
                              className="w-12 h-12 rounded-full object-cover shrink-0"
                            />
                          )}
                          <div className="bg-light p-4 rounded-lg w-full">
                            <div className="flex justify-between items-center mb-2">
                              <h4 className="font-bold">{comment.user.name}</h4>
                              <span className="text-sm text-gray-dark">
                                {formatDate(comment.createdAt)}
                              </span>
                            </div>
                            <p>{comment.content}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Comment Form */}
                    <div className="mt-10">
                      <h3 className="text-xl font-bold mb-4">Laisser un commentaire</h3>
                      <form className="space-y-4">
                        <textarea 
                          className="w-full p-4 border border-gray-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          rows="4"
                          placeholder="Votre commentaire"
                        ></textarea>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input 
                            type="text" 
                            placeholder="Votre nom"
                            className="p-4 border border-gray-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <input 
                            type="email" 
                            placeholder="Votre email"
                            className="p-4 border border-gray-light rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <button type="submit" className="btn btn-primary">
                          Publier le commentaire
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/3">
              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                  <h3 className="text-xl font-bold mb-6 border-b border-gray-light pb-2">Articles similaires</h3>
                  <div className="space-y-6">
                    {relatedPosts.map(relatedPost => (
                      <div key={relatedPost._id} className="group">
                        <Link to={`/post/${relatedPost.slug}`}>
                          <div className="mb-3 overflow-hidden rounded-lg">
                            <img 
                              src={relatedPost.coverImage} 
                              alt={relatedPost.title} 
                              className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                            />
                          </div>
                        </Link>
                        <div>
                          <h4 className="font-bold mb-2 line-clamp-2">
                            <Link to={`/post/${relatedPost.slug}`} className="hover:text-primary transition-colors">
                              {relatedPost.title}
                            </Link>
                          </h4>
                          <div className="flex justify-between text-sm text-gray-dark">
                            <span>{formatDate(relatedPost.createdAt)}</span>
                            <span>{relatedPost.author.name}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Newsletter */}
              <div className="bg-primary text-white rounded-lg shadow-md p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">Newsletter</h3>
                <p className="mb-4">Ne manquez aucun de nos nouveaux articles et conseils de voyage</p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="w-full px-4 py-3 rounded-md text-dark"
                  />
                  <button 
                    type="submit" 
                    className="w-full bg-white text-primary py-3 rounded-md hover:bg-white/90 transition-colors"
                  >
                    S'abonner
                  </button>
                </form>
              </div>
              
              {/* Tags Cloud */}
              {post.tags?.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-4 border-b border-gray-light pb-2">Tags populaires</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <Link
                        key={index}
                        to={`/tag/${tag}`}
                        className="px-3 py-1 bg-gray-light text-gray-dark text-sm rounded-full hover:bg-primary hover:text-white transition-colors"
                      >
                        {tag}
                      </Link>
                    ))}
                    <Link
                      to="/tags"
                      className="px-3 py-1 bg-secondary text-primary text-sm rounded-full hover:bg-secondary/90 transition-colors"
                    >
                      Voir tous les tags
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PostDetailPage;