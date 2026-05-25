"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Product } from "@/db/schema";
import { useCartStore } from "@/store/cart";

export default function ProductCard({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showSizes, setShowSizes] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [15, -15]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-15, 15]), {
    stiffness: 300,
    damping: 30,
  });

  function handleMouse(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-white/5 hover:border-orange-500/30 transition-colors"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-800 to-gray-700 p-6">
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(249,115,22,0.15) 0%, transparent 60%)",
          }}
        />
        <motion.img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-contain drop-shadow-2xl"
          style={{ transform: "translateZ(40px)" }}
          whileHover={{ scale: 1.1, rotate: -5 }}
          transition={{ type: "spring", stiffness: 200 }}
        />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            FEATURED
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-1">
          <h3 className="text-white font-semibold text-lg leading-tight">
            {product.name}
          </h3>
          <span className="text-orange-400 font-bold text-lg whitespace-nowrap ml-2">
            ${product.price}
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-1">{product.color}</p>
        <p className="text-gray-500 text-xs uppercase tracking-wide mb-3">
          {product.gender === "unisex" ? "Unisex" : product.gender === "men" ? "Men's Shoes" : "Women's Shoes"}
        </p>

        <div className="flex items-center gap-2 mb-3">
          <span
            className="w-4 h-4 rounded-full border border-white/20"
            style={{ backgroundColor: product.colorHex }}
          />
          <span className="text-gray-400 text-xs">{product.color}</span>
        </div>

        <button
          onClick={() => setShowSizes(!showSizes)}
          className="w-full text-left text-sm text-gray-300 hover:text-white transition-colors mb-2"
        >
          {showSizes ? "Hide sizes" : "Select size"} &#9660;
        </button>

        {showSizes && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="flex flex-wrap gap-1.5 mb-3"
          >
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`text-xs px-2.5 py-1.5 rounded border transition-all ${
                  selectedSize === size
                    ? "border-orange-500 bg-orange-500/20 text-orange-400"
                    : "border-white/10 text-gray-400 hover:border-white/30"
                }`}
              >
                {size}
              </button>
            ))}
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            const size = selectedSize || product.sizes[0];
            addItem(product, size);
          }}
          className="w-full bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-orange-500 hover:text-white transition-colors text-sm"
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}
