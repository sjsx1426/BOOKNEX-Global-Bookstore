import { books } from './data/books.js';

const slugs = new Set(books.map((book) => book.slug));

export function isCartItems(items) {
  return Array.isArray(items) && items.length <= books.length && items.every(
    (item) => slugs.has(item?.slug) && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 10,
  );
}
