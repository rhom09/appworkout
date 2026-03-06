import { Router } from 'express';
import { createLog, getLogs, getSummary } from './logs.controller';
import { authenticate } from '../middlewares/authenticate';

const router = Router();

router.post('/', authenticate, createLog);
router.get('/', authenticate, getLogs);
router.get('/summary', authenticate, getSummary);

export default router;
