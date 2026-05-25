import { Suspense } from "react";
import WomenProducts from "./WomenProducts";

export const metadata = {
  title: "Women's Shoes | Nike Store",
  description: "Shop the latest Nike shoes for women.",
};

export default function WomenPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 holographic opacity-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            WOMEN&apos;S <span className="text-gradient">SHOES</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Designed for her. Performance meets style in every pair. Find shoes
            that move with you, from running to lifestyle.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="animate-pulse grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="bg-gray-800 rounded-2xl h-96" />
                ))}
              </div>
            }
          >
            <WomenProducts />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
