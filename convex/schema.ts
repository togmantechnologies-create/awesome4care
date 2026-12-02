import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    tokenIdentifier: v.string(),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
  }).index("by_token", ["tokenIdentifier"]),

  enquiries: defineTable({
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    enquiryType: v.optional(v.string()),
    message: v.string(),
    status: v.union(v.literal("new"), v.literal("in_progress"), v.literal("resolved")),
  }).index("by_status", ["status"]),

  newsletter_subscribers: defineTable({
    email: v.string(),
    name: v.optional(v.string()),
    gdprConsent: v.boolean(),
    source: v.optional(v.string()),
  }).index("by_email", ["email"]),

  articles: defineTable({
    slug: v.string(),
    title: v.string(),
    excerpt: v.string(),
    body: v.string(),
    category: v.string(),
    categoryColor: v.string(),
    image: v.string(),
    author: v.string(),
    authorRole: v.optional(v.string()),
    readTime: v.string(),
    published: v.boolean(),
  }).index("by_slug", ["slug"]).index("by_published", ["published"]),
});
