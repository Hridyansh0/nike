import { getFeaturedProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export default async function FeaturedSection() {
  const featured = await getFeaturedProducts();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              FEATURED <span className="text-gradient">DROPS</span>
            </h2>
            <p className="text-gray-400 mt-2">
              The most wanted shoes right now
            </p>
          </div>
        </div>
        <ProductGrid products={featured} />
      </div>
    </section>
  );
}
