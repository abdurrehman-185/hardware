"use client";

import Link from "next/link";
import { ShoppingCart, ClipboardList, Heart, GitCompare } from "lucide-react";
import type { Product } from "@/types";
import { ProductVisual } from "@/components/cards/ProductVisual";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, getStockStatus } from "@/lib/utils";
import { useApp } from "@/providers/AppProvider";

export function ProductQuickViewModal({ product, open, onClose }: { product: Product | null; open: boolean; onClose: () => void }) {
  const { selectedStore, addToCart, addToQuote, toggleWishlist, addToCompare } = useApp();
  if (!product) return null;
  return (
    <Modal open={open} onClose={onClose} title="Product quick view">
      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <ProductVisual image={product.image} label={product.category} className="min-h-64" />
        <div>
          <div className="flex flex-wrap gap-2">
            {product.isBestSeller ? <Badge tone="accent">Best Seller</Badge> : null}
            {product.isBulkDeal ? <Badge tone="warning">Bulk Deal</Badge> : null}
            {product.isNew ? <Badge tone="success">New Arrival</Badge> : null}
          </div>
          <h3 className="mt-4 text-2xl font-black text-ink">{product.name}</h3>
          <p className="mt-1 text-sm font-bold text-muted">{product.brand} / {product.sku}</p>
          <p className="mt-4 text-3xl font-black text-primary">{product.requiresQuote ? "Request price" : formatCurrency(product.price)}</p>
          <p className="mt-2 text-sm font-bold text-emerald-700">{getStockStatus(product, selectedStore)} at selected store</p>
          <p className="mt-4 text-sm leading-6 text-muted">{product.description}</p>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-3 text-sm font-black text-white" onClick={() => (product.requiresQuote ? addToQuote(product.id) : addToCart(product.id))}>
              <ShoppingCart className="h-4 w-4" /> {product.requiresQuote ? "Request quote" : "Add to cart"}
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-3 text-sm font-black" onClick={() => addToQuote(product.id)}>
              <ClipboardList className="h-4 w-4" /> Add quote
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-3 text-sm font-black" onClick={() => toggleWishlist(product.id)}>
              <Heart className="h-4 w-4" /> Wishlist
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-3 text-sm font-black" onClick={() => addToCompare(product.id)}>
              <GitCompare className="h-4 w-4" /> Compare
            </button>
          </div>
          <Link className="mt-4 inline-flex text-sm font-black text-accent" href={`/products/${product.slug}`}>View full product details</Link>
        </div>
      </div>
    </Modal>
  );
}
