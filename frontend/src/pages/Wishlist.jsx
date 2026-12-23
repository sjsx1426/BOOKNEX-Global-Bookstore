import { useEffect, useState } from 'react';
import BookCard from '../components/BookCard.jsx';
import PageIntro from '../components/PageIntro.jsx';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

export default function Wishlist() {
  usePageTitle('Wishlist');
  const { wishlist } = useStore();
  const [books, setBooks] = useState([]);

  useEffect(() => {
    Promise.all(wishlist.map((slug) => api.book(slug).catch(() => null)))
      .then((items) => setBooks(items.filter(Boolean)));
  }, [wishlist.join('|')]);

  return (
    <section className="page-shell py-16 sm:py-20">
      <PageIntro eyebrow="SAVED FOR LATER" title="Stories to come back to." description="Your personal shelf of editions worth keeping close." />
      {books.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/[0.08] bg-card/60 py-16 text-center text-muted">Your wishlist is currently empty.</div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{books.map((book, index) => <BookCard key={book.slug} book={book} index={index} />)}</div>
      )}
    </section>
  );
}
