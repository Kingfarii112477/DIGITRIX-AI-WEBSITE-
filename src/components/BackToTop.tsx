import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { AGENCY_EASE } from './motion/MotionPrimitives';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={
            prefersReduced
              ? { opacity: 1 }
              : { opacity: 0, scale: 0.85, y: 14 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.85, y: 14 }
          }
          whileHover={prefersReduced ? undefined : { y: -3, scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          transition={{ duration: 0.2, ease: AGENCY_EASE }}
          className="fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4EAF5] bg-white text-[#071638] shadow-lg shadow-[#071638]/12 transition-colors hover:border-[#176BFF] hover:text-[#176BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176BFF]"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
