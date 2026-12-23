import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import Logo from './Logo.jsx';
import { useSound } from '../context/SoundContext.jsx';

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/categories', label: 'Categories' },
  { to: '/about', label: 'Our story' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart, wishlist, user, logout } = useStore();
  const { enabled, enable, disable, play } = useSound();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="ly-header sticky top-0 z-40 border-b border-white/[0.07] bg-background/85 backdrop-blur-xl">
      <nav className="page-shell ly-navbar-grid min-h-[4.6rem] items-center gap-6" aria-label="Main navigation">
        <Link className="flex shrink-0 items-center gap-2.5" to="/" onClick={closeMenu} aria-label="BOOKNEX home">
          <Logo />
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
          <Link onClick={() => play('click')} className="relative text-sm text-muted transition-colors hover:text-copy" to="/wishlist">
            Wishlist
            {wishlist.length > 0 && <span className="absolute -right-3 -top-2 grid size-4 place-items-center rounded-full bg-gold text-[0.55rem] font-bold text-background">{wishlist.length}</span>}
          </Link>
          <Link onClick={() => play('click')} className="relative text-sm text-muted transition-colors hover:text-copy" to="/cart">
            Bag
            {cart.length > 0 && <span className="absolute -right-3 -top-2 grid size-4 place-items-center rounded-full bg-accent text-[0.55rem] font-bold text-background">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>}
          </Link>
          {user ? (
            <button type="button" onClick={logout} className="rounded-full border border-white/15 px-4 py-2 text-sm text-copy transition-colors hover:border-accent/50 hover:text-accent">
              Sign out
            </button>
          ) : (
            <Link className="rounded-full border border-white/15 px-4 py-2 text-sm text-copy transition-colors hover:border-accent/50 hover:text-accent" to="/login">Sign in</Link>
          )}
          <button
            type="button"
            onClick={() => enabled ? disable() : enable()}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-gold transition-colors hover:border-gold/40"
            aria-label={enabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={enabled ? 'Sound on' : 'Sound off'}
          >
            {enabled ? '◉' : '○'}
          </button>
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
