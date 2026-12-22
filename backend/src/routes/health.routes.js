import { Router } from 'express';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'booknex-api',
    uptime: process.uptime(),
  });
});

export default router;
