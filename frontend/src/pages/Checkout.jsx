import { useState } from 'react';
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
  const [upiId, setUpiId] = useState('');
  const [upiApp, setUpiApp] = useState('UPI');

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
    if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z][a-zA-Z0-9]{2,}$/.test(upiId.trim())) {
      setError('Enter a valid UPI ID, for example name@bank.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const order = await api.createOrder({
        items: cart,
        address,
        couponCode: coupon,
        payment: { method: 'UPI', provider: upiApp, mode: 'demo', upiId: upiId.trim() },
      });
      saveCart([]);
      navigate('/order-confirmation', { state: { order } });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="ly-checkout-page page-shell py-16 sm:py-20">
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
          <h2 className="mt-10 font-display text-2xl text-copy">Pay with UPI</h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {['UPI', 'GPay', 'PhonePe'].map((app) => (
              <button
                key={app}
                type="button"
                onClick={() => setUpiApp(app)}
                className={`min-h-12 rounded-xl border px-3 text-sm transition-colors ${upiApp === app ? 'border-accent bg-accent/[0.09] text-accent' : 'border-white/10 text-muted hover:border-white/25 hover:text-copy'}`}
              >
                {app}
              </button>
            ))}
          </div>
          <label className="mt-5 block text-sm text-muted">
            UPI ID
            <input
              value={upiId}
              onChange={(event) => setUpiId(event.target.value)}
              placeholder="yourname@bank"
              autoComplete="off"
              className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy outline-none placeholder:text-muted/60 focus:border-accent/50"
            />
          </label>
          <p className="mt-3 rounded-xl border border-gold/15 bg-gold/[0.05] px-4 py-3 text-xs leading-5 text-muted">
            Demo UPI mode. No money is transferred and no real UPI credentials are collected or stored.
          </p>
        </div>
        <aside className="h-fit rounded-2xl border border-gold/15 bg-surface p-6">
          <h2 className="font-display text-2xl text-copy">Coupon</h2>
          <input value={coupon} onChange={(event) => setCoupon(event.target.value.toUpperCase())} placeholder="BOOKNEX10" className="mt-4 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-sm text-copy uppercase" />
          {error && <p className="mt-4 text-sm text-red-200">{error}</p>}
          <button disabled={busy} type="submit" className="mt-6 min-h-12 w-full rounded-full bg-accent text-sm font-bold text-background disabled:opacity-60">{busy ? 'Creating order…' : `Pay demo via ${upiApp}`}</button>
        </aside>
      </form>
    </section>
  );
}
