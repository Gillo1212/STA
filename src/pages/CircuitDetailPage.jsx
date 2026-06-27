// client/src/pages/CircuitDetailPage.jsx
// Détail d'un circuit : galerie, points forts, itinéraire jour/jour, inclus, bloc réservation.
import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaMapMarkerAlt, FaRegCalendarAlt, FaUsers, FaStar, FaSignal, FaCheck, FaTimes,
  FaArrowLeft, FaUtensils, FaBed, FaArrowRight,
} from 'react-icons/fa';
import CircuitCard from '../components/circuits/CircuitCard';
import SectionTitle from '../components/ui/SectionTitle';
import { fadeUp, stagger } from '../utils/motion';
import { formatPrice, formatDate } from '../utils/format';
import { getCircuitBySlug, getRelatedCircuits } from '../data/circuits';

const CircuitDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const circuit = getCircuitBySlug(slug);

  const [activeImg, setActiveImg] = useState(0);
  const [departure, setDeparture] = useState('');
  const [people, setPeople] = useState(2);

  const related = useMemo(() => getRelatedCircuits(slug, 3), [slug]);

  if (!circuit) {
    return (
      <section className="pt-40 pb-24 text-center container">
        <div className="text-6xl mb-4">🗺️</div>
        <h1 className="text-3xl font-bold mb-3">Circuit introuvable</h1>
        <p className="text-gray-dark mb-6">Ce circuit n'existe pas ou n'est plus disponible.</p>
        <Link to="/circuits" className="btn btn-primary">Voir les circuits</Link>
      </section>
    );
  }

  const { title, description, images, coverImage, regionLabel, durationDays, nights, price, groupSize,
    difficulty, rating, reviewCount, highlights, itinerary, includes, notIncluded, departures, guide } = circuit;

  const gallery = images?.length ? images : [coverImage];
  const subtotal = price * people;

  const goToBooking = () => {
    const params = new URLSearchParams();
    if (departure) params.set('date', departure);
    params.set('people', String(people));
    navigate(`/reservation/circuit/${slug}?${params}`);
  };

  return (
    <>
      {/* En-tête */}
      <section className="pt-28 pb-8 bg-light">
        <div className="container">
          <Link to="/circuits" className="inline-flex items-center gap-2 text-sm text-gray-dark hover:text-primary mb-5">
            <FaArrowLeft /> Tous les circuits
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-dark text-2xs font-bold uppercase tracking-wider">
              <FaRegCalendarAlt /> {durationDays} jours / {nights} nuits
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-dark"><FaMapMarkerAlt className="text-primary" /> {regionLabel}</span>
          </div>
          <h1 className="max-w-3xl">{title}</h1>
          <div className="flex flex-wrap items-center gap-5 mt-4 text-sm text-gray-dark">
            <span className="inline-flex items-center gap-1.5 font-semibold text-dark"><FaStar className="text-secondary" /> {rating.toFixed(1)} <span className="font-normal text-gray-dark">({reviewCount} avis)</span></span>
            <span className="inline-flex items-center gap-1.5"><FaUsers className="text-secondary-dark" /> {groupSize} pers. max</span>
            <span className="inline-flex items-center gap-1.5"><FaSignal className="text-secondary-dark" /> {difficulty}</span>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Colonne principale */}
            <div className="lg:w-2/3 space-y-12">
              {/* Galerie */}
              <div>
                <div className="relative h-72 md:h-[460px] rounded-2xl overflow-hidden shadow-md">
                  <img src={gallery[activeImg]} alt={title} className="w-full h-full object-cover" />
                </div>
                {gallery.length > 1 && (
                  <div className="flex gap-3 mt-3">
                    {gallery.map((img, i) => (
                      <button key={img} onClick={() => setActiveImg(i)}
                        className={`h-20 w-28 rounded-xl overflow-hidden ring-2 transition ${i === activeImg ? 'ring-primary' : 'ring-transparent opacity-70 hover:opacity-100'}`}>
                        <img src={img} alt={`${title} ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Présentation */}
              <div>
                <h2 className="mb-4">Présentation du circuit</h2>
                <p className="text-gray-dark leading-relaxed text-lg">{description}</p>
              </div>

              {/* Points forts */}
              {highlights?.length > 0 && (
                <div>
                  <h2 className="mb-4">Les temps forts</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3 bg-light rounded-xl px-4 py-3">
                        <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary-dark flex items-center justify-center shrink-0"><FaStar className="text-xs" /></span>
                        <span className="text-sm text-dark">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Itinéraire */}
              <div>
                <h2 className="mb-6">Itinéraire jour par jour</h2>
                <ol className="relative border-l-2 border-gray-light ml-4 space-y-8">
                  {itinerary.map((step) => (
                    <li key={step.day} className="ml-6">
                      <span className="absolute -left-[18px] w-9 h-9 rounded-full bg-gradient-primary ring-4 ring-white flex items-center justify-center text-white text-xs font-bold">
                        J{step.day}
                      </span>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold">{step.title}</h3>
                        <span className="inline-flex items-center gap-1 text-xs text-gray-dark"><FaMapMarkerAlt className="text-primary" /> {step.region}</span>
                      </div>
                      <p className="text-sm text-gray-dark mb-2">{step.desc}</p>
                      <div className="flex flex-wrap gap-4 text-xs text-gray-dark">
                        {step.meals?.length > 0 && (
                          <span className="inline-flex items-center gap-1.5"><FaUtensils className="text-secondary-dark" /> {step.meals.join(', ')}</span>
                        )}
                        <span className="inline-flex items-center gap-1.5">
                          <FaBed className="text-secondary-dark" /> {step.night || 'Fin du circuit'}
                        </span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Inclus / non inclus */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-nature/5 rounded-2xl p-6">
                  <h3 className="text-lg font-bold mb-4">Le prix comprend</h3>
                  <ul className="space-y-2.5">
                    {includes.map((i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-dark">
                        <FaCheck className="text-nature mt-0.5 shrink-0" /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-culture/5 rounded-2xl p-6">
                  <h3 className="text-lg font-bold mb-4">Non compris</h3>
                  <ul className="space-y-2.5">
                    {notIncluded.map((i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-dark">
                        <FaTimes className="text-culture mt-0.5 shrink-0" /> {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Guide */}
              <div className="bg-light rounded-2xl p-6 flex items-center gap-4">
                <img src={guide.avatar} alt={guide.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-white shrink-0" />
                <div>
                  <div className="text-sm text-gray-dark">Circuit accompagné par</div>
                  <div className="font-bold text-lg">{guide.name}</div>
                  <div className="inline-flex items-center gap-1.5 text-sm text-gray-dark"><FaStar className="text-secondary" /> {guide.rating.toFixed(1)} ({guide.reviewCount} avis)</div>
                </div>
              </div>
            </div>

            {/* Bloc réservation (sticky) */}
            <div className="lg:w-1/3">
              <div className="lg:sticky lg:top-24">
                <div className="bg-white rounded-2xl shadow-xl border border-gray-light p-6">
                  <div className="flex items-baseline gap-1.5 mb-1">
                    <span className="text-3xl font-bold text-primary">{formatPrice(price)}</span>
                    <span className="text-gray-dark text-sm">/ personne</span>
                  </div>
                  <p className="text-xs text-gray-dark mb-5">{durationDays} jours / {nights} nuits, tout compris.</p>

                  <label className="block text-sm font-medium text-dark mb-1.5">Date de départ</label>
                  <select value={departure} onChange={(e) => setDeparture(e.target.value)}
                    className="w-full rounded-xl border border-gray-light px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30">
                    <option value="">Choisir un départ…</option>
                    {departures.map((d) => <option key={d} value={d}>{formatDate(d)}</option>)}
                  </select>

                  <label className="block text-sm font-medium text-dark mb-1.5">Voyageurs</label>
                  <div className="flex items-center gap-3 mb-5">
                    <button type="button" onClick={() => setPeople((p) => Math.max(1, p - 1))}
                      className="w-10 h-10 rounded-full border border-gray-light text-lg font-bold text-primary hover:bg-light disabled:opacity-40" disabled={people <= 1}>−</button>
                    <span className="text-lg font-semibold w-8 text-center">{people}</span>
                    <button type="button" onClick={() => setPeople((p) => Math.min(groupSize, p + 1))}
                      className="w-10 h-10 rounded-full border border-gray-light text-lg font-bold text-primary hover:bg-light disabled:opacity-40" disabled={people >= groupSize}>+</button>
                    <span className="text-xs text-gray-dark ml-1">max {groupSize}</span>
                  </div>

                  <div className="flex justify-between font-bold text-dark text-base border-t border-gray-light pt-4 mb-4">
                    <span>Total estimé</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <button onClick={goToBooking} className="btn btn-primary w-full justify-center">Réserver ce circuit</button>
                  <p className="text-2xs text-center text-gray-dark mt-3">Sans paiement immédiat - vous confirmez à l'étape suivante.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Circuits liés */}
      {related.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container">
            <SectionTitle eyebrow="À découvrir aussi" title="Autres circuits" align="left" />
            <motion.div variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
              {related.map((c) => (
                <motion.div key={c._id} variants={fadeUp}><CircuitCard circuit={c} /></motion.div>
              ))}
            </motion.div>
            <div className="text-center mt-10">
              <Link to="/circuits" className="link-underline inline-flex items-center gap-1">
                Voir tous les circuits <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default CircuitDetailPage;
