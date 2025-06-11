import { PrismaClient } from '@prisma/client';
import { stripe, isStripeEnabled } from '../../config/stripe.js';

const prisma = new PrismaClient();

// In a real application, these would be stored in your Stripe account
const priceIds = {
  starter: process.env.STRIPE_PRICE_ID_STARTER || 'price_starter_placeholder',
  premium: process.env.STRIPE_PRICE_ID_PREMIUM || 'price_premium_placeholder',
};

export class SubscriptionService {

  /**
   * Creates a Stripe Checkout Session for a user to purchase a subscription.
   * @param {string} userId - The ID of the user.
   * @param {string} planId - The ID of the plan they want to purchase ('starter' or 'premium').
   * @returns {object} The Stripe Checkout Session object.
   */
  async createCheckoutSession(userId, planId) {
    if (!isStripeEnabled) {
      throw new Error('Stripe is not configured. Cannot create checkout session.');
    }

    if (!priceIds[planId]) {
      throw new Error(`Invalid plan ID: ${planId}`);
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { subscription: true }
    });

    if (!user) {
      throw new Error('User not found');
    }

    let stripeCustomerId = user.subscription?.stripeCustomerId;

    // Create a Stripe customer if one doesn't exist
    if (!stripeCustomerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.displayName || user.email, // Use displayName if available
        metadata: {
          userId: user.id,
        },
      });
      stripeCustomerId = customer.id;

      // Update user's subscription record with the new Stripe customer ID
      await prisma.subscription.upsert({
        where: { userId: user.id },
        update: { stripeCustomerId },
        create: {
          userId: user.id,
          stripeCustomerId,
          tier: 'free', // Start as free until payment is successful
          status: 'incomplete',
          currentPeriodStart: new Date(),
          currentPeriodEnd: new Date(),
        }
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      customer: stripeCustomerId,
      line_items: [
        {
          price: priceIds[planId],
          quantity: 1,
        },
      ],
      success_url: `${process.env.FRONTEND_URL}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/subscription/cancelled`,
      metadata: {
        userId: user.id,
        planId: planId,
      }
    });

    return session;
  }

  /**
   * Creates a Stripe Customer Portal session for a user to manage their subscription.
   * @param {string} userId - The ID of the user.
   * @returns {object} The Stripe Customer Portal Session object.
   */
  async createPortalSession(userId) {
    if (!isStripeEnabled) {
      throw new Error('Stripe is not configured. Cannot create portal session.');
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { subscription: true }
    });

    if (!user || !user.subscription?.stripeCustomerId) {
      throw new Error('User or Stripe customer ID not found.');
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: user.subscription.stripeCustomerId,
      return_url: `${process.env.FRONTEND_URL}/subscription`,
    });

    return portalSession;
  }

  /**
   * Handles incoming webhooks from Stripe.
   * @param {object} event - The Stripe event object.
   */
  async handleWebhook(event) {
    switch (event.type) {
      case 'checkout.session.completed':
        await this.handleCheckoutCompleted(event.data.object);
        break;
      
      case 'customer.subscription.updated':
        await this.handleSubscriptionUpdated(event.data.object);
        break;

      case 'customer.subscription.deleted':
        await this.handleSubscriptionDeleted(event.data.object);
        break;

      default:
        console.log(`Unhandled Stripe event type: ${event.type}`);
    }
  }

  async handleCheckoutCompleted(session) {
    const { userId, planId } = session.metadata;
    const stripeSubscriptionId = session.subscription;

    const subscription = await stripe.subscriptions.retrieve(stripeSubscriptionId);

    await prisma.subscription.update({
      where: { userId },
      data: {
        stripeSubscriptionId,
        tier: planId,
        status: subscription.status,
        currentPeriodStart: new Date(subscription.current_period_start * 1000),
        currentPeriodEnd: new Date(subscription.current_period_end * 1000),
      },
    });

    console.log(`✅ Subscription created for user ${userId} on plan ${planId}`);
  }

  async handleSubscriptionUpdated(stripeSubscription) {
    const subscription = await prisma.subscription.findFirst({
      where: { stripeSubscriptionId: stripeSubscription.id },
    });

    if (subscription) {
      await prisma.subscription.update({
        where: { id: subscription.id },
        data: {
          status: stripeSubscription.status,
          tier: Object.keys(priceIds).find(key => priceIds[key] === stripeSubscription.items.data[0].price.id),
          currentPeriodStart: new Date(stripeSubscription.current_period_start * 1000),
          currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
        },
      });
      console.log(`✅ Subscription updated for Stripe ID ${stripeSubscription.id}`);
    }
  }

  async handleSubscriptionDeleted(stripeSubscription) {
    const subscription = await prisma.subscription.findFirst({
      where: { stripeSubscriptionId: stripeSubscription.id },
    });

    if (subscription) {
      await prisma.subscription.update({
        where: { id: subscription.id },
        data: {
          status: 'cancelled',
          tier: 'free',
          // Optionally keep the period end date to allow access until then
        },
      });
      console.log(`✅ Subscription cancelled for Stripe ID ${stripeSubscription.id}`);
    }
  }
} 