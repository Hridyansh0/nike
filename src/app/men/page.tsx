import { Suspense } from "react";
import MenProducts from "./MenProducts";

export const metadata = {
  title: "Men's Shoes | Nike Store",
  description: "Shop the latest Nike shoes for men.",
};

export default function MenPage() {
  return (
    <div className="min-h-screen">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 holographic opacity-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            MEN&apos;S <span className="text-gradient">SHOES</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            From the track to the street. Find your perfect pair from our
            collection of performance and lifestyle shoes built for men.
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
            <MenProducts />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
