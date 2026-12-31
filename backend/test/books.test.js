
import assert from 'node:assert/strict';
import test from 'node:test';
import { startApi } from './helpers.js';

test('repeated query parameters do not crash the catalogue', async (t) => {
  const call = await startApi(t);
  assert.equal((await call('/books?search=a&search=b')).status, 200);
});

test('catalogue returns books and a matching total', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books');

  assert.equal(status, 200);
  assert.ok(Array.isArray(body.items));
  assert.ok(body.items.length > 0);
  assert.equal(body.total, body.items.length);
});

test('search finds books by title', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books?search=Atomic%20Habits');

  assert.equal(status, 200);
  assert.ok(body.items.some((book) => book.title === 'Atomic Habits'));
});

test('search finds books by author', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books?search=James%20Clear');

  assert.equal(status, 200);
  assert.ok(body.items.some((book) => book.author === 'James Clear'));
});

test('category filter returns only matching books', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books?category=Programming');

  assert.equal(status, 200);
  assert.ok(body.items.length > 0);
  assert.ok(body.items.every((book) => book.category === 'Programming'));
});

test('minimum and maximum price filters are applied', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books?min=20&max=30');

  assert.equal(status, 200);
  assert.ok(body.items.length > 0);
  assert.ok(body.items.every((book) => {
    const price = book.discountPrice || book.price;
    return price >= 20 && price <= 30;
  }));
});

test('price-low sorting orders books by effective price', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books?sort=price-low');

  assert.equal(status, 200);
  const prices = body.items.map((book) => book.discountPrice || book.price);
  assert.deepEqual(prices, [...prices].sort((a, b) => a - b));
});

test('price-high sorting orders books by effective price', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books?sort=price-high');

  assert.equal(status, 200);
  const prices = body.items.map((book) => book.discountPrice || book.price);
  assert.deepEqual(prices, [...prices].sort((a, b) => b - a));
});

test('rating sorting orders books from highest to lowest', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books?sort=rating');

  assert.equal(status, 200);
  const ratings = body.items.map((book) => book.rating);
  assert.deepEqual(ratings, [...ratings].sort((a, b) => b - a));
});

test('categories endpoint returns a sorted list', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books/categories');

  assert.equal(status, 200);
  assert.ok(Array.isArray(body.items));
  assert.ok(body.items.length > 0);
  assert.deepEqual(body.items, [...body.items].sort());
});

test('featured endpoint returns no more than twelve books', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books/featured');

  assert.equal(status, 200);
  assert.ok(Array.isArray(body.items));
  assert.ok(body.items.length <= 12);
});

test('book details endpoint returns a matching book', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books/the-midnight-library');

  assert.equal(status, 200);
  assert.equal(body.title, 'The Midnight Library');
  assert.equal(body.author, 'Matt Haig');
});

test('unknown book slug returns 404', async (t) => {
  const call = await startApi(t);
  const { status, body } = await call('/books/book-that-does-not-exist');

  assert.equal(status, 404);
  assert.equal(body.error, 'Book not found.');
});
