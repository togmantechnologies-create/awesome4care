import { v, ConvexError } from "convex/values";
import { mutation } from "./_generated/server";

export const subscribe = mutation({
  args: {
    email: v.string(),
    name: v.optional(v.string()),
    gdprConsent: v.boolean(),
    source: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (!args.gdprConsent) {
      throw new ConvexError({ code: "BAD_REQUEST", message: "You must consent to receive our newsletter." });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(args.email)) {
      throw new ConvexError({ code: "BAD_REQUEST", message: "Please provide a valid email address." });
    }
    // Check for duplicate
    const existing = await ctx.db
      .query("newsletter_subscribers")
      .withIndex("by_email", (q) => q.eq("email", args.email.toLowerCase()))
      .unique();
    if (existing) {
      throw new ConvexError({ code: "CONFLICT", message: "This email is already subscribed." });
    }
    return await ctx.db.insert("newsletter_subscribers", {
      email: args.email.trim().toLowerCase(),
      name: args.name?.trim() || undefined,
      gdprConsent: true,
      source: args.source || "website",
    });
  },
});
