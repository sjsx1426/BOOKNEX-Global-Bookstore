import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo.jsx';
import { useStore } from '../context/StoreContext.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { api } from '../services/api.js';

export default function AdminLogin() {
  usePageTitle('Admin sign in');
  const navigate = useNavigate();
  const { loginSession } = useStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  async function submit(event) {
    event.preventDefault();
    setError('');
    try {
      const result = await api.adminLogin(form);
      loginSession(result.user, result.token);
      navigate('/admin');
    } catch (requestError) {
      setError(requestError.message);
    }
  }
  return (
    <section className="page-shell flex min-h-[70vh] items-center justify-center py-16">
      <form onSubmit={submit} className="soft-border w-full max-w-lg rounded-2xl bg-card/70 p-8">
        <Logo /><p className="eyebrow mb-4 mt-8">STAFF ACCESS</p><h1 className="font-display text-4xl text-copy">Administrator</h1>
        <label className="mt-7 block text-sm text-muted">Email<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy" /></label>
        <label className="mt-4 block text-sm text-muted">Password<input type="password" required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-background/50 px-4 text-copy" /></label>
        {error && <p className="mt-4 text-sm text-red-200">{error}</p>}
        <button type="submit" className="mt-6 min-h-12 w-full rounded-full bg-gold text-sm font-bold text-background">Open dashboard</button>
      </form>
    </section>
  );
}
