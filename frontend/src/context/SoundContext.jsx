import { createContext, useContext, useEffect, useRef, useState } from 'react';

const SoundContext = createContext(null);

export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(() => localStorage.getItem('booknex-sound') === 'on');
  const [volume, setVolume] = useState(() => Number(localStorage.getItem('booknex-volume')) || 0.28);
  const contextRef = useRef(null);
  const lastScrollTone = useRef(0);
  const lastHoverTone = useRef(0);

  useEffect(() => {
    localStorage.setItem('booknex-sound', enabled ? 'on' : 'off');
  }, [enabled]);

  useEffect(() => {
    localStorage.setItem('booknex-volume', String(volume));
  }, [volume]);

  function getContext() {
    if (!contextRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      contextRef.current = new AudioContext();
    }
    if (contextRef.current.state === 'suspended') contextRef.current.resume();
    return contextRef.current;
  }

  function tone(frequency = 440, duration = 0.08, gain = 0.08, force = false) {
    if (!enabled && !force) return;
    const context = getContext();
    if (!context) return;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.08, context.currentTime + duration);
    envelope.gain.setValueAtTime(0.0001, context.currentTime);
    envelope.gain.exponentialRampToValueAtTime(gain * volume, context.currentTime + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
    oscillator.connect(envelope).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration + 0.02);
  }

  function play(kind = 'click', force = false) {
    const sounds = {
      click: [520, 0.055, 0.05],
      hover: [330, 0.045, 0.025],
      transition: [240, 0.18, 0.06],
      cart: [620, 0.12, 0.07],
      wishlist: [760, 0.1, 0.055],
      modal: [390, 0.14, 0.06],
      scroll: [210, 0.08, 0.018],
    };
    if (!enabled && !force) return;
    tone(...(sounds[kind] || sounds.click), force);
  }

  function hoverTone() {
    const now = Date.now();
    if (now - lastHoverTone.current < 220) return;
    lastHoverTone.current = now;
    play('hover');
  }

  function scrollTone() {
    const now = Date.now();
    if (now - lastScrollTone.current < 900) return;
    lastScrollTone.current = now;
    play('scroll');
  }

  function enable() {
    setEnabled(true);
    getContext();
  }

  function disable() {
    setEnabled(false);
  }

  return (
    <SoundContext.Provider value={{ enabled, volume, setVolume, enable, disable, play, hoverTone, scrollTone }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSound must be used inside SoundProvider');
  return context;
}
