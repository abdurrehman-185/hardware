"use client";

import { useEffect, useState } from "react";
import { ClipboardList, GitCompare, Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@/types";
import { QuantitySelector } from "@/components/commerce/QuantitySelector";
import { useApp } from "@/providers/AppProvider";

export function ProductDetailActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, addToQuote, toggleWishlist, addToCompare, addRecentlyViewed } = useApp();
  useEffect(() => addRecentlyViewed(product.id), [addRecentlyViewed, product.id]);
  return (
    <div className="mt-6 rounded-lg border border-slate-200 bg-white p-5">
      <QuantitySelector value={quantity} onChange={setQuantity} />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-black text-white" onClick={() => (product.requiresQuote ? addToQuote(product.id, quantity) : addToCart(product.id, quantity))}>
          <ShoppingCart className="h-5 w-5" /> {product.requiresQuote ? "Request Price / Request Quote" : "Add to Cart"}
        </button>
        <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => addToQuote(product.id, quantity)}>
          <ClipboardList className="h-5 w-5" /> Add to Quote
        </button>
        <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => toggleWishlist(product.id)}>
          <Heart className="h-5 w-5" /> Add to Wishlist
        </button>
        <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => addToCompare(product.id)}>
          <GitCompare className="h-5 w-5" /> Compare
        </button>
      </div>
    </div>
  );
}
