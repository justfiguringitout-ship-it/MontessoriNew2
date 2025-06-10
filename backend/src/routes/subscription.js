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

// Webhook endpoint (must be before body parsing middleware)
router.post('/webhook', express.raw({ type: 'application/json' }), handleStripeWebhook);

// Protected routes
router.post('/checkout', authenticateToken, createCheckoutSession);
router.post('/portal', authenticateToken, createPortalSession);
router.post('/upgrade', authenticateToken, upgradeSubscription);
router.post('/cancel', authenticateToken, cancelSubscription);
router.get('/status', authenticateToken, getSubscriptionStatus);

// Create a checkout session
router.post('/create-checkout-session', authenticateToken, createCheckoutSession);

// Create a customer portal session
router.post('/create-portal-session', authenticateToken, createPortalSession);

export default router;