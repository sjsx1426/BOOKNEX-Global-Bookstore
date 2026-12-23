import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

export default function AdminDashboard() {
  usePageTitle('Admin dashboard');
  const { user } = useStore();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role === 'ADMIN') api.adminDashboard().then(setStats).catch((requestError) => setError(requestError.message));
  }, [user]);

  if (!user || user.role !== 'ADMIN') return <section className="page-shell py-20"><PageIntro eyebrow="RESTRICTED" title="Administrator access required." /><Link className="mt-6 inline-block text-gold" to="/admin/login">Open admin sign in →</Link></section>;
  return (
    <section className="page-shell py-16">
      <PageIntro eyebrow="BOOKNEX · ADMIN" title="Store overview." description="Inventory, orders and catalog health in one editorial workspace." />
      {error && <p className="mt-6 text-sm text-red-200">{error}</p>}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[['Revenue', stats ? `$${stats.revenue.toFixed(2)}` : '—'], ['Orders', stats?.orders ?? '—'], ['Customers', stats?.customers ?? '—'], ['Books', stats?.books ?? '—'], ['Low stock', stats?.lowStock ?? '—']].map(([label, value]) => <article key={label} className="rounded-2xl border border-white/[0.08] bg-card/60 p-5"><p className="text-xs text-muted">{label}</p><p className="mt-3 font-display text-3xl text-copy">{value}</p></article>)}
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {['Book management', 'Category management', 'Order management'].map((label) => <div key={label} className="min-h-40 rounded-2xl border border-white/[0.08] bg-surface p-6"><p className="text-xs text-gold">WORKSPACE</p><h2 className="mt-8 font-display text-2xl text-copy">{label}</h2></div>)}
      </div>
    </section>
  );
}
