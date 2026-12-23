import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import { useSound } from '../context/SoundContext.jsx';

export default function CinematicIntro({ onComplete }) {
  const [visible, setVisible] = useState(() => sessionStorage.getItem('booknex-intro') !== 'seen');
  const { enable, disable, play } = useSound();

  useEffect(() => {
    if (!visible) onComplete();
  }, [visible, onComplete]);

  function enter(withSound) {
    if (withSound) {
      enable();
      window.setTimeout(() => play('transition'), 60);
    } else {
      disable();
    }
    sessionStorage.setItem('booknex-intro', 'seen');
    play('transition');
    setVisible(false);
    window.setTimeout(onComplete, 850);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#05060b]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(12px)' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div className="absolute left-[12%] top-[18%] size-72 rounded-full bg-accent/[0.09] blur-[110px]" animate={{ x: [0, 80, 0], y: [0, 35, 0] }} transition={{ duration: 12, repeat: Infinity }} />
          <motion.div className="absolute bottom-[12%] right-[10%] size-80 rounded-full bg-gold/[0.07] blur-[130px]" animate={{ x: [0, -60, 0], y: [0, -30, 0] }} transition={{ duration: 14, repeat: Infinity }} />
          <motion.div className="relative z-10 text-center" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <motion.div initial={{ scale: 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} className="mx-auto flex justify-center">
              <Logo />
            </motion.div>
            <motion.p className="eyebrow mt-10" initial={{ opacity: 0, letterSpacing: '0.5em' }} animate={{ opacity: 1, letterSpacing: '0.28em' }} transition={{ delay: 0.55, duration: 1 }}>
              ENTER THE WORLD OF STORIES
            </motion.p>
            <motion.div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
              <button type="button" onClick={() => enter(true)} className="min-h-12 min-w-52 rounded-full bg-accent px-6 text-sm font-bold text-background shadow-[0_16px_50px_rgba(167,139,250,.22)] transition-transform hover:scale-[1.03]">
                Enter with sound
              </button>
              <button type="button" onClick={() => enter(false)} className="min-h-12 min-w-52 rounded-full border border-white/15 px-6 text-sm text-copy transition-colors hover:border-gold/40 hover:text-gold">
                Enter in silence
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
