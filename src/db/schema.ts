import { pgTable, serial, text, integer, timestamp, jsonb, numeric } from "drizzle-orm/pg-core";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  occasion: text("occasion"),
  note: text("note"),
  items: jsonb("items").notNull(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  itemCount: integer("item_count").notNull(),
  status: text("status").notNull().default("pendiente"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
