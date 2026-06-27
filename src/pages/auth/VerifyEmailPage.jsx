// client/src/pages/auth/VerifyEmailPage.jsx
// Confirmation d'inscription : invite à vérifier l'email. Montée hors du Layout.
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaEnvelopeOpenText } from 'react-icons/fa';
import AuthLayout from '../../components/auth/AuthLayout';

const AUTH_IMG = '/images/auth-verify.jpg';

const VerifyEmailPage = () => {
  const [params] = useSearchParams();
  const email = params.get('email');
  const [cooldown, setCooldown] = useState(0);

  const resend = () => {
    if (cooldown > 0) return;
    // À brancher : POST /api/auth/resend-verification { email }.
    toast.success('Email de vérification renvoyé. (démo)');
    setCooldown(30);
    const timer = setInterval(() => {
      setCooldown((c) => {
        if (c <= 1) { clearInterval(timer); return 0; }
        return c - 1;
      });
    }, 1000);
  };

  return (
    <AuthLayout
      image={AUTH_IMG}
      accent="from-primary/80 to-dark/85"
      heading={<>Plus qu'une<br />étape</>}
      tagline="Confirmez votre adresse email pour activer votre compte et commencer l'aventure."
    >
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-secondary/15 text-secondary-dark flex items-center justify-center text-2xl">
          <FaEnvelopeOpenText />
        </div>
        <h1 className="text-3xl font-bold mb-3">Vérifiez votre email</h1>
        <p className="text-gray-dark mb-1">
          Nous avons envoyé un lien de confirmation
          {email ? <> à <span className="font-medium text-dark">{email}</span></> : ' à votre adresse'}.
        </p>
        <p className="text-sm text-gray-dark mb-8">
          Cliquez sur le lien dans l'email pour activer votre compte. Pensez à vérifier vos spams.
        </p>

        <button onClick={resend} disabled={cooldown > 0} className="btn btn-outline w-full mb-3 disabled:opacity-50">
          {cooldown > 0 ? `Renvoyer dans ${cooldown}s` : "Renvoyer l'email de vérification"}
        </button>
        <Link to="/login" className="btn btn-primary w-full">Aller à la connexion</Link>

        <p className="mt-6 text-sm text-gray-dark">
          Mauvaise adresse ? <Link to="/register" className="text-primary hover:underline">Recommencer l'inscription</Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
};

export default VerifyEmailPage;
