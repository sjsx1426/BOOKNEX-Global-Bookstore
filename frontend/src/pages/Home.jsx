import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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

  useEffect(() => {
    api.featured().then(({ items }) => setFeatured(items)).catch(() => setFeatured([]));
    api.categories().then(({ items }) => setCategories(items)).catch(() => setCategories([]));
  }, []);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_75%_35%,rgba(167,139,250,.16),transparent_28%),radial-gradient(circle_at_12%_85%,rgba(212,175,55,.08),transparent_22%)]" />
        <motion.div className="absolute right-[8%] top-20 -z-10 size-72 rounded-full border border-accent/10" animate={{ rotate: 360 }} transition={{ duration: 42, repeat: Infinity, ease: 'linear' }} />
        <div className="page-shell grid min-h-[calc(100vh-4.6rem)] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.75 }}>
            <p className="eyebrow mb-6 flex items-center gap-3"><span className="gold-rule" /> INTERNATIONAL EDITIONS · CURATED STORIES</p>
            <h1 className="font-display max-w-3xl text-6xl leading-[.94] tracking-[-0.055em] text-copy sm:text-7xl lg:text-[6.5rem]">
              Discover. <span className="text-accent">Read.</span><br />Experience.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
              Enter an extraordinary world of ideas, imagination and beautifully bound editions—chosen for readers everywhere.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/shop" className="!px-7 !py-3.5 shadow-[0_14px_40px_rgba(167,139,250,.18)]">Explore books <span>↗</span></Button>
              <Button to="/categories" variant="secondary" className="!px-7">Browse categories</Button>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-y border-white/[0.08] py-5">
              {[['50+', 'Curated titles'], ['25', 'Reading worlds'], ['Global', 'Edition access']].map(([value, label]) => (
                <div className="px-4 first:pl-0" key={label}>
                  <p className="font-display text-2xl text-copy">{value}</p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-[0.12em] text-muted">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.85, delay: 0.12 }} className="relative mx-auto h-[35rem] w-full max-w-[34rem]">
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

      <section className="border-y border-white/[0.07] bg-white/[0.018]">
        <div className="page-shell py-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><p className="eyebrow mb-3">CURATED FOR YOU</p><h2 className="font-display text-4xl text-copy">Trending this week</h2></div>
            <Link className="text-sm text-accent" to="/shop">View all →</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {featured.slice(0, 6).map((book, index) => <BookCard key={book.slug} book={book} index={index} />)}
          </div>
        </div>
      </section>

      <section className="page-shell py-20">
        <div className="mb-9 flex items-end justify-between">
          <div><p className="eyebrow mb-3">EXPLORE THE SHELVES</p><h2 className="font-display text-4xl text-copy sm:text-5xl">Popular categories</h2></div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 12).map((category, index) => (
            <motion.div key={category} whileHover={{ y: -4 }}>
              <Link to={`/categories/${encodeURIComponent(category)}`} className="soft-border group flex min-h-32 items-center justify-between rounded-2xl bg-gradient-to-br from-card to-surface p-6">
                <div><span className="text-xs text-gold">0{index + 1}</span><h3 className="mt-3 font-display text-2xl text-copy group-hover:text-accent">{category}</h3></div>
                <span className="grid size-12 place-items-center rounded-full border border-white/10 text-xl text-accent">{categoryIcons[index % categoryIcons.length]}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="page-shell pb-20">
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
    </>
  );
}
