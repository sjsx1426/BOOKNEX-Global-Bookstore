import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function useRevealAnimations(rootRef, dependencies = []) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!rootRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray('[data-cinematic-reveal]', rootRef.current).forEach((element) => {
        gsap.fromTo(element,
          { y: 54, opacity: 0, scale: 0.975 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });

      gsap.from('[data-cinematic-card]', {
        y: 54,
        rotateX: 8,
        opacity: 0,
        scale: 0.94,
        stagger: 0.055,
        duration: 0.72,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-cinematic-grid]',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      });
    }, rootRef);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, dependencies);
}
