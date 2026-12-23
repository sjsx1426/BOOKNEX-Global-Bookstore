import { useEffect, useRef } from 'react';

export default function WavesBackground() {
  const elementRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !elementRef.current || !window.VANTA?.WAVES) return undefined;

    try {
      effectRef.current = window.VANTA.WAVES({
        el: elementRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: 0x17102f,
        shininess: 38,
        waveHeight: 16,
        waveSpeed: 0.72,
        zoom: 0.82,
      });
    } catch (error) {
      console.warn('BOOKNEX Waves background could not start:', error);
    }

    return () => {
      effectRef.current?.destroy?.();
      effectRef.current = null;
    };
  }, []);

  return <div ref={elementRef} id="booknex-waves" aria-hidden="true" />;
}
