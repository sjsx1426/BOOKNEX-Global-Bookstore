import { Router } from 'express';
import healthRouter from './health.routes.js';
import booksRouter from './books.routes.js';
import authRouter from './auth.routes.js';
import customerRouter from './customer.routes.js';
import adminRouter from './admin.routes.js';

const router = Router();

router.use('/health', healthRouter);
router.use('/books', booksRouter);
router.use('/auth', authRouter);
router.use('/', customerRouter);
router.use('/admin', adminRouter);

export default router;
