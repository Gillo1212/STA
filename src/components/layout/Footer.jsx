// client/src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import LogoWhite from '../../assets/images/logo-white.png';

const Footer = () => {
  return (
    <footer className="bg-dark text-gray-light">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="inline-block mb-6">
              <img src={LogoWhite} alt="SeneTech Adventures" className="h-12" />
            </Link>
            <p className="mb-6">
              La première plateforme numérique de tourisme collaboratif au Sénégal qui connecte directement les voyageurs aux communautés locales.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <FaTwitter />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <FaInstagram />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-white hover:bg-primary transition-colors">
                <FaLinkedinIn />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Liens rapides</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-white hover:pl-1 transition-all">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white hover:pl-1 transition-all">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-white hover:pl-1 transition-all">
                  Catégories
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:pl-1 transition-all">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white hover:pl-1 transition-all">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Informations</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/legal" className="hover:text-white hover:pl-1 transition-all">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white hover:pl-1 transition-all">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white hover:pl-1 transition-all">
                  Conditions d'utilisation
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-white hover:pl-1 transition-all">
                  Politique de cookies
                </Link>
              </li>
              <li>
                <Link to="/sitemap" className="hover:text-white hover:pl-1 transition-all">
                  Plan du site
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Newsletter</h3>
            <p className="mb-4">
              Inscrivez-vous pour recevoir nos dernières actualités et offres spéciales.
            </p>
            <form className="mb-4">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-grow px-4 py-2 rounded-l-full focus:outline-none text-dark"
                />
                <button 
                  type="submit" 
                  className="bg-primary text-white px-4 py-2 rounded-r-full hover:bg-primary/90 transition-colors"
                >
                  S'inscrire
                </button>
              </div>
            </form>
            <p className="text-sm">
              En vous inscrivant, vous acceptez notre <Link to="/privacy-policy" className="text-white hover:underline">politique de confidentialité</Link>.
            </p>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-dark/30 py-6">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} SeneTech Adventures. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;