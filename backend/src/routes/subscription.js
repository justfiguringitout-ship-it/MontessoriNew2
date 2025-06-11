import express from 'express';
import {
  createCheckoutSession,
  createPortalSession,
  upgradeSubscription,
  cancelSubscription,
  getSubscriptionStatus,
  handleStripeWebhook
} from '../controllers/subscriptionController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public webhook endpoint for Stripe
router.post('/webhook', handleStripeWebhook);

// Protected routes that require authentication
router.use(authenticateToken);

router.post('/create-checkout-session', createCheckoutSession);
router.post('/create-portal-session', createPortalSession);
router.post('/upgrade', upgradeSubscription);
router.post('/cancel', cancelSubscription);
router.get('/status', getSubscriptionStatus);

export default router;