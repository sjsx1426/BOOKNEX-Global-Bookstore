import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BookCard from '../components/BookCard.jsx';
import Button from '../components/Button.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

const worlds = [
  ['01', 'Find the spark', 'A title, a mood, or a name you cannot forget.'],
  ['02', 'Choose a direction', 'Move from close and familiar to unexpected and wild.'],
  ['03', 'Meet the world', 'Every cover opens a new geography of ideas.'],
  ['04', 'Read beyond borders', 'International voices, editions and perspectives.'],
  ['05', 'Make it yours', 'Save the story for later or carry it home now.'],
  ['06', 'Go deeper', 'Follow the next world that finds you.'],
];

export default function Home() {
  usePageTitle('Stories worth keeping');
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const rootRef = useRef(null);

  useEffect(() => {
    api.featured().then(({ items }) => setFeatured(items)).catch(() => setFeatured([]));
    api.categories().then(({ items }) => setCategories(items)).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      const hero = gsap.timeline({ defaults: { ease: 'power4.out' } });
      hero
        .from('.ly-kicker', { y: 18, opacity: 0, duration: 0.6 })
        .from('.ly-title .ly-line', { yPercent: 130, rotate: 2, opacity: 0, stagger: 0.12, duration: 1.12 }, '-=0.25')
        .from('.ly-hero-copy', { y: 24, opacity: 0, duration: 0.75 }, '-=0.58')
        .from('.ly-hero-actions > *', { y: 18, opacity: 0, stagger: 0.09, duration: 0.62 }, '-=0.48')
        .from('.ly-book-stage', { x: 90, rotateY: -18, rotateZ: 5, scale: 0.78, opacity: 0, duration: 1.25 }, '-=1.08');

      gsap.to('.ly-hero-parallax', {
        y: -110,
        ease: 'none',
        scrollTrigger: { trigger: '.ly-hero', start: 'top top', end: 'bottom top', scrub: 1.1 },
      });
      gsap.to('.ly-book-stage', {
        y: 110,
        rotateZ: -4,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: '.ly-hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });

      gsap.utils.toArray('[data-ly-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 87%', toggleActions: 'play none none reverse' },
          },
        );
      });

      gsap.from('.ly-world-card', {
        y: 100,
        rotateX: 9,
        opacity: 0,
        stagger: 0.08,
        duration: 0.82,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ly-world-grid', start: 'top 82%', toggleActions: 'play none none reverse' },
      });

      gsap.to('.ly-drift-track', {
        x: '-22%',
        ease: 'none',
        scrollTrigger: { trigger: '.ly-drift', start: 'top bottom', end: 'bottom top', scrub: 1.2 },
      });

      gsap.from('.ly-number', {
        y: 70,
        opacity: 0,
        stagger: 0.09,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ly-process', start: 'top 78%', toggleActions: 'play none none reverse' },
      });

      gsap.from('.ly-final-line', {
        yPercent: 110,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.ly-final', start: 'top 70%', toggleActions: 'play none none reverse' },
      });
    }, rootRef);

    ScrollTrigger.refresh();
    return () => context.revert();
  }, [featured.length, categories.length]);

  return (
    <div ref={rootRef} className="ly-site">
      <section className="ly-hero relative isolate min-h-[calc(100svh-4.6rem)] overflow-hidden">
        <div className="ly-hero-parallax absolute inset-0 -z-20" />
        <div className="ly-grid-lines absolute inset-0 -z-10" aria-hidden="true" />
        <div className="page-shell relative grid min-h-[calc(100svh-4.6rem)] items-center gap-10 py-14 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div className="cinematic-hero-copy relative z-10" initial={false}>
            <p className="ly-kicker mb-7">THE INTERNATIONAL BOOKSTORE · 2026</p>
            <h1 className="ly-title font-display">
              <span className="ly-line block">Your next</span>
              <span className="ly-line block ly-title-accent">story should</span>
              <span className="ly-line block">shout.</span>
            </h1>
            <div className="ly-hero-copy mt-8 max-w-xl border-l border-gold/50 pl-5">
              <p className="text-base leading-7 text-muted sm:text-lg">
                Stories are never ordinary. Find the edition that changes your night, your thinking, or the place you go next.
              </p>
            </div>
            <div className="ly-hero-actions mt-8 flex flex-wrap items-center gap-3">
              <Button to="/shop" className="ly-primary-button">Explore the library <span aria-hidden="true">↗</span></Button>
              <Button to="/categories" variant="secondary" className="ly-outline-button">Browse worlds</Button>
            </div>
          </motion.div>

          <div className="ly-book-stage relative mx-auto h-[31rem] w-full max-w-[34rem] [perspective:1200px] lg:h-[38rem]">
            <div className="ly-stage-ring" aria-hidden="true" />
            {featured.slice(0, 4).map((book, index) => (
              <motion.div
                key={book.slug}
                className={`ly-floating-book ly-floating-book-${index + 1}`}
                whileHover={{ y: -18, rotateZ: index % 2 ? -7 : 7, scale: 1.04 }}
              >
                <img src={book.coverImage} alt={book.title} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = `https://placehold.co/600x850/171a27/a78bfa?text=${encodeURIComponent(book.title)}`; }} />
              </motion.div>
            ))}
            <div className="ly-stage-caption">
              <span>50</span>
              <small>real worlds<br />inside</small>
            </div>
          </div>
        </div>
        <div className="ly-marquee" aria-hidden="true">
          <div className="ly-marquee-track">
            <span>FICTION</span><b>✦</b><span>FANTASY</span><b>✦</b><span>SCIENCE</span><b>✦</b><span>HISTORY</span><b>✦</b>
            <span>FICTION</span><b>✦</b><span>FANTASY</span><b>✦</b><span>SCIENCE</span><b>✦</b><span>HISTORY</span><b>✦</b>
          </div>
        </div>
      </section>

      <section className="ly-proof-strip" data-ly-reveal>
        <div className="page-shell ly-proof-grid">
          {[
            ['50+', 'Distinct selections'],
            ['24', 'Reading worlds'],
            ['Global', 'International voices'],
          ].map(([number, label]) => (
            <div key={label}><strong>{number}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="ly-section ly-worlds" data-ly-reveal>
        <div className="page-shell">
          <div className="ly-section-heading">
            <p>THE JOURNEY</p>
            <h2>One good book changes<br /><em>the whole route.</em></h2>
          </div>
          <div className="ly-world-grid">
            {worlds.map(([number, title, copy]) => (
              <article className="ly-world-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ly-section ly-drift" data-ly-reveal>
        <div className="page-shell ly-drift-heading">
          <p>TRENDING THIS WEEK</p>
          <Link to="/shop">See every book <span>↗</span></Link>
        </div>
        <div className="ly-drift-window">
          <div className="ly-drift-track">
            {featured.slice(0, 8).map((book, index) => (
              <div className="ly-drift-card" key={book.slug}>
                <BookCard book={book} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ly-section ly-categories">
        <div className="page-shell">
          <div className="ly-section-heading ly-categories-heading" data-ly-reveal>
            <p>CHOOSE A WORLD</p>
            <h2>Every shelf.<br /><em>Another direction.</em></h2>
          </div>
          <div className="ly-category-grid">
            {categories.slice(0, 9).map((category, index) => (
              <Link
                to={`/shop?category=${encodeURIComponent(category)}`}
                className={`ly-category-card ly-category-card-${index + 1}`}
                key={category}
                data-ly-reveal
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{category}</h3>
                  <p>Enter this world <b>↗</b></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ly-section ly-process" data-ly-reveal>
        <div className="page-shell">
          <p className="ly-process-kicker">HOW YOUR NEXT STORY ARRIVES</p>
          <div className="ly-process-grid">
            {[
              ['1', 'Choose', 'Search, filter and follow what pulls you in.'],
              ['2', 'Preview', 'Open the cover, read the details, know the voice.'],
              ['3', 'Collect', 'Save it, add it to your bag and make it yours.'],
            ].map(([number, title, copy]) => (
              <article className="ly-number" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ly-final">
        <div className="ly-final-orb" aria-hidden="true" />
        <div className="page-shell ly-final-inner">
          <p>THE FINAL CHAPTER IS YOURS</p>
          <h2>
            <span className="ly-final-line block">Quiet never</span>
            <span className="ly-final-line block ly-title-accent">opened a world.</span>
          </h2>
          <Button to="/shop" className="ly-primary-button ly-final-button">Open the library <span>↗</span></Button>
        </div>
      </section>
    </div>
  );
}
