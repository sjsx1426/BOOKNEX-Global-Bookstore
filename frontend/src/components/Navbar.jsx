import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'Our story' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-background/85 backdrop-blur-xl">
      <nav className="page-shell flex min-h-[4.6rem] items-center justify-between gap-6" aria-label="Main navigation">
        <Link className="flex shrink-0 items-center gap-2.5" to="/" onClick={closeMenu} aria-label="BOOKNEX home">
          <span className="grid size-8 place-items-center rounded-lg border border-accent/30 bg-accent/[0.09] text-sm text-accent">B</span>
          <span className="text-[0.95rem] font-semibold tracking-[0.19em]">BOOKNEX</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `text-sm transition-colors hover:text-copy ${isActive ? 'text-copy' : 'text-muted'}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <Link className="text-sm text-muted transition-colors hover:text-copy" to="/wishlist">Wishlist</Link>
          <Link className="text-sm text-muted transition-colors hover:text-copy" to="/cart">Bag</Link>
          <Link className="rounded-full border border-white/15 px-4 py-2 text-sm text-copy transition-colors hover:border-accent/50 hover:text-accent" to="/login">
            Sign in
          </Link>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-white/10 text-xl text-copy md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-white/[0.07] bg-surface md:hidden">
          <div className="page-shell flex flex-col gap-1 py-3">
            {[...links, { to: '/wishlist', label: 'Wishlist' }, { to: '/cart', label: 'Bag' }, { to: '/login', label: 'Sign in' }].map(({ to, label }) => (
              <NavLink key={to} onClick={closeMenu} to={to} className="rounded-lg px-3 py-3 text-sm text-muted transition-colors hover:bg-white/[0.04] hover:text-copy">
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
