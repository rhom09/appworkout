import { Router } from 'express';
import { getAIProfile, generateAIPlan } from './ai.controller';
import { authenticate } from '../middlewares/authenticate';

const router = Router();

router.get('/profile', authenticate, getAIProfile);
router.post('/generate', authenticate, generateAIPlan);

export default router;
