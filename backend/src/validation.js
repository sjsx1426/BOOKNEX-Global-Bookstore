import { books } from './data/books.js';

const slugs = new Set(books.map((book) => book.slug));

export function isWishlist(items) {
  return Array.isArray(items) && items.length <= books.length && items.every((slug) => slugs.has(slug));
}

export function isAddress(address) {
  return ['name', 'line1', 'city', 'postalCode', 'country'].every(
    (key) => typeof address?.[key] === 'string' && address[key].trim().length > 0 && address[key].length <= 200,
  );
}

export function isCartItems(items) {
  return Array.isArray(items) && items.length <= books.length && items.every(
    (item) => slugs.has(item?.slug) && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 10,
  );
}
