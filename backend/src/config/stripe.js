import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

let stripe;
let isStripeEnabled = false;

if (stripeSecretKey) {
  stripe = new Stripe(stripeSecretKey, {
    apiVersion: '2024-04-10', // Use a recent, fixed API version
    typescript: false, // Set to true if using TypeScript in this project
    appInfo: {
      name: 'Montessori Activities App',
      version: '1.0.0'
    }
  });
  isStripeEnabled = true;
  console.log('✅ Stripe SDK initialized successfully.');
} else {
  console.warn('⚠️ WARNING: STRIPE_SECRET_KEY is not set. Stripe-related features will be disabled.');
}

export { stripe, isStripeEnabled }; 