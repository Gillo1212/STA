// client/src/components/auth/AuthLayout.jsx
// Coque commune aux pages d'authentification : plein écran, panneau visuel + logo,
// SANS header/footer global (ces pages sont montées hors du Layout principal).
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import Logo from '../../assets/images/logo.png';
import LogoWhite from '../../assets/images/logo-white.png';

const AuthLayout = ({
  image,
  accent = 'from-primary/80 to-dark/85',
  heading,
  tagline,
  children,
}) => (
  <main className="min-h-screen flex items-stretch bg-white">
    {/* Visuel (desktop) */}
    <div className="hidden lg:block lg:w-1/2 relative">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="relative h-full flex flex-col justify-between p-12 text-white">
        <Link to="/">
          <img src={LogoWhite} alt="SeneTech Adventures" className="h-12" />
        </Link>
        <div>
          <h2 className="text-white text-4xl font-bold mb-3 leading-tight">{heading}</h2>
          {tagline && <p className="text-white/80 max-w-md">{tagline}</p>}
        </div>
      </div>
    </div>

    {/* Contenu */}
    <div className="w-full lg:w-1/2 flex flex-col p-6 sm:p-10">
      <div className="flex items-center justify-between">
        <Link to="/" className="lg:hidden">
          <img src={Logo} alt="SeneTech Adventures" className="h-10" />
        </Link>
        <Link to="/" className="ml-auto inline-flex items-center gap-2 text-sm text-gray-dark hover:text-primary transition-colors">
          <FaArrowLeft /> Retour à l'accueil
        </Link>
      </div>

      <div className="flex-grow flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="w-full max-w-md py-10"
        >
          {children}
        </motion.div>
      </div>
    </div>
  </main>
);

export default AuthLayout;
