// client/src/pages/AboutPage.jsx
import { Link } from 'react-router-dom';
import { FaLeaf, FaLightbulb, FaHandsHelping } from 'react-icons/fa';
import SectionTitle from '../components/ui/SectionTitle';
import ScrollReveal from '../components/ui/ScrollReveal';
import { motion } from 'framer-motion';
import { stagger, fadeUp } from '../utils/motion';

const values = [
  { icon: FaLeaf, title: 'Authenticité', text: "Des expériences véritables qui reflètent la richesse culturelle du Sénégal, loin des sentiers battus." },
  { icon: FaLightbulb, title: 'Innovation', text: 'Le potentiel des technologies numériques au service d\'expériences immersives et accessibles à tous.' },
  { icon: FaHandsHelping, title: 'Impact social', text: 'Des retombées économiques directes pour les communautés locales et la préservation de leur patrimoine.' },
];

const team = [
  { name: 'Camel Nadège Manga', role: 'Directeur Opérationnel', img: 'https://randomuser.me/api/portraits/men/32.jpg', bio: 'Expert en tourisme durable avec un réseau local étendu et une expérience internationale.' },
  { name: 'Justine Nzally', role: 'Directrice Marketing', img: 'https://randomuser.me/api/portraits/women/65.jpg', bio: 'Spécialiste en marketing et relation client, expérience dans le secteur de l\'hôtellerie.' },
  { name: 'Gilbert Nadieline', role: 'Directeur Technique', img: 'https://randomuser.me/api/portraits/men/75.jpg', bio: 'Développeur spécialisé en applications web, automatisation et systèmes d\'information.' },
];

const AboutPage = () => (
  <>
    {/* Header */}
    <section className="relative pt-32 pb-20 bg-gradient-sunset text-white overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-40" />
      <div className="container relative text-center max-w-3xl mx-auto">
        <span className="eyebrow block text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-3">Notre projet</span>
        <h1 className="text-white mb-4">À propos de SeneTech Adventures</h1>
        <p className="text-lg text-white/85">La première plateforme numérique de tourisme collaboratif au Sénégal.</p>
      </div>
    </section>

    {/* Histoire */}
    <section className="py-20">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal className="space-y-5">
            <span className="eyebrow text-xs font-semibold uppercase tracking-[0.2em] text-accent">Notre histoire</span>
            <h2>La technologie comme pont entre tradition et innovation</h2>
            <p className="text-gray-dark">
              SeneTech Adventures est né d'une vision commune : créer une plateforme qui connecte directement les
              voyageurs aux communautés locales sénégalaises, en utilisant la technologie comme pont entre tradition
              et innovation.
            </p>
            <p className="text-gray-dark">
              Fondée en janvier 2025 par Camel, Justine et Gilbert, notre startup ambitionne de révolutionner le
              tourisme au Sénégal en proposant une approche plus inclusive, durable et authentique.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15} className="relative">
            <div className="absolute -inset-3 bg-gradient-gold rounded-3xl rotate-3 opacity-20" />
            <img
              src="/images/about.jpg"
              alt="Équipe SeneTech Adventures" className="relative rounded-2xl w-full h-[420px] object-cover shadow-xl"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>

    {/* Vision & Mission */}
    <section className="py-16 bg-white">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-7">
        <ScrollReveal className="bg-light rounded-2xl p-8 border-l-4 border-primary">
          <h3 className="text-2xl font-bold mb-3 text-primary">Notre Vision</h3>
          <p className="text-gray-dark">Devenir la référence du tourisme digital communautaire en Afrique de l'Ouest d'ici 5 ans, en alliant technologie et authenticité culturelle.</p>
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="bg-light rounded-2xl p-8 border-l-4 border-secondary-dark">
          <h3 className="text-2xl font-bold mb-3 text-primary">Notre Mission</h3>
          <p className="text-gray-dark">Démocratiser l'accès au marché touristique pour les communautés locales tout en enrichissant l'expérience des voyageurs grâce au numérique.</p>
        </ScrollReveal>
      </div>
    </section>

    {/* Valeurs */}
    <section className="py-20">
      <div className="container">
        <SectionTitle eyebrow="Ce qui nous guide" title="Nos valeurs" />
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {values.map(({ icon: Icon, title, text }) => (
            <motion.div key={title} variants={fadeUp} className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
              <div className="w-16 h-16 rounded-2xl bg-gradient-primary text-white flex items-center justify-center mx-auto mb-5 text-2xl shadow-glow">
                <Icon />
              </div>
              <h3 className="text-xl font-bold mb-3">{title}</h3>
              <p className="text-gray-dark text-sm">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Équipe */}
    <section className="py-20 bg-white">
      <div className="container">
        <SectionTitle eyebrow="Les fondateurs" title="Notre équipe" />
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((m) => (
            <motion.div key={m.name} variants={fadeUp} className="text-center group">
              <div className="relative mx-auto mb-5 w-40 h-40">
                <div className="absolute inset-0 rounded-full bg-gradient-gold rotate-6 opacity-30 group-hover:rotate-12 transition-transform" />
                <img src={m.img} alt={m.name} className="relative w-40 h-40 rounded-full object-cover ring-4 ring-white shadow-lg" />
              </div>
              <h3 className="text-xl font-bold">{m.name}</h3>
              <p className="text-primary font-medium mb-2 text-sm">{m.role}</p>
              <p className="text-sm text-gray-dark max-w-xs mx-auto">{m.bio}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20">
      <div className="container">
        <ScrollReveal className="relative overflow-hidden rounded-3xl bg-gradient-sunset px-6 py-16 text-center text-white shadow-glow">
          <div className="absolute inset-0 bg-noise opacity-40" />
          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-white mb-4">Rejoignez l'aventure</h2>
            <p className="text-white/85 mb-8">
              Voyageur en quête d'authenticité ou guide local souhaitant partager son patrimoine :
              SeneTech Adventures vous ouvre ses portes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/blog" className="btn btn-secondary">Découvrir le blog</Link>
              <Link to="/contact" className="btn btn-light bg-white/15 text-white shadow-none hover:bg-white/25">Nous contacter</Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </>
);

export default AboutPage;
