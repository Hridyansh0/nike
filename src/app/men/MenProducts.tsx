import { getMenProducts, getUnisexProducts } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";

export default async function MenProducts() {
  const [menShoes, unisexShoes] = await Promise.all([
    getMenProducts(),
    getUnisexProducts(),
  ]);
  const allShoes = [...menShoes, ...unisexShoes];

  return (
    <div>
      <p className="text-gray-500 mb-6 text-sm">
        {allShoes.length} products
      </p>
      <ProductGrid products={allShoes} />
    </div>
  );
}
