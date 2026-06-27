// client/src/pages/CircuitsPage.jsx
// Catalogue des circuits touristiques (séjours multi-jours).
import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRoute, FaTimes } from 'react-icons/fa';
import CircuitCard from '../components/circuits/CircuitCard';
import { stagger } from '../utils/motion';
import { circuits as allCircuits } from '../data/circuits';
import { regions } from '../data/experiences';

const DURATIONS = [
  { value: '', label: 'Toutes durées' },
  { value: 'short', label: '1 à 3 jours' },
  { value: 'mid', label: '4 à 6 jours' },
  { value: 'long', label: '7 jours et +' },
];

const CircuitsPage = () => {
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState('');
  const [duration, setDuration] = useState('');

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [region, duration]);

  const filtered = useMemo(() => {
    let list = [...allCircuits];
    if (region) list = list.filter((c) => c.regions.includes(region));
    if (duration === 'short') list = list.filter((c) => c.durationDays <= 3);
    if (duration === 'mid') list = list.filter((c) => c.durationDays >= 4 && c.durationDays <= 6);
    if (duration === 'long') list = list.filter((c) => c.durationDays >= 7);
    return list;
  }, [region, duration]);

  const hasFilters = region || duration;
  const reset = () => { setRegion(''); setDuration(''); };

  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-gradient-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-40" />
        <div className="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-secondary/20 blur-3xl" />
        <div className="container relative text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white text-sm font-medium mb-5">
            <FaRoute className="text-secondary" /> Séjours clés en main
          </span>
          <h1 className="text-white mb-4">Circuits touristiques</h1>
          <p className="text-lg text-white/85">
            Des itinéraires de plusieurs jours, pensés et accompagnés par des guides locaux.
            Transport, hébergement et expériences inclus - il ne vous reste qu'à voyager.
          </p>
        </div>
      </section>

      {/* Filtres */}
      <section className="py-12">
        <div className="container">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-2">
              <button onClick={() => setRegion('')}
                className={`px-3.5 py-1.5 rounded-full text-sm transition-colors ${region === '' ? 'bg-primary text-white' : 'bg-light text-dark hover:bg-gray-light'}`}>
                Toutes les régions
              </button>
              {regions.map((r) => (
                <button key={r._id} onClick={() => setRegion(r.slug)}
                  className={`px-3.5 py-1.5 rounded-full text-sm transition-colors ${region === r.slug ? 'bg-primary text-white' : 'bg-light text-dark hover:bg-gray-light'}`}>
                  {r.name}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <label htmlFor="duration" className="text-gray-dark">Durée :</label>
              <select id="duration" value={duration} onChange={(e) => setDuration(e.target.value)}
                className="rounded-full border border-gray-light bg-white px-4 py-2 text-dark focus:outline-none focus:ring-2 focus:ring-primary/30">
                {DURATIONS.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-dark">
              {loading ? 'Chargement…' : `${filtered.length} circuit${filtered.length > 1 ? 's' : ''}`}
            </p>
            {hasFilters && (
              <button onClick={reset} className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline">
                <FaTimes /> Réinitialiser
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden">
                  <div className="h-60 skeleton" />
                  <div className="p-6 space-y-3"><div className="h-4 skeleton w-2/3" /><div className="h-6 skeleton" /><div className="h-16 skeleton" /></div>
                </div>
              ))}
            </div>
          ) : filtered.length > 0 ? (
            <AnimatePresence mode="wait">
              <motion.div key={`${region}-${duration}`} variants={stagger(0.08)} initial="hidden" animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filtered.map((c) => <CircuitCard key={c._id} circuit={c} />)}
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
              <div className="text-6xl mb-4">🗺️</div>
              <h2 className="text-2xl font-bold mb-3">Aucun circuit trouvé</h2>
              <p className="text-gray-dark mb-6">Aucun circuit ne correspond à vos critères.</p>
              <button onClick={reset} className="btn btn-primary">Voir tous les circuits</button>
            </div>
          )}

          {/* Lien vers expériences à la carte */}
          <div className="mt-16 relative overflow-hidden rounded-3xl bg-light px-6 py-12 text-center">
            <h2 className="mb-3">Plutôt à la carte ?</h2>
            <p className="text-gray-dark mb-6 max-w-xl mx-auto">
              Composez votre séjour vous-même en réservant des expériences indépendantes, région par région.
            </p>
            <Link to="/experiences" className="btn btn-primary">Voir les expériences</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CircuitsPage;
