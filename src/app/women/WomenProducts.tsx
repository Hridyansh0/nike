import { getWomenProducts, getUnisexProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export default async function WomenProducts() {
  const [womenShoes, unisexShoes] = await Promise.all([
    getWomenProducts(),
    getUnisexProducts(),
  ]);
  const allShoes = [...womenShoes, ...unisexShoes];

  return (
    <div>
      <p className="text-gray-500 mb-6 text-sm">
        {allShoes.length} products
      </p>
      <ProductGrid products={allShoes} />
    </div>
  );
}
