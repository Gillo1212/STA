// client/src/pages/BookingPage.jsx
// Tunnel de réservation multi-étapes, générique pour une expérience OU un circuit.
// Route : /reservation/:type/:slug   (type = 'experience' | 'circuit')
// Frontend uniquement : le PAIEMENT est SIMULÉ (intégration Wave/Orange Money à venir).
import { useState, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaArrowLeft, FaArrowRight, FaCheck, FaCheckCircle, FaRegCalendarAlt, FaUsers,
  FaMobileAlt, FaCreditCard, FaLock, FaMapMarkerAlt,
} from 'react-icons/fa';
import { formatPrice, formatDate } from '../utils/format';
import { getExperienceBySlug } from '../data/experiences';
import { getCircuitBySlug } from '../data/circuits';

const STEPS = ['Détails', 'Voyageur', 'Paiement', 'Confirmation'];
const COMMISSION = 0.15;

const PAYMENTS = [
  { value: 'wave', label: 'Wave', desc: 'Paiement mobile', icon: FaMobileAlt },
  { value: 'orange', label: 'Orange Money', desc: 'Paiement mobile', icon: FaMobileAlt },
  { value: 'card', label: 'Carte bancaire', desc: 'Visa / Mastercard', icon: FaCreditCard },
];

// Normalise une expérience ou un circuit vers un modèle commun pour le tunnel.
const normalize = (type, slug) => {
  if (type === 'circuit') {
    const c = getCircuitBySlug(slug);
    if (!c) return null;
    return {
      kind: 'circuit', title: c.title, image: c.coverImage, slug: c.slug,
      pricePerPerson: c.price, maxPeople: c.groupSize, dates: c.departures,
      meta: `${c.durationDays} jours / ${c.nights} nuits`, location: c.regionLabel,
      detailPath: `/circuit/${c.slug}`, dateLabel: 'Date de départ',
    };
  }
  const e = getExperienceBySlug(slug);
  if (!e) return null;
  return {
    kind: 'experience', title: e.title, image: e.coverImage, slug: e.slug,
    pricePerPerson: e.price, maxPeople: e.capacity, dates: e.availability,
    meta: e.category?.name, location: `${e.location?.place}, ${e.location?.region}`,
    detailPath: `/experience/${e.slug}`, dateLabel: 'Date',
  };
};

const makeRef = () =>
  `STA-${Date.now().toString(36).toUpperCase().slice(-4)}${Math.random().toString(36).toUpperCase().slice(2, 4)}`;

