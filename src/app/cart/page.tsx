import type { Metadata } from "next";
import CartContent from "./CartContent";

export const metadata: Metadata = {
  title: "Cart | Nike Store",
  description: "Your shopping cart.",
};

export default function CartPage() {
  return <CartContent />;
}
