import { Router } from 'express';
import { getPlans, createCheckoutSession, createPortalSession, handleWebhook } from './billing.controller';
import { authenticate } from '../middlewares/authenticate';

const router = Router();

router.get('/plans', authenticate, getPlans);
router.post('/checkout', authenticate, createCheckoutSession);
router.post('/portal', authenticate, createPortalSession);

// Webhook route (no JWT authentication)
router.post('/webhooks/stripe', handleWebhook);

export default router;
