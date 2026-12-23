import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { useSound } from '../context/SoundContext.jsx';

export default function BookCard({ book, index = 0 }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const { hoverTone, play } = useSound();
  const price = book.discountPrice || book.price;
  const wished = wishlist.includes(book.slug);
  function moveCover(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty('--card-rx', `${y * -8}deg`);
    event.currentTarget.style.setProperty('--card-ry', `${x * 10}deg`);
  }

  function resetCover(event) {
    event.currentTarget.style.setProperty('--card-rx', '0deg');
    event.currentTarget.style.setProperty('--card-ry', '0deg');
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.24) }}
      onMouseEnter={hoverTone}
      className="cinematic-card group soft-border relative overflow-hidden rounded-[1.35rem] bg-card/75 p-3 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-accent/35 hover:shadow-[0_24px_70px_rgba(0,0,0,.38)]"
      onMouseMove={moveCover}
      onMouseLeave={resetCover}
    >
      <Link to={`/books/${book.slug}`} className="cinematic-card-cover relative block aspect-[0.72] overflow-hidden rounded-[1rem] bg-surface">
        <img
          src={book.coverImage}
          alt={`Cover of ${book.title}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = `https://placehold.co/600x850/171a27/a78bfa?text=${encodeURIComponent(book.title)}`;
          }}
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-background/75 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-copy backdrop-blur">
          {book.category}
        </span>
      </Link>

      <button
        type="button"
        onClick={() => { toggleWishlist(book); play('wishlist'); }}
        aria-label={wished ? `Remove ${book.title} from wishlist` : `Add ${book.title} to wishlist`}
        className={`absolute right-5 top-5 grid size-9 place-items-center rounded-full border backdrop-blur transition-colors ${wished ? 'border-gold/50 bg-gold text-background' : 'border-white/15 bg-background/80 text-copy hover:border-gold/50 hover:text-gold'}`}
      >
        {wished ? '♥' : '♡'}
      </button>

      <div className="px-2 pb-2 pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-gold">★ {book.rating}</span>
          <span className="text-[0.65rem] text-muted">{book.reviewCount} reviews</span>
        </div>
        <Link to={`/books/${book.slug}`}>
          <h3 className="mt-2 line-clamp-2 min-h-12 font-display text-xl leading-tight text-copy transition-colors group-hover:text-accent">{book.title}</h3>
        </Link>
        <p className="mt-1 text-xs text-muted">{book.author}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            {book.discountPrice && <span className="mr-2 text-xs text-muted line-through">${book.price.toFixed(2)}</span>}
            <span className="font-display text-xl text-copy">${Number(price).toFixed(2)}</span>
          </div>
          <button type="button" onClick={() => { addToCart(book); play('cart'); }} className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-lg font-bold text-background transition-transform hover:scale-105 active:scale-95" aria-label={`Add ${book.title} to cart`}>
            +
          </button>
        </div>
      </div>
    </motion.article>
  );
}
