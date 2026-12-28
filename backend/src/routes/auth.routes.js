import { Router } from 'express';
import { authenticateUser, createUser, findUser, issueToken, publicUser } from '../store.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

function hasCredentials(body) {
  return typeof body?.email === 'string' && typeof body?.password === 'string' && Boolean(body.email && body.password);
}

router.post('/register', (req, res, next) => {
  try {
    const { email, password, firstName, lastName } = req.body || {};
    const allText = [email, password, firstName, lastName].every((value) => typeof value === 'string' && value.trim());
    if (!allText || password.length < 8) {
      return res.status(400).json({ error: 'Provide a valid name, email, and password of at least 8 characters.' });
    }
    const user = createUser({ email, password, firstName, lastName });
    return res.status(201).json({ user, token: issueToken(user) });
  } catch (error) {
    return next(error);
  }
});

router.post('/login', (req, res, next) => {
  try {
    if (!hasCredentials(req.body)) return res.status(400).json({ error: 'Email and password are required.' });
    const user = authenticateUser(req.body);
    const publicUserData = publicUser(user);
    return res.json({ user: publicUserData, token: issueToken(publicUserData) });
  } catch (error) {
    return next(error);
  }
});

router.post('/admin/login', (req, res, next) => {
  try {
    if (!hasCredentials(req.body)) return res.status(400).json({ error: 'Email and password are required.' });
    const user = authenticateUser(req.body);
    if (user.role !== 'ADMIN') return res.status(403).json({ error: 'Administrator access is required.' });
    return res.json({ user: publicUser(user), token: issueToken(publicUser(user)) });
  } catch (error) {
    return next(error);
  }
});

router.get('/me', requireAuth, (req, res) => {
  const user = findUser(req.user.sub);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  return res.json({ user });
});

export default router;
