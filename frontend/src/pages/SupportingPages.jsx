import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';
import BookCard from '../components/BookCard.jsx';

export function SearchResults() {
  usePageTitle('Search');
  const [params] = useSearchParams();
  const query = params.get('q') || '';
  const [books, setBooks] = useState([]);
  useEffect(() => {
    api.books({ search: query }).then(({ items }) => setBooks(items)).catch(() => setBooks([]));
  }, [query]);
  return <section className="page-shell py-16"><PageIntro eyebrow="SEARCH RESULTS" title={query ? `Results for “${query}”` : 'Search the collection'} /><div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{books.map((book, index) => <BookCard key={book.slug} book={book} index={index} />)}</div></section>;
}

export function CategoryDetails() {
  const { category } = useParams();
  usePageTitle(category);
  const [books, setBooks] = useState([]);
  useEffect(() => {
    api.books({ category }).then(({ items }) => setBooks(items)).catch(() => setBooks([]));
  }, [category]);
  return <section className="page-shell py-16"><PageIntro eyebrow="CATEGORY" title={category || 'Collection'} /><div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{books.map((book, index) => <BookCard key={book.slug} book={book} index={index} />)}</div></section>;
}

export function AuthorDetails() {
  const { name } = useParams();
  usePageTitle(name || 'Author');
  const [books, setBooks] = useState([]);
  useEffect(() => {
    api.books({ search: name }).then(({ items }) => setBooks(items)).catch(() => setBooks([]));
  }, [name]);
  return <section className="page-shell py-16"><PageIntro eyebrow="AUTHOR" title={name?.replaceAll('-', ' ') || 'Author'} description="Explore the selected works in this international author collection." /><div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{books.map((book, index) => <BookCard key={book.slug} book={book} index={index} />)}</div></section>;
}

export function ForgotPassword() {
  usePageTitle('Forgot password');
  return <section className="page-shell flex min-h-[70vh] items-center justify-center py-16"><form onSubmit={(event) => event.preventDefault()} className="soft-border w-full max-w-lg rounded-2xl bg-card/60 p-8"><p className="eyebrow mb-4">ACCOUNT RECOVERY</p><h1 className="font-display text-4xl text-copy">Reset your password</h1><p className="mt-4 text-sm leading-6 text-muted">Password-reset delivery requires an email service and is not enabled in this development foundation.</p><label className="mt-7 block text-sm text-muted">Email<input type="email" disabled placeholder="Available after email setup" className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 opacity-60" /></label></form></section>;
}

export function Profile() {
  usePageTitle('Profile');
  return <section className="page-shell py-16"><PageIntro eyebrow="PROFILE" title="Reading identity." description="Profile editing will use the authenticated account API once additional address and preference fields are enabled." /></section>;
}

export function Orders() {
  usePageTitle('Order history');
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    api.orders().then(({ items }) => setOrders(items)).catch(() => setOrders([]));
  }, []);
  return <section className="page-shell py-16"><PageIntro eyebrow="ORDER HISTORY" title="Your collected stories." />{orders.length === 0 ? <p className="mt-10 text-muted">No orders have been created in this session.</p> : <div className="mt-10 space-y-3">{orders.map((order) => <article key={order.id} className="rounded-2xl border border-white/[0.08] bg-card/60 p-5"><p className="text-sm text-copy">{order.id}</p><p className="mt-2 text-xs text-muted">{order.status} · ${order.total.toFixed(2)} · {order.items.length} items</p></article>)}</div>}</section>;
}

export function Tracking() {
  usePageTitle('Order tracking');
  return <section className="page-shell py-16"><PageIntro eyebrow="ORDER TRACKING" title="From our shelf to yours." description="Tracking is available after an order has a fulfilment carrier reference." /></section>;
}

export function Legal({ type }) {
  usePageTitle(type === 'privacy' ? 'Privacy policy' : 'Terms');
  return <section className="page-shell max-w-4xl py-16"><PageIntro eyebrow="BOOKNEX" title={type === 'privacy' ? 'Privacy policy' : 'Terms and conditions'} /><div className="mt-10 space-y-5 text-sm leading-7 text-muted"><p>BOOKNEX respects the information shared through this platform and limits it to account, order and browsing needs.</p><p>Development payment and local data handling must be replaced with production-approved services before commercial use.</p></div></section>;
}
