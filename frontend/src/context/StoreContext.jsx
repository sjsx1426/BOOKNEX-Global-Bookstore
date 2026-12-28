import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../services/api.js';

const StoreContext = createContext(null);

function readStored(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(fallback)) return Array.isArray(value) ? value : fallback;
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStored('booknex-cart', []));
  const [wishlist, setWishlist] = useState(() => readStored('booknex-wishlist', []));
  const [user, setUser] = useState(() => readStored('booknex-user', null));

  useEffect(() => localStorage.setItem('booknex-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('booknex-wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('booknex-user', JSON.stringify(user)), [user]);

  const mergeGuestData = useRef(false);

  useEffect(() => {
    if (!user) return;
    const merge = mergeGuestData.current;
    mergeGuestData.current = false;

    api.cart().then(({ items }) => {
      if (!merge) return setCart(items);
      const saved = new Set(items.map((item) => item.slug));
      const merged = [...items, ...cart.filter((item) => !saved.has(item.slug))];
      setCart(merged);
      return api.saveCart(merged);
    }).catch(() => {});

    api.wishlist().then(({ items }) => {
      if (!merge) return setWishlist(items);
      const merged = [...new Set([...items, ...wishlist])];
      setWishlist(merged);
      return api.saveWishlist(merged);
    }).catch(() => {});
  }, [user?.id]);

  useEffect(() => {
    function endExpiredSession() {
      localStorage.removeItem('booknex-token');
      setUser(null);
    }
    window.addEventListener('booknex:session-expired', endExpiredSession);
    return () => window.removeEventListener('booknex:session-expired', endExpiredSession);
  }, []);

  function saveCart(items) {
    setCart(items);
    if (user) api.saveCart(items).catch(() => {});
  }

  function addToCart(book) {
    const existing = cart.find((item) => item.slug === book.slug);
    saveCart(existing
      ? cart.map((item) => item.slug === book.slug ? { ...item, quantity: Math.min(10, item.quantity + 1) } : item)
      : [...cart, { slug: book.slug, quantity: 1 }]);
  }

  function updateCart(slug, quantity) {
    saveCart(quantity < 1
      ? cart.filter((item) => item.slug !== slug)
      : cart.map((item) => item.slug === slug ? { ...item, quantity: Math.min(10, quantity) } : item));
  }

  function toggleWishlist(book) {
    const exists = wishlist.includes(book.slug);
    const next = exists ? wishlist.filter((slug) => slug !== book.slug) : [...wishlist, book.slug];
    setWishlist(next);
    if (user) api.saveWishlist(next).catch(() => {});
  }

  function loginSession(nextUser, token) {
    localStorage.setItem('booknex-token', token);
    mergeGuestData.current = true;
    setUser(nextUser);
  }

  function logout() {
    localStorage.removeItem('booknex-token');
    setUser(null);
    setCart([]);
    setWishlist([]);
  }

  const value = useMemo(() => ({
    cart, wishlist, user, addToCart, updateCart, toggleWishlist, saveCart, loginSession, logout,
  }), [cart, wishlist, user]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}
