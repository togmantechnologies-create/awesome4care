import { v, ConvexError } from "convex/values";
import { mutation, query } from "./_generated/server";

export const submit = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    enquiryType: v.optional(v.string()),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    if (!args.name.trim() || !args.email.trim() || !args.message.trim()) {
      throw new ConvexError({ code: "BAD_REQUEST", message: "Name, email and message are required." });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(args.email)) {
      throw new ConvexError({ code: "BAD_REQUEST", message: "Please provide a valid email address." });
    }
    return await ctx.db.insert("care_inquiries", {
      name: args.name.trim(),
      email: args.email.trim().toLowerCase(),
      phone: args.phone?.trim() || undefined,
      enquiryType: args.enquiryType || undefined,
      message: args.message.trim(),
      status: "new",
    });
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("enquiries").order("desc").take(100);
  },
});
