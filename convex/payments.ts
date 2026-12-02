"use node";

import { v } from "convex/values";
import Stripe from "stripe";
import { action } from "./_generated/server";

export const createCheckoutSession = action({
  args: {
    courseId: v.string(),
    courseTitle: v.string(),
    coursePrice: v.number(), // in pence (GBP)
    successUrl: v.string(),
    cancelUrl: v.string(),
  },
  handler: async (_ctx, { courseId, courseTitle, coursePrice, successUrl, cancelUrl }) => {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-07-29.dahlia",
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "gbp",
            unit_amount: coursePrice,
            product_data: {
              name: courseTitle,
              description: `Awesome4Care Online Training — ${courseTitle}`,
              metadata: { courseId },
            },
          },
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: { courseId },
      payment_method_types: ["card"],
      billing_address_collection: "auto",
    });

    return { url: session.url, sessionId: session.id };
  },
});
