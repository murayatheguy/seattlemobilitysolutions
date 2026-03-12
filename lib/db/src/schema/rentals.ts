import { pgTable, text, serial, boolean, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const rentalsTable = pgTable("rental_equipment", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  dailyRate: numeric("daily_rate", { precision: 10, scale: 2 }).notNull(),
  weeklyRate: numeric("weekly_rate", { precision: 10, scale: 2 }).notNull(),
  monthlyRate: numeric("monthly_rate", { precision: 10, scale: 2 }).notNull(),
  available: boolean("available").notNull().default(true),
  imageUrl: text("image_url"),
});

export const insertRentalSchema = createInsertSchema(rentalsTable).omit({
  id: true,
});

export type InsertRental = z.infer<typeof insertRentalSchema>;
export type Rental = typeof rentalsTable.$inferSelect;
