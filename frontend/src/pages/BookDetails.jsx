import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';
import useRevealAnimations from '../hooks/useRevealAnimations.js';

export default function BookDetails() {
  const { slug } = useParams();
  const rootRef = useRef(null);
  const [book, setBook] = useState(null);
  const [preview, setPreview] = useState(false);
  const [page, setPage] = useState(1);
  const [theme, setTheme] = useState('dark');
  const [textSize, setTextSize] = useState(18);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  usePageTitle(book?.title || 'Book details');

  useEffect(() => {
    api.book(slug).then(setBook).catch(() => setBook(null));
  }, [slug]);
  useRevealAnimations(rootRef, [slug, Boolean(book)]);

  if (!book) return <section className="page-shell py-24"><p className="text-muted">Loading edition…</p></section>;
  const wished = wishlist.includes(book.slug);

  return (
    <section ref={rootRef} className="page-shell py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="detail-cover-cinematic mx-auto w-full max-w-md">
          <div className="soft-border rounded-[1.8rem] bg-card/70 p-5">
            <img src={book.coverImage} alt={`Cover of ${book.title}`} className="aspect-[.72] w-full rounded-xl object-cover shadow-[18px_28px_60px_rgba(0,0,0,.45)]" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = `https://placehold.co/600x850/171a27/a78bfa?text=${encodeURIComponent(book.title)}`; }} />
          </div>
        </motion.div>
        <div>
          <p className="eyebrow mb-5">{book.category}</p>
          <h1 className="font-display max-w-3xl text-5xl leading-[.98] text-copy sm:text-6xl">{book.title}</h1>
          <p className="mt-4 text-lg text-gold">by {book.author}</p>
          <div className="mt-6 flex items-center gap-4 text-sm"><span className="text-gold">★ {book.rating}</span><span className="text-muted">{book.reviewCount} verified reviews</span></div>
          <p className="mt-7 max-w-2xl leading-8 text-muted">{book.fullDescription}</p>
          <div className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4">
            {[['Publisher', book.publisher], ['Language', book.language], ['Year', book.publicationYear], ['Pages', book.pageCount]].map(([label, value]) => (
              <div className="bg-surface p-4" key={label}><p className="text-[0.58rem] uppercase tracking-[0.14em] text-muted">{label}</p><p className="mt-2 text-sm text-copy">{value}</p></div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="mr-3 font-display text-3xl text-copy">${Number(book.discountPrice || book.price).toFixed(2)}</span>
            <button type="button" onClick={() => addToCart(book)} className="min-h-12 rounded-full bg-accent px-6 text-sm font-bold text-background">Add to bag</button>
            <button type="button" onClick={() => toggleWishlist(book)} className={`min-h-12 rounded-full border px-5 text-sm ${wished ? 'border-gold/50 text-gold' : 'border-white/15 text-copy'}`}>{wished ? 'Saved' : 'Add to wishlist'}</button>
            <button type="button" onClick={() => setPreview(true)} className="min-h-12 rounded-full border border-gold/30 px-5 text-sm text-gold">Read preview</button>
          </div>
          <p className="mt-5 text-xs text-muted">ISBN {book.isbn} · {book.stock} copies currently available</p>
        </div>
      </div>

      {preview && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-3 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Book preview">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className={`max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-white/10 p-6 sm:p-10 ${theme === 'light' ? 'bg-[#f4eddc] text-[#1c1b21]' : theme === 'sepia' ? 'bg-[#d9c7a2] text-[#34291d]' : 'bg-[#11131d] text-copy'}`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-current/10 pb-5">
              <div><p className="text-xs opacity-60">PREVIEW · PAGE {page} OF 3</p><h2 className="mt-1 font-display text-2xl">{book.title}</h2></div>
              <button type="button" onClick={() => setPreview(false)} className="grid size-9 place-items-center rounded-full border border-current/20" aria-label="Close preview">×</button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <button type="button" onClick={() => setTextSize((size) => Math.max(14, size - 1))} className="rounded-full border border-current/20 px-3 py-1.5 text-sm">A−</button>
              <button type="button" onClick={() => setTextSize((size) => Math.min(24, size + 1))} className="rounded-full border border-current/20 px-3 py-1.5 text-sm">A+</button>
              {['dark', 'sepia', 'light'].map((item) => <button type="button" key={item} onClick={() => setTheme(item)} className="rounded-full border border-current/20 px-3 py-1.5 text-xs capitalize">{item}</button>)}
            </div>
            <article className="mx-auto mt-10 max-w-xl leading-9" style={{ fontSize: textSize }}>
              <p>{book.fullDescription}</p>
              <p className="mt-6">This licensed preview offers a first encounter with the themes, voice and scope of the work. The complete edition is available through the store's full product listing.</p>
            </article>
            <div className="mt-10 flex justify-between">
              <button type="button" disabled={page === 1} onClick={() => setPage((value) => value - 1)} className="rounded-full border border-current/20 px-5 py-2 disabled:opacity-30">Previous</button>
              <button type="button" disabled={page === 3} onClick={() => setPage((value) => value + 1)} className="rounded-full border border-current/20 px-5 py-2 disabled:opacity-30">Next</button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