const BookingPage = () => {
  const { type, slug } = useParams();
  const [params] = useSearchParams();

  const item = useMemo(() => normalize(type, slug), [type, slug]);

  const [step, setStep] = useState(0);
  const [booking, setBooking] = useState({
    date: params.get('date') || '',
    people: Math.max(1, parseInt(params.get('people'), 10) || 1),
    firstName: '', lastName: '', email: '', phone: '', notes: '',
    payment: '',
  });
  const [reference, setReference] = useState('');

  if (!item) {
    return (
      <section className="pt-40 pb-24 text-center container">
        <div className="text-6xl mb-4">🧭</div>
        <h1 className="text-3xl font-bold mb-3">Réservation impossible</h1>
        <p className="text-gray-dark mb-6">L'élément à réserver est introuvable.</p>
        <Link to="/experiences" className="btn btn-primary">Voir le catalogue</Link>
      </section>
    );
  }

  const set = (patch) => setBooking((b) => ({ ...b, ...patch }));
  const subtotal = item.pricePerPerson * booking.people;
  const commission = Math.round(subtotal * COMMISSION);
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateStep = () => {
    if (step === 0) {
      if (!booking.date) { toast.error('Choisissez une date.'); return false; }
    }
    if (step === 1) {
      if (!booking.firstName.trim() || !booking.lastName.trim()) { toast.error('Indiquez votre nom et prénom.'); return false; }
      if (!emailRe.test(booking.email)) { toast.error('Adresse email invalide.'); return false; }
      if (!booking.phone.trim()) { toast.error('Indiquez un numéro de téléphone.'); return false; }
    }
    if (step === 2) {
      if (!booking.payment) { toast.error('Choisissez un moyen de paiement.'); return false; }
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step === 2) {
      // Paiement simulé → on génère la réservation.
      setReference(makeRef());
      // À brancher : POST /api/bookings + initiation paiement Wave/Orange Money.
      toast.success('Réservation confirmée ! (paiement simulé)');
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const input = 'input';

  return (
    <section className="pt-28 pb-20 bg-light min-h-screen">
      <div className="container max-w-5xl">
        <Link to={item.detailPath} className="inline-flex items-center gap-2 text-sm text-gray-dark hover:text-primary mb-6">
          <FaArrowLeft /> Retour au détail
        </Link>

        {/* Stepper */}
        <div className="flex items-center justify-between mb-10 max-w-2xl mx-auto">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  i < step ? 'bg-nature text-white' : i === step ? 'bg-primary text-white' : 'bg-white text-gray-medium border border-gray-light'
                }`}>
                  {i < step ? <FaCheck className="text-xs" /> : i + 1}
                </div>
                <span className={`mt-2 text-xs font-medium hidden sm:block ${i === step ? 'text-primary' : 'text-gray-dark'}`}>{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`h-0.5 flex-1 mx-2 ${i < step ? 'bg-nature' : 'bg-gray-light'}`} />}
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Contenu de l'étape */}
          <div className="lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-sm p-6 md:p-8"
              >
                {/* Étape 0 - Détails */}
                {step === 0 && (
                  <>
                    <h2 className="mb-6">Détails de la réservation</h2>
                    <label className="block text-sm font-medium mb-1.5">{item.dateLabel}</label>
                    <select value={booking.date} onChange={(e) => set({ date: e.target.value })}
                      className="w-full rounded-xl border border-gray-light px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-primary/30">
                      <option value="">Choisir une date…</option>
                      {item.dates.map((d) => <option key={d} value={d}>{formatDate(d)}</option>)}
                    </select>

                    <label className="block text-sm font-medium mb-1.5">Nombre de voyageurs</label>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => set({ people: Math.max(1, booking.people - 1) })}
                        className="w-11 h-11 rounded-full border border-gray-light text-lg font-bold text-primary hover:bg-light disabled:opacity-40" disabled={booking.people <= 1}>−</button>
                      <span className="text-lg font-semibold w-10 text-center">{booking.people}</span>
                      <button type="button" onClick={() => set({ people: Math.min(item.maxPeople, booking.people + 1) })}
                        className="w-11 h-11 rounded-full border border-gray-light text-lg font-bold text-primary hover:bg-light disabled:opacity-40" disabled={booking.people >= item.maxPeople}>+</button>
                      <span className="text-sm text-gray-dark ml-1">max {item.maxPeople} personnes</span>
                    </div>
                  </>
                )}

                {/* Étape 1 - Voyageur */}
                {step === 1 && (
                  <>
                    <h2 className="mb-6">Vos coordonnées</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Prénom</label>
                        <input className={input} value={booking.firstName} onChange={(e) => set({ firstName: e.target.value })} placeholder="Votre prénom" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Nom</label>
                        <input className={input} value={booking.lastName} onChange={(e) => set({ lastName: e.target.value })} placeholder="Votre nom" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Email</label>
                        <input type="email" className={input} value={booking.email} onChange={(e) => set({ email: e.target.value })} placeholder="votre@email.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Téléphone</label>
                        <input type="tel" className={input} value={booking.phone} onChange={(e) => set({ phone: e.target.value })} placeholder="+221 …" />
                      </div>
                    </div>
                    <label className="block text-sm font-medium mb-1.5">Demandes particulières <span className="text-gray-medium font-normal">(optionnel)</span></label>
                    <textarea className={`${input} resize-none`} rows={3} value={booking.notes} onChange={(e) => set({ notes: e.target.value })} placeholder="Régime alimentaire, accessibilité, occasion spéciale…" />
                  </>
                )}

                {/* Étape 2 - Paiement */}
                {step === 2 && (
                  <>
                    <h2 className="mb-2">Paiement</h2>
                    <div className="flex items-start gap-2 text-sm text-secondary-dark bg-secondary/10 rounded-xl px-4 py-3 mb-6">
                      <FaLock className="mt-0.5 shrink-0" />
                      <span>Paiement <strong>simulé</strong> pour cette démo. L'intégration <strong>Wave</strong> et <strong>Orange Money</strong> arrive bientôt - aucun montant ne sera débité.</span>
                    </div>
                    <label className="block text-sm font-medium mb-3">Moyen de paiement</label>
                    <div className="space-y-3">
                      {PAYMENTS.map(({ value, label, desc, icon: Icon }) => {
                        const active = booking.payment === value;
                        return (
                          <button key={value} type="button" onClick={() => set({ payment: value })} aria-pressed={active}
                            className={`w-full flex items-center gap-3 rounded-xl border-2 p-4 text-left transition-colors ${active ? 'border-primary bg-primary/5' : 'border-gray-light hover:border-primary/40'}`}>
                            <Icon className={`text-xl ${active ? 'text-primary' : 'text-gray-medium'}`} />
                            <div className="flex-grow">
                              <div className="font-semibold text-sm text-dark">{label}</div>
                              <div className="text-xs text-gray-dark">{desc}</div>
                            </div>
                            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${active ? 'border-primary' : 'border-gray-light'}`}>
                              {active && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* Étape 3 - Confirmation */}
                {step === 3 && (
                  <div className="text-center py-6">
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="w-20 h-20 mx-auto mb-5 rounded-full bg-nature/15 text-nature flex items-center justify-center text-4xl">
                      <FaCheckCircle />
                    </motion.div>
                    <h2 className="mb-3">Réservation confirmée !</h2>
                    <p className="text-gray-dark mb-1">Merci {booking.firstName}, votre demande a bien été enregistrée.</p>
                    <p className="text-gray-dark mb-6">Un email de confirmation sera envoyé à <span className="font-medium text-dark">{booking.email}</span>.</p>
                    <div className="inline-block bg-light rounded-xl px-6 py-4 mb-8">
                      <div className="text-xs text-gray-dark mb-1">Référence de réservation</div>
                      <div className="text-2xl font-bold text-primary tracking-wider">{reference}</div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                      <Link to={item.kind === 'circuit' ? '/circuits' : '/experiences'} className="btn btn-outline">
                        {item.kind === 'circuit' ? 'Voir d\'autres circuits' : 'Voir d\'autres expériences'}
                      </Link>
                      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                {step < 3 && (
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-light">
                    {step > 0 ? (
                      <button onClick={back} className="inline-flex items-center gap-2 text-sm font-medium text-gray-dark hover:text-primary">
                        <FaArrowLeft /> Précédent
                      </button>
                    ) : <span />}
                    <button onClick={next} className="btn btn-primary">
                      {step === 2 ? 'Confirmer et payer' : 'Continuer'} <FaArrowRight />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Récapitulatif */}
          <div className="lg:w-1/3">
            <div className="lg:sticky lg:top-24 bg-white rounded-2xl shadow-sm overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-36 object-cover" />
              <div className="p-5">
                <span className="text-2xs font-semibold uppercase tracking-wider text-accent">{item.meta}</span>
                <h3 className="text-lg font-bold mt-1 mb-3 leading-snug">{item.title}</h3>
                <ul className="space-y-2 text-sm text-gray-dark mb-4">
                  <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-secondary-dark" /> {item.location}</li>
                  <li className="flex items-center gap-2"><FaRegCalendarAlt className="text-secondary-dark" /> {booking.date ? formatDate(booking.date) : 'Date à choisir'}</li>
                  <li className="flex items-center gap-2"><FaUsers className="text-secondary-dark" /> {booking.people} voyageur{booking.people > 1 ? 's' : ''}</li>
                </ul>
                <div className="space-y-2 text-sm border-t border-gray-light pt-4">
                  <div className="flex justify-between text-gray-dark">
                    <span>{formatPrice(item.pricePerPerson)} × {booking.people}</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-dark text-lg">
                    <span>Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <p className="text-2xs text-gray-medium">Dont commission plateforme {Math.round(COMMISSION * 100)} % ({formatPrice(commission)}) reversée au fonctionnement du service.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingPage;
