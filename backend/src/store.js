import { randomUUID } from 'node:crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { books } from './data/books.js';
import { getJwtSecret } from './config/secret.js';

const users = new Map();
const carts = new Map();
const wishlists = new Map();
const orders = [];
const coupons = [
  { code: 'BOOKNEX10', percentOff: 10, minimumAmount: 25, active: true },
  { code: 'READMORE15', percentOff: 15, minimumAmount: 50, active: true },
];

export function createUser({ email, password, firstName, lastName }, role = 'CUSTOMER') {
  const normalized = email.trim().toLowerCase();
  if ([...users.values()].some((user) => user.email === normalized)) {
    const error = new Error('An account already exists for this email.');
    error.status = 409;
    throw error;
  }

  const user = {
    id: `USR-${randomUUID()}`,
    email: normalized,
    passwordHash: bcrypt.hashSync(password, 12),
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    role,
  };
  users.set(user.id, user);
  carts.set(user.id, []);
  wishlists.set(user.id, []);
  return publicUser(user);
}

export function ensureAdmin({ email, password } = {}) {
  if (!email || !password) return null;
  if (password.length < 12) throw new Error('ADMIN_PASSWORD must be at least 12 characters.');
  return createUser({ email, password, firstName: 'Store', lastName: 'Admin' }, 'ADMIN');
}

export function authenticateUser({ email, password }) {
  const normalized = email.trim().toLowerCase();
  const user = [...users.values()].find((entry) => entry.email === normalized);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    const error = new Error('Email or password is incorrect.');
    error.status = 401;
    throw error;
  }
  return user;
}

export function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  };
}

export function issueToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: user.role },
    getJwtSecret(),
    { expiresIn: '7d' },
  );
}

export function findUser(userId) {
  return users.get(userId) ? publicUser(users.get(userId)) : null;
}

export function getBooks(filters = {}) {
  const text = (value) => (typeof value === 'string' ? value : '');
  const query = text(filters.search).trim().toLowerCase();
  const category = text(filters.category);
  const sort = filters.sort || 'featured';
  const min = Number(filters.min) || 0;
  const max = Number(filters.max) || Infinity;
  let result = books.filter((book) => {
    const matchesSearch = !query || `${book.title} ${book.author} ${book.category}`.toLowerCase().includes(query);
    const matchesCategory = !category || category === 'All' || book.category === category;
    const effectivePrice = book.discountPrice || book.price;
    return matchesSearch && matchesCategory && effectivePrice >= min && effectivePrice <= max;
  });
  if (sort === 'price-low') result = [...result].sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
  if (sort === 'price-high') result = [...result].sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
  if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
  return result;
}

export function getBookBySlug(slug) {
  return books.find((book) => book.slug === slug) || null;
}

export function getCategories() {
  return [...new Set(books.map((book) => book.category))].sort();
}

export function getCart(userId) {
  return carts.get(userId) || [];
}

export function setCart(userId, items) {
  carts.set(userId, items);
  return getCart(userId);
}

export function getWishlist(userId) {
  return wishlists.get(userId) || [];
}

export function setWishlist(userId, items) {
  wishlists.set(userId, items);
  return getWishlist(userId);
}

export function createOrder({ userId, items, address, couponCode, payment }) {
  const normalizedItems = items.map((item) => {
    const book = getBookBySlug(item.slug);
    if (!book) throw Object.assign(new Error('One of the selected books no longer exists.'), { status: 400 });
    const quantity = Math.max(1, Math.min(10, Number(item.quantity) || 1));
    return { book, quantity };
  });
  const subtotal = normalizedItems.reduce((sum, item) => sum + (item.book.discountPrice || item.book.price) * item.quantity, 0);
  const coupon = coupons.find((entry) => entry.code === (couponCode || '').trim().toUpperCase() && entry.active);
  const discount = coupon && subtotal >= coupon.minimumAmount ? subtotal * coupon.percentOff / 100 : 0;
  const shipping = subtotal >= 75 ? 0 : 6.95;
  const total = Number((subtotal - discount + shipping).toFixed(2));
  const order = {
    id: `BNX-${randomUUID().slice(0, 13).toUpperCase()}`,
    userId,
    status: 'PAID',
    address,
    items: normalizedItems,
    subtotal: Number(subtotal.toFixed(2)),
    discount: Number(discount.toFixed(2)),
    shipping,
    total,
    paymentMode: 'UPI demo',
    paymentProvider: payment?.provider || 'UPI',
    paymentStatus: 'DEMO_CONFIRMED',
    createdAt: new Date().toISOString(),
  };
  orders.unshift(order);
  carts.set(userId, []);
  return order;
}

export function getStoreStats() {
  return {
    revenue: Number(orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)),
    orders: orders.length,
    customers: [...users.values()].filter((user) => user.role === 'CUSTOMER').length,
  };
}

export function getOrders(userId) {
  return orders.filter((order) => order.userId === userId);
}
