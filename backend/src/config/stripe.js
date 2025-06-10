import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  if (process.env.NODE_ENV === 'production') {
    console.error('❌ FATAL ERROR: STRIPE_SECRET_KEY is not set in production environment.');
    process.exit(1);
  } else {
    console.warn('⚠️ WARNING: STRIPE_SECRET_KEY is not set. Stripe functionality will be disabled.');
  }
}

const stripe = stripeSecretKey ? new Stripe(stripeSecretKey, {
  apiVersion: '2024-04-10', // Use a recent, fixed API version
  typescript: false, // Set to true if using TypeScript
  appInfo: {
    name: 'Montessori Activities App',
    version: '1.0.0',
    url: 'https://github.com/dito-calderon/montessori-app-clone'
  }
}) : null;

export const isStripeEnabled = !!stripe;

export default stripe; 