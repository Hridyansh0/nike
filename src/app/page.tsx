import { Suspense } from "react";
import Link from "next/link";
import HeroSection from "./HeroSection";
import FeaturedSection from "./FeaturedSection";
import AllProductsSection from "./AllProductsSection";
import StatsSection from "./StatsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />

      <StatsSection />

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="animate-pulse grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-gray-800 rounded-2xl h-96" />
              ))}
            </div>
          </div>
        }
      >
        <FeaturedSection />
      </Suspense>

      <Suspense
        fallback={
          <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="animate-pulse grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-gray-800 rounded-2xl h-96" />
              ))}
            </div>
          </div>
        }
      >
        <AllProductsSection />
      </Suspense>

      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 holographic opacity-30" />
        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            JUST <span className="text-gradient">DO IT</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Push your limits. Break records. The only one who can tell you
            &quot;you can&apos;t&quot; is you. And you don&apos;t have to
            listen.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/men"
              className="bg-white text-black font-bold px-8 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all"
            >
              Shop Men
            </Link>
            <Link
              href="/women"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white hover:text-black transition-all"
            >
              Shop Women
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
