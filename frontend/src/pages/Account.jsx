import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Account() {
  usePageTitle('My account');
  const { user, logout } = useStore();
  if (!user) return <section className="page-shell py-20"><PageIntro title="Sign in to open your reading room." /><Link className="mt-6 inline-block text-accent" to="/login">Sign in →</Link></section>;
  return (
    <section className="ly-account-page page-shell py-16 sm:py-20">
      <PageIntro eyebrow="MY BOOKNEX" title={`Welcome, ${user.firstName}.`} description="Your profile, orders and saved reading discoveries." />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[['Wishlist', '/wishlist'], ['Shopping bag', '/cart'], ['Order history', '/orders'], ['Profile', '/profile']].map(([label, to]) => <Link key={to} to={to} className="rounded-2xl border border-white/[0.08] bg-card/60 p-6 font-display text-2xl text-copy hover:border-accent/30">{label} →</Link>)}
      </div>
      <button type="button" onClick={logout} className="mt-8 rounded-full border border-white/15 px-5 py-3 text-sm text-muted">Sign out</button>
    </section>
  );
}
