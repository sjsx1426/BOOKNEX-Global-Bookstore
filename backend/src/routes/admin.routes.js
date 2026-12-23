import { Router } from 'express';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { books } from '../data/books.js';
import { getOrders } from '../store.js';

const router = Router();
router.use(requireAuth, requireAdmin);

router.get('/dashboard', (req, res) => {
  const orders = getOrders(req.user.sub);
  res.json({
    revenue: orders.reduce((sum, order) => sum + order.total, 0),
    orders: orders.length,
    customers: 1,
    books: books.length,
    lowStock: books.filter((book) => book.stock < 20).length,
  });
});

router.get('/books', (_req, res) => res.json({ items: books }));

export default router;
