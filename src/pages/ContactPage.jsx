// client/src/pages/ContactPage.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import ScrollReveal from '../components/ui/ScrollReveal';

const infos = [
  { icon: FaMapMarkerAlt, title: 'Adresse', lines: ['123 Boulevard de la République', 'Dakar, Sénégal'] },
  { icon: FaPhone, title: 'Téléphone', lines: ['+221 77 123 45 67'] },
  { icon: FaEnvelope, title: 'Email', lines: ['contact@sta.com'] },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      toast.success('Message envoyé ! Nous vous répondrons rapidement.', { icon: '✉️' });
    }, 1200);
  };

  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-gradient-sunset text-white overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-40" />
        <div className="container relative text-center max-w-3xl mx-auto">
          <span className="eyebrow block text-xs font-semibold uppercase tracking-[0.2em] text-secondary mb-3">Parlons-en</span>
          <h1 className="text-white mb-4">Contactez-nous</h1>
          <p className="text-lg text-white/85">Une question, une suggestion ou un partenariat ? Écrivez-nous.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Infos */}
            <ScrollReveal className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-bold mb-6">Nos coordonnées</h2>
                <div className="space-y-5">
                  {infos.map(({ icon: Icon, title, lines }) => (
                    <div key={title} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg shrink-0">
                        <Icon />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{title}</h3>
                        {lines.map((l) => <p key={l} className="text-sm text-gray-dark">{l}</p>)}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-gray-light">
                  <h3 className="font-semibold mb-3">Horaires</h3>
                  <ul className="space-y-2 text-sm text-gray-dark">
                    <li className="flex justify-between"><span>Lun - Ven</span><span>9h00 - 18h00</span></li>
                    <li className="flex justify-between"><span>Samedi</span><span>9h00 - 13h00</span></li>
                    <li className="flex justify-between"><span>Dimanche</span><span className="text-culture">Fermé</span></li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={0.1} className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-1.5">Nom complet</label>
                      <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required className="input" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-1.5">Email</label>
                      <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required className="input" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-1.5">Sujet</label>
                    <input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} required className="input" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
                    <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required className="input resize-none" />
                  </div>
                  <motion.button whileTap={{ scale: 0.98 }} type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
                    {isSubmitting ? 'Envoi en cours…' : <>Envoyer le message <FaPaperPlane /></>}
                  </motion.button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[420px] relative">
        <iframe
          title="Carte Dakar"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15436.82129538818!2d-17.47011535!3d14.72065585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec172f5b3c5bb43%3A0xb17c17d92d5db21f!2sPlateau%2C%20Dakar!5e0!3m2!1sen!2ssn!4v1651834625975!5m2!1sen!2ssn"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
};

export default ContactPage;
