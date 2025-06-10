import Stripe from 'stripe';
import { PrismaClient } from '@prisma/client';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const prisma = new PrismaClient();

export class SubscriptionService {
  constructor() {
    this.priceIds = {
      premium: process.env.STRIPE_PREMIUM_PRICE_ID || 'price_premium',
      ultra_premium: process.env.STRIPE_ULTRA_PREMIUM_PRICE_ID || 'price_ultra_premium'
    };
  }

  async createCustomer(userId, email) {
    try {
      // Check if customer already exists
      const existingSubscription = await prisma.subscription.findUnique({
        where: { userId }
      });

      if (existingSubscription?.stripeCustomerId) {
        return existingSubscription.stripeCustomerId;
      }

      // Create Stripe customer
      const customer = await stripe.customers.create({
        email,
        metadata: {
          userId
        }
      });

      // Update subscription record with customer ID
      await prisma.subscription.update({
        where: { userId },
        data: {
          stripeCustomerId: customer.id
        }
      });

      return customer.id;
    } catch (error) {
      throw new Error(`Failed to create customer: ${error.message}`);
    }
  }

  async createCheckoutSession(userId, priceId, successUrl, cancelUrl) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { subscription: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Get or create customer
      let customerId = user.subscription?.stripeCustomerId;
      if (!customerId) {
        customerId = await this.createCustomer(userId, user.email);
      }

      // Create checkout session
      const session = await stripe.checkout.sessions.create({
        customer: customerId,
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          userId
        },
        subscription_data: {
          metadata: {
            userId
          }
        }
      });

