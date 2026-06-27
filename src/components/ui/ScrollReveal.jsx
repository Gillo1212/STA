// client/src/components/ui/ScrollReveal.jsx
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../../utils/motion';

/** Wrapper léger : révèle son contenu au scroll avec un délai optionnel. */
const ScrollReveal = ({ children, delay = 0, variants = fadeUp, className = '', as = 'div', ...rest }) => {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={variants}
      transition={{ delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export default ScrollReveal;
