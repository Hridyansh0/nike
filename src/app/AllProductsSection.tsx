import { getAllProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export default async function AllProductsSection() {
  const allProducts = await getAllProducts();

  return (
    <section className="py-16 bg-gradient-to-b from-transparent to-gray-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-black text-white">
            ALL <span className="text-gradient">SHOES</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Browse our complete collection — {allProducts.length} styles
          </p>
        </div>
        <ProductGrid products={allProducts} />
      </div>
    </section>
  );
}
