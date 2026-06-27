// client/src/pages/ExperienceDetailPage.jsx
// Détail d'une expérience : galerie, programme, profil du guide, bloc de réservation.
// Le bouton « Réserver » envoie vers le tunnel de réservation (/reservation/experience/:slug).
import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  FaMapMarkerAlt, FaRegClock, FaUsers, FaStar, FaGlobe, FaCheck, FaArrowLeft, FaArrowRight,
} from 'react-icons/fa';
import ExperienceCard from '../components/experiences/ExperienceCard';
import SectionTitle from '../components/ui/SectionTitle';
import { fadeUp, stagger } from '../utils/motion';
import { badgeClass, formatPrice, formatDuration, formatDate } from '../utils/format';
import { getExperienceBySlug, getRelatedExperiences } from '../data/experiences';

const ExperienceDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const experience = getExperienceBySlug(slug);

  const [activeImg, setActiveImg] = useState(0);
  const [date, setDate] = useState('');
  const [people, setPeople] = useState(1);

  const related = useMemo(() => getRelatedExperiences(slug, 3), [slug]);

  if (!experience) {
    return (
      <section className="pt-40 pb-24 text-center container">
        <div className="text-6xl mb-4">🧭</div>
        <h1 className="text-3xl font-bold mb-3">Expérience introuvable</h1>
        <p className="text-gray-dark mb-6">Cette expérience n'existe pas ou n'est plus disponible.</p>
        <Link to="/experiences" className="btn btn-primary">Voir le catalogue</Link>
      </section>
    );
  }

  const { title, description, images, coverImage, category, location, duration, price, capacity,
    rating, reviewCount, languages, includes, program, guide, availability } = experience;

  const gallery = images?.length ? images : [coverImage];
  const COMMISSION = 0.15; // commission plateforme (plan d'affaires)
  const subtotal = price * people;

  const handleBooking = (e) => {
    e.preventDefault();
    if (!date) { toast.error('Choisissez une date de départ.'); return; }
    // Vers le tunnel de réservation, en pré-remplissant date et nombre de voyageurs.
    const params = new URLSearchParams({ date, people: String(people) });
    navigate(`/reservation/experience/${slug}?${params}`);
  };

  return (
    <>
      {/* Fil d'Ariane + titre */}
      <section className="pt-28 pb-8 bg-light">
        <div className="container">
          <Link to="/experiences" className="inline-flex items-center gap-2 text-sm text-gray-dark hover:text-primary mb-5">
            <FaArrowLeft /> Toutes les expériences
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className={`badge ${badgeClass(category.type)}`}>{category.name}</span>
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-dark"><FaMapMarkerAlt className="text-primary" /> {location.place}, {location.region}</span>
          </div>
          <h1 className="max-w-3xl">{title}</h1>
          <div className="flex flex-wrap items-center gap-5 mt-4 text-sm text-gray-dark">
            <span className="inline-flex items-center gap-1.5 font-semibold text-dark"><FaStar className="text-secondary" /> {rating.toFixed(1)} <span className="font-normal text-gray-dark">({reviewCount} avis)</span></span>
            <span className="inline-flex items-center gap-1.5"><FaRegClock className="text-secondary-dark" /> {formatDuration(duration)}</span>
            <span className="inline-flex items-center gap-1.5"><FaUsers className="text-secondary-dark" /> {capacity} pers. max</span>
            <span className="inline-flex items-center gap-1.5"><FaGlobe className="text-secondary-dark" /> {languages.join(' · ')}</span>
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
                      <button
                        key={img} onClick={() => setActiveImg(i)}
                        className={`h-20 w-28 rounded-xl overflow-hidden ring-2 transition ${i === activeImg ? 'ring-primary' : 'ring-transparent opacity-70 hover:opacity-100'}`}
                      >
                        <img src={img} alt={`${title} ${i + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h2 className="mb-4">À propos de cette expérience</h2>
                <p className="text-gray-dark leading-relaxed text-lg">{description}</p>
              </div>

              {/* Ce qui est inclus */}
              {includes?.length > 0 && (
                <div>
                  <h2 className="mb-4">Ce qui est inclus</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {includes.map((item) => (
                      <li key={item} className="flex items-center gap-3 bg-light rounded-xl px-4 py-3">
                        <span className="w-6 h-6 rounded-full bg-nature/15 text-nature flex items-center justify-center shrink-0"><FaCheck className="text-xs" /></span>
                        <span className="text-sm text-dark">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Programme */}
              {program?.length > 0 && (
                <div>
                  <h2 className="mb-6">Le programme</h2>
                  <ol className="relative border-l-2 border-gray-light ml-3 space-y-7">
                    {program.map((step) => (
                      <li key={step.time} className="ml-6">
                        <span className="absolute -left-[11px] w-5 h-5 rounded-full bg-gradient-primary ring-4 ring-white" />
                        <div className="text-xs font-semibold text-primary mb-1">{step.time}</div>
                        <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                        <p className="text-sm text-gray-dark">{step.desc}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Profil du guide */}
              <div className="bg-light rounded-2xl p-6 md:p-8">
                <h2 className="mb-5">Votre guide</h2>
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <img src={guide.avatar} alt={guide.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-white shrink-0" />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold">{guide.name}</h3>
                      <span className="badge badge-nature">Guide vérifié</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-dark mb-3">
                      <span className="inline-flex items-center gap-1.5"><FaStar className="text-secondary" /> {guide.rating.toFixed(1)} ({guide.reviewCount} avis)</span>
                      <span className="inline-flex items-center gap-1.5"><FaMapMarkerAlt className="text-primary" /> {guide.region}</span>
                      <span className="inline-flex items-center gap-1.5"><FaGlobe className="text-secondary-dark" /> {guide.languages.join(' · ')}</span>
                    </div>
                    <p className="text-gray-dark text-sm leading-relaxed">{guide.bio}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloc réservation (sticky) */}
            <div className="lg:w-1/3">
              <div className="lg:sticky lg:top-24">
                <form onSubmit={handleBooking} className="bg-white rounded-2xl shadow-xl border border-gray-light p-6">
                  <div className="flex items-baseline gap-1.5 mb-5">
                    <span className="text-3xl font-bold text-primary">{formatPrice(price)}</span>
                    <span className="text-gray-dark text-sm">/ personne</span>
                  </div>

                  <label className="block text-sm font-medium text-dark mb-1.5">Date de départ</label>
                  <select
                    value={date} onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-gray-light px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    <option value="">Choisir une date…</option>
                    {availability.map((d) => (
                      <option key={d} value={d}>{formatDate(d)}</option>
                    ))}
                  </select>

                  <label className="block text-sm font-medium text-dark mb-1.5">Voyageurs</label>
                  <div className="flex items-center gap-3 mb-5">
                    <button type="button" onClick={() => setPeople((p) => Math.max(1, p - 1))}
                      className="w-10 h-10 rounded-full border border-gray-light text-lg font-bold text-primary hover:bg-light disabled:opacity-40" disabled={people <= 1}>−</button>
                    <span className="text-lg font-semibold w-8 text-center">{people}</span>
                    <button type="button" onClick={() => setPeople((p) => Math.min(capacity, p + 1))}
                      className="w-10 h-10 rounded-full border border-gray-light text-lg font-bold text-primary hover:bg-light disabled:opacity-40" disabled={people >= capacity}>+</button>
                    <span className="text-xs text-gray-dark ml-1">max {capacity}</span>
                  </div>

                  <div className="space-y-2 text-sm border-t border-gray-light pt-4 mb-4">
                    <div className="flex justify-between text-gray-dark">
                      <span>{formatPrice(price)} × {people}</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-dark text-base">
                      <span>Total</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <p className="text-2xs text-gray-medium">Dont commission plateforme {Math.round(COMMISSION * 100)} %. Paiement Wave / Orange Money à venir.</p>
                  </div>

                  <button type="submit" className="btn btn-primary w-full justify-center">Réserver</button>
                  <p className="text-2xs text-center text-gray-dark mt-3">Vous ne serez débité qu'après confirmation du guide.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expériences liées */}
      {related.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container">
            <SectionTitle eyebrow="À découvrir aussi" title="Expériences similaires" align="left" />
            <motion.div
              variants={stagger(0.08)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8"
            >
              {related.map((exp) => (
                <motion.div key={exp._id} variants={fadeUp}>
                  <ExperienceCard experience={exp} />
                </motion.div>
              ))}
            </motion.div>
            <div className="text-center mt-10">
              <Link to="/experiences" className="link-underline inline-flex items-center gap-1">
                Voir toutes les expériences <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default ExperienceDetailPage;
