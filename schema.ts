import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const designOrders = pgTable("design_orders", {
  id: serial("id").primaryKey(),
  designType: text("design_type").notNull(),
  budget: integer("budget").notNull(),
  description: text("description").notNull(),
  contact: text("contact").notNull(),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
