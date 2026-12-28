import { Router } from 'express';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { books } from '../data/books.js';
import { getStoreStats } from '../store.js';

const router = Router();
router.use(requireAuth, requireAdmin);

router.get('/dashboard', (_req, res) => {
  res.json({
    ...getStoreStats(),
    books: books.length,
    lowStock: books.filter((book) => book.stock < 20).length,
  });
});

router.get('/books', (_req, res) => res.json({ items: books }));

export default router;
