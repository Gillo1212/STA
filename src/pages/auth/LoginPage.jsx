// client/src/pages/auth/LoginPage.jsx
// Page de connexion - montée hors du Layout (pas de header/footer global).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import AuthLayout from '../../components/auth/AuthLayout';

const AUTH_IMG = '/images/auth-login.jpg';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // À brancher : POST /api/auth/login (JWT + rôle).
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Connexion réussie ! (démo)');
    }, 1200);
  };

  return (
    <AuthLayout
      image={AUTH_IMG}
      heading={<>Bon retour<br />parmi nous</>}
      tagline="Retrouvez vos expériences réservées, vos échanges avec les guides et la communauté SeneTech Adventures."
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Connexion</h1>
        <p className="text-gray-dark">Accédez à votre compte SeneTech Adventures.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1.5">Adresse email</label>
          <div className="relative">
            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-medium" />
            <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="votre@email.com" className="input input-icon" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Mot de passe</label>
          <div className="relative">
            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-medium" />
            <input type={showPassword ? 'text' : 'password'} name="password" value={formData.password} onChange={handleChange} required placeholder="Votre mot de passe" className="input input-icon pr-11" />
            <button type="button" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-medium hover:text-primary">
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <div className="mt-2 text-right">
            <Link to="/forgot-password" className="text-sm text-primary hover:underline">Mot de passe oublié ?</Link>
          </div>
        </div>

        <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading} className="btn btn-primary w-full">
          {isLoading ? 'Connexion en cours…' : 'Se connecter'}
        </motion.button>
      </form>

      <p className="mt-6 text-center text-gray-dark">
        Pas encore de compte ? <Link to="/register" className="text-primary font-medium hover:underline">Créer un compte</Link>
      </p>
    </AuthLayout>
  );
};

export default LoginPage;
