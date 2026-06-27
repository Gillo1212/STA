// client/src/components/layout/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import Logo from '../../assets/images/logo.png';
import LogoWhite from '../../assets/images/logo-white.png';

const navLinks = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/experiences', label: 'Expériences' },
  { to: '/circuits', label: 'Circuits' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Mode "clair sur fond sombre" : uniquement sur la home, en haut de page, menu fermé
  const transparent = pathname === '/' && !scrolled && !isOpen;
  const solid = !transparent;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        solid ? 'bg-white/90 backdrop-blur-xl shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container flex justify-between items-center">
        <Link to="/" className="flex items-center shrink-0" onClick={closeMenu}>
          <img
            src={transparent ? LogoWhite : Logo}
            alt="SeneTech Adventures"
            className={`transition-all duration-300 ${solid ? 'h-10' : 'h-12'}`}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  transparent
                    ? isActive ? 'text-white' : 'text-white/80 hover:text-white'
                    : isActive ? 'text-primary' : 'text-dark hover:text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className={`absolute inset-0 -z-10 rounded-full ${transparent ? 'bg-white/20' : 'bg-primary/10'}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/login" className={`btn btn-sm ${transparent ? 'btn-light bg-white/15 text-white shadow-none hover:bg-white/25' : 'btn-outline'}`}>
            Connexion
          </Link>
          <Link to="/register" className={`btn btn-sm ${transparent ? 'btn-secondary' : 'btn-primary'}`}>
            S'inscrire
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden w-10 h-10 flex items-center justify-center ${transparent ? 'text-white' : 'text-dark'}`}
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-gray-light"
          >
            <div className="container py-5 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block py-3 px-4 rounded-xl font-medium transition-colors ${
                        isActive ? 'bg-primary/10 text-primary' : 'text-dark hover:bg-light'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <div className="flex flex-col gap-3 pt-4 mt-2 border-t border-gray-light">
                <Link to="/login" className="btn btn-outline w-full" onClick={closeMenu}>Connexion</Link>
                <Link to="/register" className="btn btn-primary w-full" onClick={closeMenu}>S'inscrire</Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
