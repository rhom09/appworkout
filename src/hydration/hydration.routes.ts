import { Router } from 'express';
import { getTodayHydration, upsertGoal, addHydration } from './hydration.controller';
import { authenticate } from '../middlewares/authenticate';

const router = Router();

router.get('/today', authenticate, getTodayHydration);
router.post('/goal', authenticate, upsertGoal);
router.post('/add', authenticate, addHydration);

export default router;
