import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { isAddress, isCartItems, isWishlist } from '../validation.js';
import { createOrder, getCart, getOrders, getWishlist, setCart, setWishlist } from '../store.js';

const router = Router();
router.use(['/cart', '/wishlist', '/orders'], requireAuth);

router.get('/cart', (req, res) => res.json({ items: getCart(req.user.sub) }));
router.put('/cart', (req, res) => {
  const items = req.body?.items;
  if (!isCartItems(items)) return res.status(400).json({ error: 'Invalid cart items.' });
  return res.json({ items: setCart(req.user.sub, items) });
});
router.get('/wishlist', (req, res) => res.json({ items: getWishlist(req.user.sub) }));
router.put('/wishlist', (req, res) => {
  const items = req.body?.items;
  if (!isWishlist(items)) return res.status(400).json({ error: 'Invalid wishlist items.' });
  return res.json({ items: setWishlist(req.user.sub, [...new Set(items)]) });
});

router.post('/orders', (req, res, next) => {
  try {
    if (!Array.isArray(req.body?.items) || req.body.items.length === 0 || !req.body.address) {
      return res.status(400).json({ error: 'Cart items and a shipping address are required.' });
    }
    if (!isCartItems(req.body.items)) {
      return res.status(400).json({ error: 'Each item needs a valid book and a quantity from 1 to 10.' });
    }
    if (!isAddress(req.body.address)) {
      return res.status(400).json({ error: 'Complete every shipping address field.' });
    }
    if (req.body.payment?.method === 'UPI') {
      const upiId = String(req.body.payment.upiId || '').trim();
      if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z][a-zA-Z0-9]{2,}$/.test(upiId)) {
        return res.status(400).json({ error: 'Enter a valid UPI ID.' });
      }
    }
    const order = createOrder({
      userId: req.user.sub,
      items: req.body.items,
      address: req.body.address,
      couponCode: req.body.couponCode,
      payment: req.body.payment,
    });
    return res.status(201).json(order);
  } catch (error) {
    return next(error);
  }
});

router.get('/orders', (req, res) => res.json({ items: getOrders(req.user.sub) }));

export default router;
