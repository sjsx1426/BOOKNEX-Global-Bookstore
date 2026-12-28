import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

export default function Cart() {
  usePageTitle('Bag');
  const { cart, updateCart } = useStore();
  const [books, setBooks] = useState({});

  useEffect(() => {
    Promise.all(cart.map((item) => api.book(item.slug).catch(() => null))).then((items) => {
      setBooks(Object.fromEntries(items.filter(Boolean).map((book) => [book.slug, book])));
    });
  }, [cart.map((item) => item.slug).join('|')]);

  const subtotal = cart.reduce((sum, item) => sum + (books[item.slug] ? (books[item.slug].discountPrice || books[item.slug].price) * item.quantity : 0), 0);

  return (
    <section className="ly-cart-page page-shell py-16 sm:py-20">
      <PageIntro eyebrow="YOUR BAG" title="A good story, almost yours." description="Review your selected editions before checkout." />
      {cart.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-card/60 py-16 text-center"><p className="font-display text-3xl text-copy">Your bag is empty.</p><Link className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-sm font-bold text-background" to="/shop">Explore the collection</Link></div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-3">
            {cart.map((item) => {
              const book = books[item.slug];
              if (!book) return null;
              return (
                <article key={item.slug} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-card/65 p-4">
                  <img src={book.coverImage} alt="" className="h-28 w-20 rounded-lg object-cover" />
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div><h2 className="font-display text-xl text-copy">{book.title}</h2><p className="text-xs text-muted">{book.author}</p></div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-white/10"><button type="button" onClick={() => updateCart(item.slug, item.quantity - 1)} className="size-8">−</button><span className="w-8 text-center text-sm">{item.quantity}</span><button type="button" disabled={item.quantity >= 10} onClick={() => updateCart(item.slug, item.quantity + 1)} className="size-8 disabled:opacity-40">+</button></div>
                      <span className="text-sm text-copy">${((book.discountPrice || book.price) * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="h-fit rounded-2xl border border-gold/15 bg-surface p-6">
            <h2 className="font-display text-2xl text-copy">Order summary</h2>
            <div className="mt-6 space-y-3 border-b border-white/[0.08] pb-5 text-sm"><div className="flex justify-between text-muted"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="flex justify-between text-muted"><span>Shipping</span><span>{subtotal >= 75 ? 'Free' : '$6.95'}</span></div></div>
            <div className="mt-5 flex justify-between font-display text-xl"><span>Total</span><span>${(subtotal + (subtotal >= 75 ? 0 : 6.95)).toFixed(2)}</span></div>
            <Link to="/checkout" className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-accent text-sm font-bold text-background">Continue to checkout</Link>
          </aside>
        </div>
      )}
    </section>
  );
}