      return {
        sessionId: session.id,
        url: session.url
      };
    } catch (error) {
      throw new Error(`Failed to create checkout session: ${error.message}`);
    }
  }

  async createPortalSession(userId, returnUrl) {
    try {
      const subscription = await prisma.subscription.findUnique({
        where: { userId }
      });

      if (!subscription?.stripeCustomerId) {
        throw new Error('No customer found');
      }

      const session = await stripe.billingPortal.sessions.create({
        customer: subscription.stripeCustomerId,
        return_url: returnUrl,
      });

      return {
        url: session.url
      };
    } catch (error) {
      throw new Error(`Failed to create portal session: ${error.message}`);
    }
  }

  async upgradeSubscription(userId, newTier) {
    try {
      const validTiers = ['premium', 'ultra_premium'];
      if (!validTiers.includes(newTier)) {
        throw new Error('Invalid subscription tier');
      }

      const user = await prisma.user.findUnique({
        where: { id: userId },
        include: { subscription: true }
      });

      if (!user) {
        throw new Error('User not found');
      }

      const currentTier = user.subscription?.tier || 'free';
      
      // Check if it's actually an upgrade
      const tierLevels = { free: 0, premium: 1, ultra_premium: 2 };
      if (tierLevels[newTier] <= tierLevels[currentTier]) {
        throw new Error('Can only upgrade to a higher tier');
      }

      // Get price ID for new tier
      const priceId = this.priceIds[newTier];
      if (!priceId) {
        throw new Error('Price ID not configured for this tier');
      }

      // If user has no Stripe subscription, they need to go through checkout
      if (!user.subscription?.stripeSubscriptionId) {
        throw new Error('No active Stripe subscription found. Please use checkout flow.');
      }

      // Update existing subscription
      const stripeSubscription = await stripe.subscriptions.retrieve(
        user.subscription.stripeSubscriptionId
      );

      const updatedSubscription = await stripe.subscriptions.update(
        user.subscription.stripeSubscriptionId,
        {
          items: [{
            id: stripeSubscription.items.data[0].id,
            price: priceId,
          }],
          proration_behavior: 'create_prorations',
        }
      );

      // Update database
      await prisma.subscription.update({
        where: { userId },
        data: {
          tier: newTier,
          currentPeriodStart: new Date(updatedSubscription.current_period_start * 1000),
          currentPeriodEnd: new Date(updatedSubscription.current_period_end * 1000),
          status: updatedSubscription.status
        }
      });

      return {
        success: true,
        message: `Subscription upgraded to ${newTier}`,
        tier: newTier
      };
    } catch (error) {
      throw new Error(`Failed to upgrade subscription: ${error.message}`);
    }
  }

  async cancelSubscription(userId) {
    try {
      const subscription = await prisma.subscription.findUnique({
        where: { userId }
      });

      if (!subscription?.stripeSubscriptionId) {
        throw new Error('No active subscription found');
      }

      // Cancel at period end (don't immediately cancel)
      const canceledSubscription = await stripe.subscriptions.update(
        subscription.stripeSubscriptionId,
        {
          cancel_at_period_end: true
        }
      );

      // Update database
      await prisma.subscription.update({
        where: { userId },
        data: {
          status: 'canceling' // Will be updated to 'canceled' by webhook when period ends
        }
      });

      return {
        success: true,
        message: 'Subscription will be canceled at the end of the current period',
        cancelAt: new Date(canceledSubscription.current_period_end * 1000)
      };
    } catch (error) {
      throw new Error(`Failed to cancel subscription: ${error.message}`);
    }
  }

  async handleWebhook(event) {
    try {
      switch (event.type) {
        case 'customer.subscription.created':
          await this.handleSubscriptionCreated(event.data.object);
          break;
        
        case 'customer.subscription.updated':
          await this.handleSubscriptionUpdated(event.data.object);
          break;
        
        case 'customer.subscription.deleted':
          await this.handleSubscriptionDeleted(event.data.object);
          break;
        
        case 'invoice.payment_succeeded':
          await this.handlePaymentSucceeded(event.data.object);
          break;
        
        case 'invoice.payment_failed':
          await this.handlePaymentFailed(event.data.object);
          break;
        
        default:
          console.log(`Unhandled event type: ${event.type}`);
      }
    } catch (error) {
      console.error('Webhook handling error:', error);
      throw error;
    }
  }

  async handleSubscriptionCreated(subscription) {
    const userId = subscription.metadata.userId;
    if (!userId) return;

    // Determine tier from price ID
    let tier = 'free';
    if (subscription.items.data[0].price.id === this.priceIds.premium) {
      tier = 'premium';
    } else if (subscription.items.data[0].price.id === this.priceIds.ultra_premium) {
      tier = 'ultra_premium';
    }

    await prisma.subscription.update({
      where: { userId },
      data: {
        stripeSubscriptionId: subscription.id,
        tier,
        status: subscription.status,
        currentPeriodStart: new Date(subscription.current_period_start * 1000),
        currentPeriodEnd: new Date(subscription.current_period_end * 1000)
      }
    });
  }

  async handleSubscriptionUpdated(subscription) {
    const userId = subscription.metadata.userId;
    if (!userId) return;

    // Determine tier from price ID
    let tier = 'free';
    if (subscription.items.data[0].price.id === this.priceIds.premium) {
      tier = 'premium';
    } else if (subscription.items.data[0].price.id === this.priceIds.ultra_premium) {
      tier = 'ultra_premium';
    }

    await prisma.subscription.update({
      where: { userId },
      data: {
        tier,
        status: subscription.status,
        currentPeriodStart: new Date(subscription.current_period_start * 1000),
        currentPeriodEnd: new Date(subscription.current_period_end * 1000)
      }
    });
  }

  async handleSubscriptionDeleted(subscription) {
    const userId = subscription.metadata.userId;
    if (!userId) return;

    // Revert to free tier
    await prisma.subscription.update({
      where: { userId },
      data: {
        tier: 'free',
        status: 'canceled',
        stripeSubscriptionId: null
      }
    });
  }

  async handlePaymentSucceeded(invoice) {
    const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
    const userId = subscription.metadata.userId;
    
    if (!userId) return;

    // Update subscription status to active
    await prisma.subscription.update({
      where: { userId },
      data: {
        status: 'active'
      }
    });

    // Log revenue analytics
    const tier = await this.getTierFromSubscription(subscription);
    await this.logRevenueAnalytics(tier, invoice.amount_paid / 100); // Convert from cents
  }

  async handlePaymentFailed(invoice) {
    const subscription = await stripe.subscriptions.retrieve(invoice.subscription);
    const userId = subscription.metadata.userId;
    
    if (!userId) return;

    // Update subscription status
    await prisma.subscription.update({
      where: { userId },
      data: {
        status: 'past_due'
      }
    });
  }

  async getTierFromSubscription(subscription) {
    const priceId = subscription.items.data[0].price.id;
    
    if (priceId === this.priceIds.premium) return 'premium';
    if (priceId === this.priceIds.ultra_premium) return 'ultra_premium';
    return 'free';
  }

  async logRevenueAnalytics(tier, amount) {
    const today = new Date();
    const dateRecorded = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    await prisma.revenueAnalytics.upsert({
      where: {
        dateRecorded_subscriptionTier: {
          dateRecorded,
          subscriptionTier: tier
        }
      },
      update: {
        totalRevenue: {
          increment: amount
        },
        netRevenue: {
          increment: amount * 0.971 // Assuming ~2.9% Stripe fee
        },
        stripeFees: {
          increment: amount * 0.029
        }
      },
      create: {
        dateRecorded,
        subscriptionTier: tier,
        totalRevenue: amount,
        netRevenue: amount * 0.971,
        stripeFees: amount * 0.029
      }
    });
  }

  async getSubscriptionStatus(userId) {
    try {
      const subscription = await prisma.subscription.findUnique({
        where: { userId }
      });

      if (!subscription) {
        return {
          tier: 'free',
          status: 'active',
          isActive: true
        };
      }

      const isActive = ['active', 'trialing'].includes(subscription.status);
      
      return {
        tier: subscription.tier,
        status: subscription.status,
        isActive,
        currentPeriodStart: subscription.currentPeriodStart,
        currentPeriodEnd: subscription.currentPeriodEnd,
        stripeCustomerId: subscription.stripeCustomerId,
        stripeSubscriptionId: subscription.stripeSubscriptionId
      };
    } catch (error) {
      throw new Error(`Failed to get subscription status: ${error.message}`);
    }
  }
}