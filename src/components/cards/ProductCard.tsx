"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardList, Eye, GitCompare, Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/types";
import { ProductVisual } from "@/components/cards/ProductVisual";
import { Badge } from "@/components/ui/Badge";
import { QuantitySelector } from "@/components/commerce/QuantitySelector";
import { ProductQuickViewModal } from "@/components/commerce/ProductQuickViewModal";
import { formatCurrency, getStockStatus } from "@/lib/utils";
import { useApp } from "@/providers/AppProvider";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const [quantity, setQuantity] = useState(1);
  const [quickOpen, setQuickOpen] = useState(false);
  const { selectedStore, addToCart, addToQuote, toggleWishlist, addToCompare, wishlist, compare } = useApp();
  const stockStatus = getStockStatus(product, selectedStore);
  return (
    <article className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <ProductVisual image={product.image} label={product.category} />
      </Link>
      <div className="mt-4 flex flex-wrap gap-2">
        {product.isBestSeller ? <Badge tone="accent">Best Seller</Badge> : null}
        {product.isBulkDeal ? <Badge tone="warning">Bulk Deal</Badge> : null}
        {product.isNew ? <Badge tone="success">New Arrival</Badge> : null}
        {!product.isBestSeller && !product.isBulkDeal && !product.isNew ? <Badge>Contractor Choice</Badge> : null}
      </div>
      <div className="mt-3 flex-1">
        <Link href={`/products/${product.slug}`} className="font-black leading-tight text-ink hover:text-accent">{product.name}</Link>
        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-muted">{product.brand} / {product.sku}</p>
        <div className="mt-2 flex items-center gap-1 text-sm font-bold text-amber-600">
          <Star className="h-4 w-4 fill-current" /> {product.rating} <span className="text-muted">({product.reviewCount})</span>
        </div>
        <p className="mt-2 text-sm font-bold text-emerald-700">{stockStatus}</p>
        <p className="mt-3 text-xl font-black text-primary">{product.requiresQuote ? "Request price" : formatCurrency(product.price)}</p>
      </div>
      {!compact ? (
        <div className="mt-4">
          <QuantitySelector value={quantity} onChange={setQuantity} />
        </div>
      ) : null}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-black text-white" onClick={() => (product.requiresQuote ? addToQuote(product.id, quantity) : addToCart(product.id, quantity))}>
          <ShoppingCart className="h-4 w-4" /> {product.requiresQuote ? "Quote" : "Cart"}
        </button>
        <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-black" onClick={() => addToQuote(product.id, quantity)}>
          <ClipboardList className="h-4 w-4" /> Quote
        </button>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <button className="rounded-md border border-slate-200 p-2 hover:bg-slate-100" onClick={() => toggleWishlist(product.id)} aria-label="Add to wishlist">
          <Heart className={`mx-auto h-4 w-4 ${wishlist.includes(product.id) ? "fill-orange-500 text-orange-500" : ""}`} />
        </button>
        <button className="rounded-md border border-slate-200 p-2 hover:bg-slate-100" onClick={() => addToCompare(product.id)} aria-label="Add to compare">
          <GitCompare className={`mx-auto h-4 w-4 ${compare.includes(product.id) ? "text-accent" : ""}`} />
        </button>
        <button className="rounded-md border border-slate-200 p-2 hover:bg-slate-100" onClick={() => setQuickOpen(true)} aria-label="Open quick view">
          <Eye className="mx-auto h-4 w-4" />
        </button>
      </div>
      <ProductQuickViewModal product={product} open={quickOpen} onClose={() => setQuickOpen(false)} />
    </article>
  );
}
