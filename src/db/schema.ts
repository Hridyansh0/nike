import {
  pgTable,
  serial,
  text,
  numeric,
  boolean,
  timestamp,
  pgEnum,
} from "drizzle-orm/pg-core";

export const genderEnum = pgEnum("gender", ["men", "women", "unisex"]);

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  gender: genderEnum("gender").notNull(),
  color: text("color").notNull(),
  colorHex: text("color_hex").notNull(),
  sizes: text("sizes").array().notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull().default("running"),
  inStock: boolean("in_stock").notNull().default(true),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
