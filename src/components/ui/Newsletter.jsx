// client/src/components/ui/Newsletter.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaPaperPlane, FaEnvelopeOpenText } from 'react-icons/fa';

/**
 * Bloc d'inscription newsletter réutilisable.
 * variant: "card" (encart sidebar), "banner" (large CTA), "inline" (compact footer)
 */
const Newsletter = ({ variant = 'card' }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulation d'appel API (à brancher sur /api/newsletter)
    setTimeout(() => {
      setLoading(false);
      setEmail('');
      toast.success('Merci ! Votre inscription est confirmée.', { icon: '🎉' });
    }, 1000);
  };

  if (variant === 'banner') {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
        <input
          type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre adresse email"
          className="flex-grow px-5 py-3.5 rounded-full text-dark placeholder:text-gray-medium focus:outline-none focus:ring-4 focus:ring-white/30"
        />
        <button type="submit" disabled={loading} className="btn btn-secondary whitespace-nowrap">
          {loading ? 'Inscription…' : <>S'inscrire <FaPaperPlane /></>}
        </button>
      </form>
    );
  }

  if (variant === 'inline') {
    return (
      <form onSubmit={handleSubmit} className="flex">
        <input
          type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre email"
          className="flex-grow px-4 py-2.5 rounded-l-full text-dark text-sm focus:outline-none"
        />
        <button type="submit" disabled={loading} aria-label="S'inscrire"
          className="bg-secondary text-dark px-4 rounded-r-full hover:bg-secondary-light transition-colors">
          <FaPaperPlane />
        </button>
      </form>
    );
  }

  // card
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-sunset text-white p-7 shadow-glow">
      <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-xl" />
      <FaEnvelopeOpenText className="text-3xl text-secondary mb-3" />
      <h3 className="text-xl font-bold mb-2 text-white">Newsletter</h3>
      <p className="text-white/80 text-sm mb-4">Recevez nos meilleurs récits directement par email.</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="Votre email"
          className="w-full px-4 py-3 rounded-xl text-dark placeholder:text-gray-medium focus:outline-none focus:ring-4 focus:ring-white/30"
        />
        <button type="submit" disabled={loading} className="btn btn-light w-full">
          {loading ? 'Inscription…' : "S'abonner"}
        </button>
      </form>
    </div>
  );
};

export default Newsletter;
