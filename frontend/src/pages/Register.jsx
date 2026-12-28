import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

export default function Register() {
  usePageTitle('Create account');
  const navigate = useNavigate();
  const { loginSession } = useStore();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await api.register(form);
      loginSession(result.user, result.token);
      navigate('/account');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="ly-auth-page page-shell flex min-h-[calc(100vh-8rem)] items-center justify-center py-12">
      <div className="ly-auth-panel soft-border grid w-full max-w-4xl overflow-hidden rounded-[2rem] bg-card/70 lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative hidden overflow-hidden bg-[radial-gradient(circle_at_50%_25%,rgba(212,175,55,.12),transparent_28%),linear-gradient(145deg,#171a27,#090a11)] p-8 lg:flex lg:flex-col lg:justify-between">
          <Logo /><p className="font-display text-4xl leading-tight text-copy">Build a shelf that feels like you.</p>
        </div>
        <form onSubmit={submit} className="p-7 sm:p-10">
          <p className="eyebrow mb-4">JOIN BOOKNEX</p><h1 className="font-display text-4xl text-copy">Create your account</h1>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="text-sm text-muted">First name<input required value={form.firstName} onChange={(event) => setForm({ ...form, firstName: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy outline-none focus:border-accent/50" /></label>
            <label className="text-sm text-muted">Last name<input required value={form.lastName} onChange={(event) => setForm({ ...form, lastName: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy outline-none focus:border-accent/50" /></label>
            <label className="text-sm text-muted sm:col-span-2">Email<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy outline-none focus:border-accent/50" /></label>
            <label className="text-sm text-muted sm:col-span-2">Password · 8 characters minimum<input type="password" minLength={8} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy outline-none focus:border-accent/50" /></label>
          </div>
          {error && <p className="mt-4 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 text-sm text-red-200">{error}</p>}
          <button disabled={busy} type="submit" className="mt-6 min-h-12 w-full rounded-full bg-gold text-sm font-bold text-background disabled:opacity-60">{busy ? 'Creating account…' : 'Create account'}</button>
          <p className="mt-6 text-center text-sm text-muted">Already a reader? <Link className="text-accent" to="/login">Sign in</Link></p>
        </form>
      </div>
    </section>
  );
}
