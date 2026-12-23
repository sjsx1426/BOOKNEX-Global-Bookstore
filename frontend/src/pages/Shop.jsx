import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard.jsx';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';
import useRevealAnimations from '../hooks/useRevealAnimations.js';

export default function Shop() {
  usePageTitle('Shop');
  const [params] = useSearchParams();
  const rootRef = useRef(null);
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.categories().then(({ items }) => setCategories(items)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api.books({ category: category === 'All' ? '' : category, search, sort })
      .then(({ items }) => setBooks(items))
      .catch(() => setBooks([]))
      .finally(() => setLoading(false));
  }, [category, search, sort]);

  const count = useMemo(() => books.length, [books]);
  useRevealAnimations(rootRef, [count]);

  return (
    <section ref={rootRef} className="page-shell py-16 sm:py-20">
      <div data-cinematic-reveal><PageIntro eyebrow="THE COMPLETE COLLECTION" title="The world in 50 volumes." description="International editions, enduring ideas and remarkable stories, carefully arranged for discovery." /></div>
      <div data-cinematic-reveal className="mt-10 flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-card/55 p-3 lg:flex-row">
        <label className="sr-only" htmlFor="book-search">Search books</label>
        <input id="book-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, author or subject" className="min-h-12 flex-1 rounded-xl border border-white/[0.08] bg-background/50 px-4 text-sm text-copy outline-none focus:border-accent/50" />
        <label className="sr-only" htmlFor="category-filter">Category</label>
        <select id="category-filter" value={category} onChange={(event) => setCategory(event.target.value)} className="min-h-12 rounded-xl border border-white/[0.08] bg-surface px-4 text-sm text-copy outline-none focus:border-accent/50">
          <option>All</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <label className="sr-only" htmlFor="sort-books">Sort books</label>
        <select id="sort-books" value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-12 rounded-xl border border-white/[0.08] bg-surface px-4 text-sm text-copy outline-none focus:border-accent/50">
          <option value="featured">Featured</option>
          <option value="rating">Highest rated</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
        </select>
      </div>
      <p className="mb-5 mt-7 text-xs uppercase tracking-[0.14em] text-muted">{loading ? 'Curating shelf…' : `${count} books`}</p>
      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{Array.from({ length: 10 }).map((_, index) => <div key={index} className="aspect-[.72] animate-pulse rounded-2xl bg-card" />)}</div>
      ) : books.length > 0 ? (
        <div data-cinematic-grid className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{books.map((book, index) => <div data-cinematic-card key={book.slug}><BookCard book={book} index={index} /></div>)}</div>
      ) : (
        <div className="rounded-2xl border border-white/[0.08] bg-card/50 px-6 py-16 text-center text-muted">No books match this selection.</div>
      )}
    </section>
  );
}
