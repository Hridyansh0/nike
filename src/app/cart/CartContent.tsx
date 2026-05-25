"use client";

import { useCartStore } from "@/store/cart";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function CartContent() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } =
    useCartStore();

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-black mb-2">
          YOUR <span className="text-gradient">CART</span>
        </h1>
        <p className="text-gray-400 mb-10">
          {items.length === 0
            ? "Your cart is empty"
            : `${items.length} item${items.length > 1 ? "s" : ""} in your cart`}
        </p>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <svg
              className="w-20 h-20 text-gray-700 mx-auto mb-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <p className="text-gray-500 text-lg mb-6">
              Nothing in your cart yet
            </p>
            <Link
              href="/"
              className="bg-orange-500 text-white font-bold px-8 py-3 rounded-full hover:bg-orange-600 transition-colors"
            >
              Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={`${item.product.id}-${item.size}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 border border-white/5 flex gap-4"
                >
                  <div className="relative w-28 h-28 bg-gray-700 rounded-xl overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      fill
                      className="object-contain p-2"
                      sizes="112px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-semibold truncate">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {item.product.color} | Size {item.size}
                    </p>
                    <p className="text-orange-400 font-bold mt-1">
                      ${item.product.price}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.size,
                            item.quantity - 1
                          )
                        }
                        className="w-7 h-7 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-colors text-sm"
                      >
                        -
                      </button>
                      <span className="text-white font-medium text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.size,
                            item.quantity + 1
                          )
                        }
                        className="w-7 h-7 rounded-full border border-white/20 text-white flex items-center justify-center hover:bg-white/10 transition-colors text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id, item.size)}
                    className="text-gray-500 hover:text-red-500 transition-colors self-start"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
              <div className="flex justify-between text-lg">
                <span className="text-gray-300">Total</span>
                <span className="text-white font-black text-2xl">
                  ${totalPrice().toFixed(2)}
                </span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={clearCart}
                  className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors text-sm font-medium"
                >
                  Clear Cart
                </button>
                <button className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-full hover:bg-orange-600 transition-colors text-sm">
                  Checkout — ${totalPrice().toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
