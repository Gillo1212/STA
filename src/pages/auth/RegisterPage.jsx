// client/src/pages/auth/RegisterPage.jsx
// Page d'inscription - montée hors du Layout (pas de header/footer global).
// Deux parcours distincts selon le rôle :
//  - Voyageur : informations de compte simples.
//  - Guide    : profil professionnel + JUSTIFICATIF D'APTITUDE obligatoire
//    (diplôme / certification), car le guide doit prouver ses compétences avant validation.
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaCompass, FaMapMarkedAlt,
  FaMapMarkerAlt, FaBriefcase, FaGraduationCap, FaFileUpload, FaCheckCircle, FaTimes,
} from 'react-icons/fa';
import AuthLayout from '../../components/auth/AuthLayout';
import { regions, experienceCategories } from '../../data/experiences';

const AUTH_IMG = '/images/auth-register.jpg';

const ROLES = [
  { value: 'voyageur', label: 'Voyageur', desc: 'Réserver des expériences', icon: FaCompass },
  { value: 'guide', label: 'Guide', desc: 'Proposer mes expériences', icon: FaMapMarkedAlt },
];

const LANGUAGES = ['Français', 'Wolof', 'Anglais', 'Diola', 'Sérère', 'Peul', 'Mandingue'];

const DOC_MAX_MB = 5;
const DOC_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    role: 'voyageur',
    name: '', email: '', password: '', confirmPassword: '',
    // Champs guide
    region: '', languages: [], specialty: '', experienceYears: '', bio: '',
  });
  const [document, setDocument] = useState(null); // { name, size } du justificatif
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const isGuide = formData.role === 'guide';

  const setRole = (role) => { setFormData((f) => ({ ...f, role })); setErrors({}); };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: null });
  };

  const toggleLanguage = (lang) => {
    setFormData((f) => ({
      ...f,
      languages: f.languages.includes(lang) ? f.languages.filter((l) => l !== lang) : [...f.languages, lang],
    }));
    if (errors.languages) setErrors({ ...errors, languages: null });
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!DOC_TYPES.includes(file.type)) { toast.error('Format accepté : PDF, JPG ou PNG.'); return; }
    if (file.size > DOC_MAX_MB * 1024 * 1024) { toast.error(`Fichier trop lourd (max ${DOC_MAX_MB} Mo).`); return; }
    setDocument({ name: file.name, size: file.size });
    if (errors.document) setErrors({ ...errors, document: null });
  };

  const validate = () => {
    const err = {};
    if (!formData.name.trim()) err.name = 'Le nom est requis';
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email || !emailRe.test(formData.email)) err.email = 'Adresse email invalide';
    if (formData.password.length < 6) err.password = 'Au moins 6 caractères';
    if (formData.password !== formData.confirmPassword) err.confirmPassword = 'Les mots de passe ne correspondent pas';
    // Champs spécifiques au guide
    if (isGuide) {
      if (!formData.region) err.region = "Indiquez votre région d'activité";
      if (formData.languages.length === 0) err.languages = 'Sélectionnez au moins une langue';
      if (!formData.specialty) err.specialty = 'Choisissez votre spécialité';
      if (!document) err.document = 'Un justificatif d\'aptitude est obligatoire';
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) { toast.error('Veuillez corriger les erreurs du formulaire.'); return; }
    setIsLoading(true);
    // À brancher : POST /api/auth/register (multipart si guide : upload du justificatif via multer).
    setTimeout(() => {
      setIsLoading(false);
      if (isGuide) {
        toast.success('Demande guide envoyée ! Dossier en cours de vérification. (démo)', { icon: '📋' });
      } else {
        toast.success('Compte créé ! Vérifiez votre email. (démo)', { icon: '🎉' });
      }
      navigate(`/verify-email?email=${encodeURIComponent(formData.email)}`);
    }, 1200);
  };

  const field = (name, label, type, Icon, opts = {}) => {
    const { show, toggle, placeholder } = opts;
    const isPwd = type === 'password' || opts.isPwd;
    return (
      <div>
        <label className="block text-sm font-medium mb-1.5">{label}</label>
        <div className="relative">
          <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-medium" />
          <input
            type={isPwd ? (show ? 'text' : 'password') : type}
            name={name} value={formData[name]} onChange={handleChange} placeholder={placeholder}
            className={`input input-icon ${isPwd ? 'pr-11' : ''} ${errors[name] ? 'border-culture focus:border-culture focus:ring-culture/10' : ''}`}
          />
          {isPwd && (
            <button type="button" onClick={toggle} aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-medium hover:text-primary">
              {show ? <FaEyeSlash /> : <FaEye />}
            </button>
          )}
        </div>
        {errors[name] && <p className="mt-1 text-sm text-culture">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <AuthLayout
      image={AUTH_IMG}
      accent="from-accent/80 to-dark/85"
      heading={isGuide ? <>Devenez<br />guide-partenaire</> : <>Rejoignez<br />l'aventure</>}
      tagline={isGuide
        ? "Partagez votre savoir-faire, fixez vos prix et touchez des voyageurs du monde entier. Votre dossier est vérifié avant publication."
        : "Créez votre compte et faites partie de la communauté du tourisme collaboratif au Sénégal."}
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Inscription</h1>
        <p className="text-gray-dark">Créez un compte pour rejoindre SeneTech Adventures.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Choix du rôle */}
        <div>
          <label className="block text-sm font-medium mb-1.5">Je m'inscris en tant que</label>
          <div className="grid grid-cols-2 gap-3">
            {ROLES.map(({ value, label, desc, icon: Icon }) => {
              const active = formData.role === value;
              return (
                <button
                  key={value} type="button" onClick={() => setRole(value)} aria-pressed={active}
                  className={`flex flex-col items-start gap-1 rounded-xl border-2 p-3.5 text-left transition-colors ${active ? 'border-primary bg-primary/5' : 'border-gray-light hover:border-primary/40'}`}
                >
                  <Icon className={`text-lg ${active ? 'text-primary' : 'text-gray-medium'}`} />
                  <span className="font-semibold text-sm text-dark">{label}</span>
                  <span className="text-xs text-gray-dark">{desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Informations de compte (communes) */}
        {field('name', 'Nom complet', 'text', FaUser, { placeholder: 'Votre nom complet' })}
        {field('email', 'Adresse email', 'email', FaEnvelope, { placeholder: 'votre@email.com' })}
        {field('password', 'Mot de passe', 'password', FaLock, { isPwd: true, show: showPassword, toggle: () => setShowPassword((v) => !v), placeholder: 'Au moins 6 caractères' })}
        {field('confirmPassword', 'Confirmer le mot de passe', 'password', FaLock, { isPwd: true, show: showConfirm, toggle: () => setShowConfirm((v) => !v), placeholder: 'Confirmez votre mot de passe' })}

        {/* ===== Section GUIDE uniquement ===== */}
        <AnimatePresence initial={false}>
          {isGuide && (
            <motion.div
              key="guide-fields"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-4 pt-2 mt-2 border-t border-gray-light">
                <div className="flex items-center gap-2 pt-2">
                  <span className="w-7 h-7 rounded-full bg-accent/15 text-accent flex items-center justify-center"><FaBriefcase className="text-xs" /></span>
                  <h2 className="text-base font-bold">Profil professionnel</h2>
                </div>

                {/* Région d'activité */}
                <div>
                  <label className="block text-sm font-medium mb-1.5">Région d'activité principale</label>
                  <div className="relative">
                    <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-medium z-10" />
                    <select
                      name="region" value={formData.region} onChange={handleChange}
                      className={`input input-icon appearance-none ${errors.region ? 'border-culture focus:border-culture focus:ring-culture/10' : ''}`}
                    >
                      <option value="">Choisir une région…</option>
                      {regions.map((r) => <option key={r._id} value={r.slug}>{r.name}</option>)}
                    </select>
                  </div>
                  {errors.region && <p className="mt-1 text-sm text-culture">{errors.region}</p>}
                </div>

                {/* Spécialité */}
                <div>
                  <label className="block text-sm font-medium mb-1.5">Spécialité (type d'expériences)</label>
                  <div className="relative">
                    <FaCompass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-medium z-10" />
                    <select
                      name="specialty" value={formData.specialty} onChange={handleChange}
                      className={`input input-icon appearance-none ${errors.specialty ? 'border-culture focus:border-culture focus:ring-culture/10' : ''}`}
                    >
                      <option value="">Choisir une spécialité…</option>
                      {experienceCategories.map((c) => <option key={c._id} value={c.slug}>{c.name}</option>)}
                    </select>
                  </div>
                  {errors.specialty && <p className="mt-1 text-sm text-culture">{errors.specialty}</p>}
                </div>

                {/* Langues parlées */}
                <div>
                  <label className="block text-sm font-medium mb-1.5">Langues parlées</label>
                  <div className="flex flex-wrap gap-2">
                    {LANGUAGES.map((lang) => {
                      const active = formData.languages.includes(lang);
                      return (
                        <button
                          key={lang} type="button" onClick={() => toggleLanguage(lang)} aria-pressed={active}
                          className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${active ? 'bg-primary text-white border-primary' : 'bg-white text-dark border-gray-light hover:border-primary/40'}`}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>
                  {errors.languages && <p className="mt-1 text-sm text-culture">{errors.languages}</p>}
                </div>

                {/* Années d'expérience (optionnel) */}
                <div>
                  <label className="block text-sm font-medium mb-1.5">Années d'expérience <span className="text-gray-medium font-normal">(optionnel)</span></label>
                  <input
                    type="number" name="experienceYears" min="0" max="60" value={formData.experienceYears} onChange={handleChange}
                    placeholder="Ex. 5" className="input"
                  />
                </div>

                {/* Présentation (optionnel) */}
                <div>
                  <label className="block text-sm font-medium mb-1.5">Présentation <span className="text-gray-medium font-normal">(optionnel)</span></label>
                  <textarea
                    name="bio" value={formData.bio} onChange={handleChange} rows={3}
                    placeholder="Parlez de votre parcours, vos spécialités, votre région…" className="input resize-none"
                  />
                </div>

                {/* Justificatif d'aptitude (OBLIGATOIRE) */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="w-7 h-7 rounded-full bg-accent/15 text-accent flex items-center justify-center"><FaGraduationCap className="text-xs" /></span>
                  <h2 className="text-base font-bold">Justificatif d'aptitude</h2>
                </div>
                <p className="text-sm text-gray-dark -mt-2">
                  Diplôme, certification de guide, attestation de formation ou équivalent. Vérifié par notre équipe avant l'activation de votre compte guide.
                </p>

                {document ? (
                  <div className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 ${errors.document ? 'border-culture' : 'border-nature/40 bg-nature/5'}`}>
                    <FaCheckCircle className="text-nature shrink-0" />
                    <div className="min-w-0 flex-grow">
                      <p className="text-sm font-medium text-dark truncate">{document.name}</p>
                      <p className="text-xs text-gray-dark">{(document.size / 1024).toFixed(0)} Ko</p>
                    </div>
                    <button type="button" onClick={() => setDocument(null)} aria-label="Retirer le fichier" className="text-gray-medium hover:text-culture shrink-0">
                      <FaTimes />
                    </button>
                  </div>
                ) : (
                  <label className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 cursor-pointer transition-colors ${errors.document ? 'border-culture' : 'border-gray-light hover:border-primary/50 hover:bg-light'}`}>
                    <FaFileUpload className="text-2xl text-primary" />
                    <span className="text-sm font-medium text-dark">Déposer votre justificatif</span>
                    <span className="text-xs text-gray-dark">PDF, JPG ou PNG - max {DOC_MAX_MB} Mo</span>
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFile} className="hidden" />
                  </label>
                )}
                {errors.document && <p className="mt-1 text-sm text-culture">{errors.document}</p>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <label className="flex items-start gap-2 text-sm text-gray-dark">
          <input type="checkbox" required className="mt-1 h-4 w-4 text-primary rounded border-gray-light focus:ring-primary" />
          <span>J'accepte les <Link to="/terms" className="text-primary hover:underline">conditions d'utilisation</Link> et la <Link to="/privacy-policy" className="text-primary hover:underline">politique de confidentialité</Link>.</span>
        </label>

        <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading} className="btn btn-primary w-full">
          {isLoading ? 'Envoi en cours…' : isGuide ? 'Envoyer ma demande de guide' : 'Créer mon compte'}
        </motion.button>
      </form>

      <p className="mt-6 text-center text-gray-dark">
        Déjà un compte ? <Link to="/login" className="text-primary font-medium hover:underline">Se connecter</Link>
      </p>
    </AuthLayout>
  );
};

export default RegisterPage;
