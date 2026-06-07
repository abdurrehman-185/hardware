"use client";

import { products } from "@/data/products";
import { useApp } from "@/providers/AppProvider";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";

export default function WishlistPage() {
  const { wishlist } = useApp();
  const items = products.filter((product) => wishlist.includes(product.id));
  return (
    <div className="container-shell py-10">
      <h1 className="text-4xl font-black">Wishlist</h1>
      <p className="mt-3 text-muted">Save products, move them to cart, or add them to quote from the product cards.</p>
      <div className="mt-8">{items.length ? <ProductGrid products={items} /> : <EmptyState title="Your wishlist is empty" text="Save products you want to compare, buy later, or quote." />}</div>
    </div>
  );
}
