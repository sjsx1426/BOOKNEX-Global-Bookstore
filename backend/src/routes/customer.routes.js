import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createOrder, getCart, getOrders, getWishlist, setCart, setWishlist } from '../store.js';

const router = Router();
router.use(requireAuth);

router.get('/cart', (req, res) => res.json({ items: getCart(req.user.sub) }));
router.put('/cart', (req, res) => res.json({ items: setCart(req.user.sub, req.body.items || []) }));
router.get('/wishlist', (req, res) => res.json({ items: getWishlist(req.user.sub) }));
router.put('/wishlist', (req, res) => res.json({ items: setWishlist(req.user.sub, req.body.items || []) }));

router.post('/orders', (req, res, next) => {
  try {
    if (!Array.isArray(req.body.items) || !req.body.address) {
      return res.status(400).json({ error: 'Cart items and a shipping address are required.' });
    }
    const order = createOrder({
      userId: req.user.sub,
      items: req.body.items,
      address: req.body.address,
      couponCode: req.body.couponCode,
    });
    return res.status(201).json(order);
  } catch (error) {
    return next(error);
  }
});

router.get('/orders', (req, res) => res.json({ items: getOrders(req.user.sub) }));

export default router;
