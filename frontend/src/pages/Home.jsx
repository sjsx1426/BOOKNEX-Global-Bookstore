import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BookCard from '../components/BookCard.jsx';
import Button from '../components/Button.jsx';
import Logo from '../components/Logo.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

const categoryIcons = ['✦', '◈', '⌁', '◒', '✺', '△'];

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
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
      intro
        .from('.hero-atmosphere', { scale: 1.18, opacity: 0, duration: 1.8 })
        .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.7 }, '-=1.35')
        .from('.hero-title-line', { yPercent: 115, rotateX: -18, opacity: 0, stagger: 0.13, duration: 1.15 }, '-=1.05')
        .from('.hero-description', { y: 24, opacity: 0, duration: 0.8 }, '-=0.7')
        .from('.hero-actions > *', { y: 18, opacity: 0, stagger: 0.1, duration: 0.65 }, '-=0.5')
        .from('.hero-proof', { y: 14, opacity: 0, duration: 0.7 }, '-=0.4')
        .from('.hero-book-stage', { x: 55, rotateY: -12, scale: 0.86, opacity: 0, duration: 1.35 }, '-=1.25');

      gsap.fromTo('.hero-atmosphere',
        { y: 0 },
        { y: -90, ease: 'none', scrollTrigger: { trigger: '.cinematic-hero', start: 'top top', end: 'bottom top', scrub: 1.15 } },
      );
      gsap.to('.cinematic-hero-copy', {
        y: -130,
        opacity: 0,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: { trigger: '.cinematic-hero', start: 'top top', end: 'bottom top', scrub: 1.05 },
      });
      gsap.to('.hero-book-stage', {
        y: -70,
        rotateY: 24,
        rotateZ: 3,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: '.cinematic-hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      });

      gsap.utils.toArray('[data-cinematic-reveal]').forEach((element) => {
        gsap.fromTo(element,
          { y: 70, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', toggleActions: 'play none none reverse' },
          },
        );
      });

      gsap.from('.category-cinematic', {
        y: 90,
        rotateX: 12,
        opacity: 0,
        transformOrigin: '50% 100%',
        stagger: 0.09,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.category-cinematic-grid', start: 'top 82%', toggleActions: 'play none none reverse' },
      });

      gsap.to('.library-drift', {
        x: '-16%',
        ease: 'none',
        scrollTrigger: { trigger: '.library-drift-wrap', start: 'top bottom', end: 'bottom top', scrub: 1.1 },
      });

      const journeyCards = gsap.utils.toArray('.journey-card');
      if (window.innerWidth >= 900 && journeyCards.length) {
        gsap.timeline({
          scrollTrigger: {
            trigger: '.journey-pin',
            start: 'top top',
            end: '+=210%',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
          .from('.journey-heading', { y: 70, opacity: 0, duration: 0.45 })
          .to(journeyCards, { y: (index) => [55, 110, 20, 120, 35, 95][index] * -1, rotateZ: (index) => (index - 2.5) * 1.5, stagger: 0.12, duration: 1 }, 0)
          .from(journeyCards, { y: 180, opacity: 0, scale: 0.82, stagger: 0.12, duration: 0.9 }, 0);
      } else {
        gsap.from(journeyCards, {
          y: 80,
          opacity: 0,
          stagger: 0.09,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.journey-pin', start: 'top 84%', toggleActions: 'play none none reverse' },
        });
      }

      gsap.from('.final-world', {
        scale: 0.72,
        opacity: 0,
        filter: 'blur(18px)',
        scrollTrigger: { trigger: '.final-experience', start: 'top 68%', end: 'top 28%', scrub: 1.1 },
      });
    }, rootRef);
    ScrollTrigger.refresh();
    return () => {
      context.revert();
    };
  }, [featured.length, categories.length]);

  return (
    <div ref={rootRef}>
      <section className="cinematic-hero relative isolate min-h-[calc(100vh-4.6rem)] overflow-hidden">
        <div className="hero-atmosphere absolute inset-0 -z-20 bg-[radial-gradient(circle_at_75%_35%,rgba(167,139,250,.24),transparent_28%),radial-gradient(circle_at_12%_85%,rgba(212,175,55,.10),transparent_22%),linear-gradient(135deg,#08090f,#0d0b18_68%,#08090f)]" />
        <div className="hero-grain absolute inset-0 -z-10 opacity-25" aria-hidden="true" />
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <motion.div className="absolute right-[8%] top-20 -z-10 size-72 rounded-full border border-accent/10" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }} />
        <div className="page-shell grid min-h-[calc(100vh-4.6rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div className="cinematic-hero-copy" initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75 }}>
            <p className="hero-kicker eyebrow mb-6 flex items-center gap-3"><span className="gold-rule" /> INTERNATIONAL EDITIONS · CURATED STORIES</p>
            <h1 className="hero-title-mask font-display max-w-3xl text-6xl leading-[.94] tracking-[-0.055em] text-copy sm:text-7xl lg:text-[6.5rem]">
              <span className="hero-title-line block">Every Book Opens</span>
              <span className="hero-title-line block text-accent">Another Universe.</span>
            </h1>
            <p className="hero-description mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Enter an extraordinary world of ideas, imagination and beautifully bound editions—chosen for readers everywhere.
            </p>
            <div className="hero-actions mt-9 flex flex-wrap gap-3">
              <Button to="/shop" className="!px-7 !py-3.5 shadow-[0_14px_40px_rgba(167,139,250,.18)]">Explore books <span>↗</span></Button>
              <Button to="/categories" variant="secondary" className="!px-7">Browse categories</Button>
            </div>
            <div className="hero-proof mt-12 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-y border-white/[0.08] py-5">
              {[['50+', 'Curated titles'], ['25', 'Reading worlds'], ['Global', 'Edition access']].map(([value, label]) => (
                <div className="px-4 first:pl-0" key={label}>
                  <p className="font-display text-2xl text-copy">{value}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.85, delay: 0.12 }} className="cinematic-hero-book hero-book-stage relative mx-auto h-[35rem] w-full max-w-[34rem] [perspective:1200px]">
            <div className="absolute inset-[12%] rounded-full border border-gold/15" />
            <div className="absolute inset-[22%] rounded-full border border-accent/20" />
            {featured.slice(0, 3).map((book, index) => (
              <motion.div key={book.slug} className={`absolute ${index === 0 ? 'left-[5%] top-[24%] z-20 w-[35%] -rotate-6' : index === 1 ? 'left-[33%] top-[8%] z-30 w-[38%]' : 'right-[3%] top-[27%] z-10 w-[35%] rotate-6'}`} whileHover={{ y: -12, rotate: index === 1 ? -1 : 0 }}>
                <img src={book.coverImage} alt={book.title} className="aspect-[.72] w-full rounded-lg object-cover shadow-[0_35px_80px_rgba(0,0,0,.55)]" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = `https://placehold.co/600x850/171a27/a78bfa?text=${encodeURIComponent(book.title)}`; }} />
              </motion.div>
            ))}
            <div className="absolute bottom-[6%] left-1/2 z-40 -translate-x-1/2 rounded-full border border-white/10 bg-background/70 px-5 py-3 backdrop-blur-xl"><Logo compact /></div>
          </motion.div>
        </div>
      </section>

      <section className="journey-section relative overflow-hidden border-y border-white/[0.07] bg-[#090a11]">
        <div className="journey-pin page-shell min-h-[100svh] py-20 sm:py-24">
          <p className="journey-heading eyebrow mb-5">SECTION 03 · THE JOURNEY</p>
          <h2 className="journey-heading font-display max-w-4xl text-5xl leading-[1] text-copy sm:text-7xl">Six steps into a different world.</h2>
          <div className="journey-grid mt-10 grid gap-px overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
            {featured.slice(0, 6).map((book, index) => (
              <article className="journey-card story-beat group relative min-h-[22rem] overflow-hidden bg-[#0d0f18] p-5 sm:min-h-[24rem]" key={book.slug}>
                <span className="text-xs text-gold">0{index + 1}</span>
                <div className="mx-auto mt-4 h-[13rem] w-[8.5rem] [perspective:900px] sm:h-[14.5rem] sm:w-[9.5rem]">
                  <img src={book.coverImage} alt={book.title} loading="lazy" className="h-full w-full rounded-lg object-cover shadow-[18px_28px_55px_rgba(0,0,0,.45)] transition-transform duration-700 group-hover:rotate-y-[-8deg] group-hover:rotate-z-[-2deg] group-hover:scale-105" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = `https://placehold.co/600x850/171a27/a78bfa?text=${encodeURIComponent(book.title)}`; }} />
                </div>
                <h3 className="mt-6 font-display text-2xl text-copy">{book.title}</h3>
                <p className="mt-2 text-xs uppercase tracking-[0.12em] text-accent">{book.category} · {book.author}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.018]" data-cinematic-reveal>
        <div className="page-shell py-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><p className="eyebrow mb-3">CURATED FOR YOU</p><h2 className="font-display text-4xl text-copy">Trending this week</h2></div>
            <Link className="text-sm text-accent" to="/shop">View all →</Link>
          </div>
          <div className="library-drift-wrap overflow-hidden">
          <div className="library-drift grid w-[118%] grid-cols-6 gap-3">
            {featured.slice(0, 6).map((book, index) => <BookCard key={book.slug} book={book} index={index} />)}
          </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-20" data-cinematic-reveal>
        <div className="mb-9 flex items-end justify-between">
          <div><p className="eyebrow mb-3">EXPLORE THE SHELVES</p><h2 className="font-display text-4xl text-copy sm:text-5xl">Popular categories</h2></div>
        </div>
        <div className="category-cinematic-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 12).map((category, index) => (
            <motion.div key={category} className="category-cinematic" whileHover={{ y: -8, rotateX: 3, rotateY: -2 }}>
              <Link to={`/categories/${encodeURIComponent(category)}`} className="soft-border group flex min-h-32 items-center justify-between rounded-2xl bg-gradient-to-br from-card to-surface p-6">
                <div><span className="text-xs text-gold">0{index + 1}</span><h3 className="mt-3 font-display text-2xl text-copy group-hover:text-accent">{category}</h3></div>
                <span className="grid size-12 place-items-center rounded-full border border-white/10 text-xl text-accent">{categoryIcons[index % categoryIcons.length]}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="page-shell pb-20" data-cinematic-reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-gold/15 bg-[radial-gradient(circle_at_85%_20%,rgba(212,175,55,.13),transparent_28%),linear-gradient(135deg,#171a27,#0d0f18)] px-7 py-12 sm:px-12">
          <p className="eyebrow mb-4">THE BOOKNEX LETTER</p>
          <h2 className="font-display max-w-xl text-4xl leading-tight text-copy sm:text-5xl">One exceptional story, delivered weekly.</h2>
          <form className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row" onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" required placeholder="Email address" className="min-h-12 flex-1 rounded-full border border-white/10 bg-background/60 px-5 text-sm text-copy outline-none placeholder:text-muted focus:border-accent/50" />
            <button type="submit" className="min-h-12 rounded-full bg-gold px-6 text-sm font-bold text-background transition-transform hover:scale-[1.03]">Join the letter</button>
          </form>
        </div>
      </section>
      <section className="final-experience relative isolate min-h-[70vh] overflow-hidden border-t border-white/[0.07]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(167,139,250,.16),transparent_28%),linear-gradient(180deg,#090a11,#05060b)]" />
        <div className="page-shell flex min-h-[70vh] items-center justify-center text-center">
          <div className="final-world">
            <p className="eyebrow mb-7">THE FINAL EXPERIENCE</p>
            <h2 className="font-display text-6xl leading-[.92] text-copy sm:text-8xl">One Book.<br /><span className="text-gold">Infinite Worlds.</span></h2>
            <Button to="/shop" className="mt-10 !px-8 !py-4">Explore the library <span>↗</span></Button>
          </div>
        </div>
      </section>
    </div>
  );
}
