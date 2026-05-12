import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-12-18.acacia',
});

export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 2900,
    features: ['1 user', 'Basic analytics', 'Email support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 7900,
    features: ['5 users', 'Advanced analytics', 'Priority support', 'API access'],
  },
  {
    id: 'business',
    name: 'Business',
    price: 14900,
    features: ['Unlimited users', 'Custom integrations', 'Dedicated support', 'SLA'],
  },
];
