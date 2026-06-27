// client/src/components/layout/Footer.jsx
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import LogoWhite from '../../assets/images/logo-white.png';
import Newsletter from '../ui/Newsletter';

const socials = [
  { icon: FaFacebookF, href: 'https://facebook.com', label: 'Facebook' },
  { icon: FaTwitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: FaLinkedinIn, href: 'https://linkedin.com', label: 'LinkedIn' },
];

const quickLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/experiences', label: 'Expériences' },
  { to: '/circuits', label: 'Circuits' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
];

const infoLinks = [
  { to: '/legal', label: 'Mentions légales' },
  { to: '/privacy-policy', label: 'Confidentialité' },
  { to: '/terms', label: "Conditions d'utilisation" },
  { to: '/cookies', label: 'Cookies' },
];

const Footer = () => (
  <footer className="relative bg-dark text-gray-light overflow-hidden">
    <div className="absolute inset-0 bg-noise opacity-50 pointer-events-none" />
    <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

    <div className="container relative py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link to="/" className="inline-block mb-5">
            <img src={LogoWhite} alt="SeneTech Adventures" className="h-12" />
          </Link>
          <p className="text-sm text-gray-light/70 mb-6 leading-relaxed">
            La première plateforme numérique de tourisme collaboratif au Sénégal qui connecte
            directement les voyageurs aux communautés locales.
          </p>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white
                           hover:bg-primary hover:-translate-y-1 transition-all duration-300">
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Navigation</h3>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-gray-light/70 hover:text-secondary hover:pl-1.5 transition-all duration-300 inline-block">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info + contact */}
        <div>
          <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Informations</h3>
          <ul className="space-y-3 text-sm mb-6">
            {infoLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-gray-light/70 hover:text-secondary hover:pl-1.5 transition-all duration-300 inline-block">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2.5 text-sm text-gray-light/70">
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-secondary" /> Dakar, Sénégal</li>
            <li className="flex items-center gap-2"><FaEnvelope className="text-secondary" /> contact@sta.com</li>
            <li className="flex items-center gap-2"><FaPhone className="text-secondary" /> +221 77 123 45 67</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-base font-bold text-white mb-5 uppercase tracking-wider">Newsletter</h3>
          <p className="text-sm text-gray-light/70 mb-4">
            Inscrivez-vous pour recevoir nos dernières actualités et offres.
          </p>
          <Newsletter variant="inline" />
        </div>
      </div>
    </div>

    <div className="relative border-t border-white/10">
      <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-light/60">
        <p>&copy; {new Date().getFullYear()} SeneTech Adventures. Tous droits réservés.</p>
        <p>Conçu avec <span className="text-culture">♥</span> au Sénégal</p>
      </div>
    </div>
  </footer>
);

export default Footer;
