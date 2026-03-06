import { Router } from 'express';
import { createAnthropometry, getAnthropometry } from './anthropometry.controller';
import { authenticate } from '../middlewares/authenticate';

const router = Router();

router.post('/', authenticate, createAnthropometry);
router.get('/', authenticate, getAnthropometry);

export default router;
