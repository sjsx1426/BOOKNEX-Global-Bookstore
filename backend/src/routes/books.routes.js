import { Router } from 'express';
import { books } from '../data/books.js';
import { getBooks, getBookBySlug, getCategories } from '../store.js';

const router = Router();

router.get('/', (req, res) => {
  const items = getBooks(req.query);
  res.json({ items, total: items.length });
});

router.get('/categories', (_req, res) => {
  res.json({ items: getCategories() });
});

router.get('/featured', (_req, res) => {
  res.json({ items: books.slice(0, 12) });
});

router.get('/:slug', (req, res) => {
  const book = getBookBySlug(req.params.slug);
  if (!book) return res.status(404).json({ error: 'Book not found.' });
  return res.json(book);
});

export default router;
