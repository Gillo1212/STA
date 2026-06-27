// client/src/pages/LegalPage.jsx
import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaFileContract, FaCookieBite, FaBalanceScale, FaArrowRight } from 'react-icons/fa';
import { legalDocs } from '../data/legalContent';

const ICONS = {
  privacy: FaShieldAlt,
  terms: FaFileContract,
  cookies: FaCookieBite,
  legal: FaBalanceScale,
};

/**
 * Page légale générique (mentions légales, confidentialité, CGU, cookies).
 * Le contenu est piloté par `doc` (clé dans data/legalContent.js).
 */
const LegalPage = ({ doc }) => {
  const data = legalDocs[doc];
  const HeaderIcon = ICONS[doc] || FaBalanceScale;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [doc]);

  // Les autres documents légaux, pour la navigation latérale.
  const others = useMemo(
    () => Object.entries(legalDocs).filter(([key]) => key !== doc),
    [doc]
  );

  if (!data) {
    return (
      <div className="pt-32 pb-16 container max-w-3xl text-center">
        <h1 className="text-3xl font-bold mb-4">Document introuvable</h1>
        <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <section className="relative pt-32 pb-16 bg-gradient-sunset text-white overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-40" />
        <div className="absolute -bottom-20 -right-10 w-72 h-72 rounded-full bg-secondary/20 blur-3xl" />
        <div className="container relative text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
            className="w-16 h-16 rounded-2xl glass flex items-center justify-center mx-auto mb-5 text-2xl text-white"
          >
            <HeaderIcon />
          </motion.div>
          <h1 className="text-white mb-3">{data.title}</h1>
          <p className="text-white/80">Dernière mise à jour : {data.updated}</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Article */}
            <motion.article
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="lg:w-2/3"
            >
              <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10">
                {data.intro && <p className="text-lg text-gray-dark mb-8">{data.intro}</p>}
                <div className="space-y-9">
                  {data.sections.map((section, i) => (
                    <div key={section.heading} id={`section-${i + 1}`} className="scroll-mt-28">
                      <h2 className="text-xl md:text-2xl font-heading font-bold mb-3 text-dark">
                        <span className="text-secondary-dark mr-2">{String(i + 1).padStart(2, '0')}.</span>
                        {section.heading}
                      </h2>
                      {section.body.map((paragraph, j) => (
                        <p key={j} className="text-gray-dark mb-3 leading-relaxed">{paragraph}</p>
                      ))}
                      {section.list && (
                        <ul className="mt-2 space-y-2 pl-5 list-disc marker:text-secondary-dark text-gray-dark">
                          {section.list.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-gray-light text-sm text-gray-dark">
                  Une question ? Écrivez-nous à{' '}
                  <a href="mailto:contact@sta.com" className="text-primary hover:underline">
                    contact@sta.com
                  </a>{' '}
                  ou via notre <Link to="/contact" className="text-primary hover:underline">page de contact</Link>.
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <aside className="lg:w-1/3 space-y-8">
              {/* Sommaire */}
              <div className="bg-white rounded-2xl shadow-sm p-6 lg:sticky lg:top-24">
                <h3 className="text-lg font-bold mb-4 pb-3 border-b border-gray-light">Sommaire</h3>
                <ul className="space-y-1.5">
                  {data.sections.map((section, i) => (
                    <li key={section.heading}>
                      <a href={`#section-${i + 1}`}
                        className="flex items-start gap-2 py-1.5 px-3 rounded-lg text-sm text-gray-dark hover:bg-light hover:text-primary transition-colors">
                        <span className="text-secondary-dark font-semibold">{String(i + 1).padStart(2, '0')}</span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Autres documents */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-lg font-bold mb-4 pb-3 border-b border-gray-light">Autres documents</h3>
                <ul className="space-y-1.5">
                  {others.map(([key, d]) => (
                    <li key={key}>
                      <Link to={d.path}
                        className="group flex items-center justify-between py-2 px-3 rounded-lg text-sm text-gray-dark hover:bg-light hover:text-primary transition-colors">
                        <span>{d.title}</span>
                        <FaArrowRight className="text-xs opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default LegalPage;
