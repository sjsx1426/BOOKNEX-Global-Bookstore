import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSound } from '../context/SoundContext.jsx';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const { scrollTone } = useSound();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const updateProgress = () => {
      const progress = document.documentElement.scrollHeight <= window.innerHeight
        ? 0
        : window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      scrollTone();
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [pathname]);

  return null;
}
