import { Link } from 'react-router-dom';

const footerLinks = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/admin/login', label: 'Admin' },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.07] bg-[#090a11]/70">
      <div className="page-shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-xs font-semibold tracking-[0.2em] text-copy">BOOKNEX</Link>
        <p className="text-xs leading-relaxed text-muted">A little more wonder on every page.</p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
          {footerLinks.map(({ to, label }) => (
            <Link key={to} to={to} className="text-xs text-muted transition-colors hover:text-copy">{label}</Link>
          ))}
        </nav>
        <p className="text-xs text-muted">© {new Date().getFullYear()} BOOKNEX</p>
      </div>
    </footer>
  );
}
