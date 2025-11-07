import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  items: integer("items").notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  stage: text("stage").notNull().default("submitted"),
  failedStage: text("failed_stage"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
}).extend({
  stage: z.enum(["submitted", "inventory", "payment", "fulfilled"]).default("submitted"),
  failedStage: z.enum(["submitted", "inventory", "payment", "fulfilled"]).optional(),
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export const events = pgTable("events", {
  id: varchar("id").primaryKey(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  service: text("service").notNull(),
  eventType: text("event_type").notNull(),
  message: text("message").notNull(),
  level: text("level").notNull().default("info"),
  orderId: varchar("order_id"),
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  timestamp: true,
}).extend({
  level: z.enum(["info", "warning", "error", "success"]).default("info"),
});

export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof events.$inferSelect;

export const inventory = pgTable("inventory", {
  id: varchar("id").primaryKey(),
  productName: text("product_name").notNull(),
  quantity: integer("quantity").notNull().default(0),
});

export const insertInventorySchema = createInsertSchema(inventory).omit({
  id: true,
});

export type InsertInventory = z.infer<typeof insertInventorySchema>;
export type Inventory = typeof inventory.$inferSelect;
