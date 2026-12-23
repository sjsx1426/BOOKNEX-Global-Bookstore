import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

export default function Categories() {
  usePageTitle('Categories');
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    api.categories().then(({ items }) => setCategories(items)).catch(() => {});
  }, []);

  return (
    <section className="page-shell py-16 sm:py-20">
      <PageIntro eyebrow="READING WORLDS" title="Choose a shelf, begin a journey." description="Move from business and science to fantasy and fiction—every category opens a different kind of door." />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`} className="group relative min-h-44 overflow-hidden rounded-2xl border border-white/[0.08] bg-card p-6">
            <span className="absolute -bottom-10 -right-6 font-display text-9xl text-white/[0.025] transition-colors group-hover:text-accent/[0.08]">{index + 1}</span>
            <p className="text-xs text-gold">COLLECTION · {String(index + 1).padStart(2, '0')}</p>
            <h2 className="mt-12 font-display text-3xl text-copy group-hover:text-accent">{category}</h2>
            <span className="mt-5 inline-block text-sm text-muted">Explore collection →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
