// client/src/pages/auth/ResetPasswordPage.jsx
// Réinitialisation du mot de passe via le lien reçu par email (/reset-password/:token).
import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaLock, FaEye, FaEyeSlash, FaCheckCircle } from 'react-icons/fa';
import AuthLayout from '../../components/auth/AuthLayout';

const AUTH_IMG = '/images/auth-reset.jpg';

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const validate = () => {
    const err = {};
    if (formData.password.length < 6) err.password = 'Au moins 6 caractères';
    if (formData.password !== formData.confirmPassword) err.confirmPassword = 'Les mots de passe ne correspondent pas';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) { toast.error('Veuillez corriger les erreurs du formulaire.'); return; }
    setIsLoading(true);
    // À brancher : POST /api/auth/reset-password { token, password }.
    setTimeout(() => {
      setIsLoading(false);
      setDone(true);
      setTimeout(() => navigate('/login'), 2500);
    }, 1200);
  };

  const pwdField = (name, label, show, toggle, placeholder) => (
    <div>
      <label className="block text-sm font-medium mb-1.5">{label}</label>
      <div className="relative">
        <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-medium" />
        <input
          type={show ? 'text' : 'password'} name={name} value={formData[name]} onChange={handleChange} placeholder={placeholder}
          className={`input input-icon pr-11 ${errors[name] ? 'border-culture focus:border-culture focus:ring-culture/10' : ''}`}
        />
        <button type="button" onClick={toggle} aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-medium hover:text-primary">
          {show ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
      {errors[name] && <p className="mt-1 text-sm text-culture">{errors[name]}</p>}
    </div>
  );

  return (
    <AuthLayout
      image={AUTH_IMG}
      accent="from-secondary-dark/80 to-dark/85"
      heading={<>Un nouveau<br />départ</>}
      tagline="Choisissez un nouveau mot de passe sécurisé pour protéger votre compte SeneTech Adventures."
    >
      {done ? (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-nature/15 text-nature flex items-center justify-center text-3xl">
            <FaCheckCircle />
          </div>
          <h1 className="text-2xl font-bold mb-3">Mot de passe modifié</h1>
          <p className="text-gray-dark mb-8">Votre mot de passe a été réinitialisé. Redirection vers la connexion…</p>
          <Link to="/login" className="btn btn-primary w-full">Se connecter maintenant</Link>
        </motion.div>
      ) : (
        <>
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Nouveau mot de passe</h1>
            <p className="text-gray-dark">Choisissez un nouveau mot de passe pour votre compte.</p>
            {!token && (
              <p className="mt-3 text-sm text-culture bg-culture/10 rounded-lg px-3 py-2">
                Lien de réinitialisation invalide ou expiré. Refaites une demande depuis « Mot de passe oublié ».
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {pwdField('password', 'Nouveau mot de passe', showPassword, () => setShowPassword((v) => !v), 'Au moins 6 caractères')}
            {pwdField('confirmPassword', 'Confirmer le mot de passe', showConfirm, () => setShowConfirm((v) => !v), 'Confirmez votre mot de passe')}

            <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading} className="btn btn-primary w-full">
              {isLoading ? 'Mise à jour…' : 'Réinitialiser le mot de passe'}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-gray-dark">
            <Link to="/login" className="text-primary font-medium hover:underline">Retour à la connexion</Link>
          </p>
        </>
      )}
    </AuthLayout>
  );
};

export default ResetPasswordPage;
