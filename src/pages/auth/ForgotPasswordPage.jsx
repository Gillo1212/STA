// client/src/pages/auth/ForgotPasswordPage.jsx
// Demande de réinitialisation de mot de passe - montée hors du Layout.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaEnvelope, FaArrowLeft, FaPaperPlane } from 'react-icons/fa';
import AuthLayout from '../../components/auth/AuthLayout';

const AUTH_IMG = '/images/auth-forgot.jpg';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) { toast.error('Adresse email invalide.'); return; }
    setIsLoading(true);
    // À brancher : POST /api/auth/forgot-password { email }.
    setTimeout(() => {
      setIsLoading(false);
      setSent(true);
    }, 1200);
  };

  return (
    <AuthLayout
      image={AUTH_IMG}
      heading={<>Un instant<br />d'oubli ?</>}
      tagline="Pas d'inquiétude. Indiquez votre email et nous vous envoyons un lien pour réinitialiser votre mot de passe."
    >
      {sent ? (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-nature/15 text-nature flex items-center justify-center text-2xl">
            <FaPaperPlane />
          </div>
          <h1 className="text-2xl font-bold mb-3">Vérifiez votre boîte mail</h1>
          <p className="text-gray-dark mb-2">
            Si un compte est associé à <span className="font-medium text-dark">{email}</span>, vous recevrez un lien de réinitialisation dans quelques minutes.
          </p>
          <p className="text-sm text-gray-dark mb-8">Pensez à vérifier vos spams.</p>
          <button onClick={() => setSent(false)} className="text-sm text-primary hover:underline mb-6 block mx-auto">
            Renvoyer ou modifier l'adresse
          </button>
          <Link to="/login" className="btn btn-outline w-full">Retour à la connexion</Link>
        </motion.div>
      ) : (
        <>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Mot de passe oublié</h1>
            <p className="text-gray-dark">Saisissez l'email de votre compte pour recevoir un lien de réinitialisation.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">Adresse email</label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-medium" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="votre@email.com" className="input input-icon" />
              </div>
            </div>

            <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading} className="btn btn-primary w-full">
              {isLoading ? 'Envoi en cours…' : 'Envoyer le lien'}
            </motion.button>
          </form>

          <Link to="/login" className="mt-6 inline-flex items-center gap-2 text-sm text-gray-dark hover:text-primary">
            <FaArrowLeft /> Retour à la connexion
          </Link>
        </>
      )}
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
