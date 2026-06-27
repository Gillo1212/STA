// client/src/components/ui/SectionTitle.jsx
import ScrollReveal from './ScrollReveal';

const SectionTitle = ({ eyebrow, title, subtitle, align = 'center', className = '' }) => (
  <ScrollReveal
    className={`${align === 'center' ? 'section-title' : 'relative mb-10'} ${className}`}
  >
    {eyebrow && <span className="eyebrow block text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-3">{eyebrow}</span>}
    <h2 className={align === 'center' ? '' : 'mb-3'}>{title}</h2>
    {subtitle && (
      <p className={`text-gray-dark ${align === 'center' ? 'max-w-2xl mx-auto mt-4' : 'mt-3 max-w-2xl'}`}>
        {subtitle}
      </p>
    )}
  </ScrollReveal>
);

export default SectionTitle;
