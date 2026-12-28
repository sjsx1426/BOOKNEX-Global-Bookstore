const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:4000/api/v1';

async function request(path, options = {}) {
  const token = localStorage.getItem('booknex-token');
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error('Cannot reach the BOOKNEX server. Check your connection and try again.');
  }
  const data = await response.json().catch(() => ({ error: 'The server returned an invalid response.' }));
  if (response.status === 401 && token && !path.startsWith('/auth/')) {
    window.dispatchEvent(new Event('booknex:session-expired'));
  }
  if (!response.ok) throw new Error(data.error || 'The request could not be completed.');
  return data;
}

export const api = {
  books: (params = {}) => request(`/books?${new URLSearchParams(params)}`),
  book: (slug) => request(`/books/${slug}`),
  categories: () => request('/books/categories'),
  featured: () => request('/books/featured'),
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  adminLogin: (payload) => request('/auth/admin/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
  cart: () => request('/cart'),
  saveCart: (items) => request('/cart', { method: 'PUT', body: JSON.stringify({ items }) }),
  wishlist: () => request('/wishlist'),
  saveWishlist: (items) => request('/wishlist', { method: 'PUT', body: JSON.stringify({ items }) }),
  createOrder: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  orders: () => request('/orders'),
  adminDashboard: () => request('/admin/dashboard'),
};
