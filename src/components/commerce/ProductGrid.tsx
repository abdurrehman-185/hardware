import type { Product } from "@/types";
import { ProductCard } from "@/components/cards/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";

export function ProductGrid({ products, compact = false }: { products: Product[]; compact?: boolean }) {
  if (!products.length) {
    return <EmptyState title="No products found" text="Try adjusting your search, filters, selected store, or price range." />;
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} compact={compact} />
      ))}
    </div>
  );
}
