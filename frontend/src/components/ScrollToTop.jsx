import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSound } from '../context/SoundContext.jsx';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const { sectionTone } = useSound();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const updateProgress = () => {
      const progress = document.documentElement.scrollHeight <= window.innerHeight
        ? 0
        : window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    };
    const sections = Array.from(document.querySelectorAll('main section'));
    let observer;
    if ('IntersectionObserver' in window && sections.length) {
      observer = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const sectionIndex = sections.indexOf(visible.target);
          sectionTone(`section-${sectionIndex}`);
        }
      }, { rootMargin: '-42% 0px -42% 0px', threshold: [0.05, 0.35, 0.65] });
      sections.forEach((section) => observer.observe(section));
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, [pathname]);

  return null;
}
