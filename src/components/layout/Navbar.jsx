// client/src/components/layout/Navbar.jsx
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import Logo from '../../assets/images/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);
  
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="container py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center" onClick={closeMenu}>
          <img src={Logo} alt="SeneTech Adventures" className="h-12" />
        </Link>
        
        <nav className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={({ isActive }) => 
            isActive ? "text-primary font-medium" : "text-dark hover:text-primary font-medium"
          }>
            Accueil
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => 
            isActive ? "text-primary font-medium" : "text-dark hover:text-primary font-medium"
          }>
            Catégories
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => 
            isActive ? "text-primary font-medium" : "text-dark hover:text-primary font-medium"
          }>
            À propos
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => 
            isActive ? "text-primary font-medium" : "text-dark hover:text-primary font-medium"
          }>
            Contact
          </NavLink>
          
          <div className="flex items-center space-x-4">
            <Link to="/login" className="btn btn-outline btn-sm">
              Connexion
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              S'inscrire
            </Link>
          </div>
        </nav>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden text-dark focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-light">
          <div className="container py-4 flex flex-col space-y-4">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium py-2" : "text-dark hover:text-primary font-medium py-2"
              }
              onClick={closeMenu}
            >
              Accueil
            </NavLink>
            <NavLink 
              to="/categories" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium py-2" : "text-dark hover:text-primary font-medium py-2"
              }
              onClick={closeMenu}
            >
              Catégories
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium py-2" : "text-dark hover:text-primary font-medium py-2"
              }
              onClick={closeMenu}
            >
              À propos
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium py-2" : "text-dark hover:text-primary font-medium py-2"
              }
              onClick={closeMenu}
            >
              Contact
            </NavLink>
            
            <div className="flex flex-col space-y-3 pt-3 border-t border-gray-light">
              <Link to="/login" className="btn btn-outline w-full" onClick={closeMenu}>
                Connexion
              </Link>
              <Link to="/register" className="btn btn-primary w-full" onClick={closeMenu}>
                S'inscrire
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;