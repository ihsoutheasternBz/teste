import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
});

export const PLANS = {
  FREE: {
    name: "Gratuito",
    price: 0,
    projectLimit: 3,
    taskLimit: 20,
  },
  PRO: {
    name: "Pro",
    price: 3900, // R$ 39,00 em centavos
    projectLimit: Infinity,
    taskLimit: Infinity,
    stripePriceId: process.env.STRIPE_PRICE_PRO_MONTHLY,
  },
};
