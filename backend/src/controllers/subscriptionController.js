import Stripe from 'stripe';
import { SubscriptionService } from '../services/subscription/SubscriptionService.js';
import { body, validationResult } from 'express-validator';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const subscriptionService = new SubscriptionService();

// Validation rules
export const createCheckoutValidation = [
  body('tier')
    .isIn(['premium', 'ultra_premium'])
    .withMessage('Invalid subscription tier'),
  body('successUrl')
    .isURL()
    .withMessage('Valid success URL is required'),
  body('cancelUrl')
    .isURL()
    .withMessage('Valid cancel URL is required')
];

export const upgradeValidation = [
  body('tier')
    .isIn(['premium', 'ultra_premium'])
    .withMessage('Invalid subscription tier')
];

// Controller functions
export const createCheckoutSession = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const userId = req.user.id;

    if (!planId) {
      return res.status(400).json({ success: false, error: 'planId is required' });
    }

    const session = await subscriptionService.createCheckoutSession(userId, planId);

    res.status(200).json({ success: true, url: session.url });
  } catch (error) {
    next(error);
  }
};

export const createPortalSession = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const session = await subscriptionService.createPortalSession(userId);

    res.status(200).json({ success: true, url: session.url });
  } catch (error) {
    next(error);
  }
};

export const upgradeSubscription = async (req, res, next) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { tier } = req.body;
    const userId = req.user.id;

    const result = await subscriptionService.upgradeSubscription(userId, tier);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const cancelSubscription = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const result = await subscriptionService.cancelSubscription(userId);

    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const getSubscriptionStatus = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const result = await subscriptionService.getSubscriptionStatus(userId);

    res.status(200).json({
      success: true,
      subscription: result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const handleStripeWebhook = async (req, res) => {
  // It's important to use the raw body for signature verification
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    // Use the rawBody saved by our custom middleware
    event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error(`❌ Error verifying webhook signature: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    await subscriptionService.handleWebhook(event);
    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Error handling webhook:', error);
    res.status(500).json({ error: 'Webhook handler failed' });
  }
};