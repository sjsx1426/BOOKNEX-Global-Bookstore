import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageIntro from '../components/PageIntro.jsx';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

export default function Checkout() {
  usePageTitle('Checkout');
  const navigate = useNavigate();
  const { cart, user, saveCart } = useStore();
  const [address, setAddress] = useState({ name: user ? `${user.firstName} ${user.lastName}` : '', line1: '', city: '', postalCode: '', country: 'US' });
  const [coupon, setCoupon] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (cart.length === 0) {
      setError('Your bag is empty.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const order = await api.createOrder({ items: cart, address, couponCode: coupon });
      saveCart([]);
      navigate('/order-confirmation', { state: { order } });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="page-shell py-16 sm:py-20">
      <PageIntro eyebrow="SECURE CHECKOUT" title="Complete your collection." />
      <form onSubmit={submit} className="mt-10 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="rounded-2xl border border-white/[0.08] bg-card/60 p-6">
          <h2 className="font-display text-2xl text-copy">Shipping address</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ['name', 'Full name'], ['line1', 'Street address'], ['city', 'City'], ['postalCode', 'Postal code'],
            ].map(([key, label]) => (
              <label key={key} className="text-sm text-muted">{label}<input required value={address[key]} onChange={(event) => setAddress({ ...address, [key]: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy outline-none focus:border-accent/50" /></label>
            ))}
            <label className="text-sm text-muted">Country<select value={address.country} onChange={(event) => setAddress({ ...address, country: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy outline-none focus:border-accent/50"><option value="US">United States</option><option value="GB">United Kingdom</option><option value="CA">Canada</option><option value="AU">Australia</option><option value="IN">India</option></select></label>
          </div>
          <h2 className="mt-10 font-display text-2xl text-copy">Development payment</h2>
          <p className="mt-3 rounded-xl border border-gold/15 bg-gold/[0.05] px-4 py-3 text-sm text-muted">No card is charged. Payment credentials can be configured for a production gateway later.</p>
        </div>
        <aside className="h-fit rounded-2xl border border-gold/15 bg-surface p-6">
          <h2 className="font-display text-2xl text-copy">Coupon</h2>
          <input value={coupon} onChange={(event) => setCoupon(event.target.value.toUpperCase())} placeholder="BOOKNEX10" className="mt-4 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-sm text-copy uppercase" />
          {error && <p className="mt-4 text-sm text-red-200">{error}</p>}
          <button disabled={busy} type="submit" className="mt-6 min-h-12 w-full rounded-full bg-accent text-sm font-bold text-background disabled:opacity-60">{busy ? 'Creating order…' : 'Place development order'}</button>
        </aside>
      </form>
    </section>
  );
}
