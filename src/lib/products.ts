import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import type { Product } from "@/db/schema";

export async function getAllProducts(): Promise<Product[]> {
  return db.select().from(products);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return db.select().from(products).where(eq(products.featured, true));
}

export async function getMenProducts(): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(eq(products.gender, "men"));
}

export async function getWomenProducts(): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(eq(products.gender, "women"));
}

export async function getUnisexProducts(): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(eq(products.gender, "unisex"));
}
