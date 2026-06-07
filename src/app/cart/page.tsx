"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";
import { useApp } from "@/providers/AppProvider";
import { QuantitySelector } from "@/components/commerce/QuantitySelector";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { StoreSelector } from "@/components/commerce/StoreSelector";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, getLineProduct, getLinesTotal } from "@/lib/utils";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, addToQuote, toast } = useApp();
  const [promo, setPromo] = useState("");
  const [method, setMethod] = useState("pickup");
  const subtotal = getLinesTotal(cart);
  const discount = promo === "BUILD10" ? subtotal * 0.1 : promo === "CONTRACTOR15" && subtotal > 500 ? subtotal * 0.15 : 0;
  const deliveryFee = method === "delivery" && promo !== "FREESHIP" && subtotal < siteConfig.freeDeliveryThreshold ? siteConfig.deliveryFee : 0;
  const tax = (subtotal - discount) * siteConfig.taxRate;
  const total = subtotal - discount + tax + deliveryFee;
  const recommended = useMemo(() => products.filter((product) => product.isBulkDeal || product.isBestSeller).slice(0, 4), []);
  if (!cart.length) return <div className="container-shell py-10"><EmptyState title="Your cart is empty" text="Add products for pickup, delivery, or mock checkout." /></div>;
  return (
    <div className="container-shell py-10">
      <h1 className="text-4xl font-black">Cart</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.map((line) => {
            const product = getLineProduct(line);
            if (!product) return null;
            return (
              <div key={line.productId} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-black">{product.name}</h2>
                    <p className="text-sm text-muted">{product.brand} / {product.sku}</p>
                    <p className="mt-2 text-lg font-black text-primary">{formatCurrency(product.price)}</p>
                  </div>
                  <QuantitySelector value={line.quantity} onChange={(qty) => updateCartQuantity(product.id, qty)} />
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-sm font-black">
                  <button className="text-red-600" onClick={() => removeFromCart(product.id)}>Remove</button>
                  <button className="text-accent" onClick={() => addToQuote(product.id, line.quantity)}>Save for quote</button>
                </div>
              </div>
            );
          })}
        </div>
        <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black">Order summary</h2>
          <div className="mt-4"><StoreSelector /></div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button className={`rounded-md px-3 py-2 font-black ${method === "pickup" ? "bg-primary text-white" : "border border-slate-300"}`} onClick={() => setMethod("pickup")}>Pickup</button>
            <button className={`rounded-md px-3 py-2 font-black ${method === "delivery" ? "bg-primary text-white" : "border border-slate-300"}`} onClick={() => setMethod("delivery")}>Delivery</button>
          </div>
          <div className="mt-5">
            <div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-secondary" style={{ width: `${Math.min(100, (subtotal / siteConfig.freeDeliveryThreshold) * 100)}%` }} /></div>
            <p className="mt-2 text-xs font-bold text-muted">{subtotal >= siteConfig.freeDeliveryThreshold ? "Free delivery unlocked" : `${formatCurrency(siteConfig.freeDeliveryThreshold - subtotal)} away from free delivery`}</p>
          </div>
          <div className="mt-5 flex gap-2">
            <input className="w-full rounded-md border border-slate-300 px-3 py-2 font-bold uppercase" value={promo} onChange={(e) => setPromo(e.target.value.toUpperCase())} placeholder="Promo code" />
            <button className="rounded-md bg-slate-900 px-3 py-2 font-black text-white" onClick={() => toast("Promo code applied")}>Apply</button>
          </div>
          <div className="mt-5 space-y-2 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></p>
            <p className="flex justify-between"><span>Discount</span><strong>-{formatCurrency(discount)}</strong></p>
            <p className="flex justify-between"><span>Tax</span><strong>{formatCurrency(tax)}</strong></p>
            <p className="flex justify-between"><span>Delivery</span><strong>{formatCurrency(deliveryFee)}</strong></p>
            <p className="flex justify-between border-t border-slate-200 pt-3 text-lg font-black"><span>Total</span><span>{formatCurrency(total)}</span></p>
          </div>
          <Link className="mt-5 block rounded-md bg-primary px-4 py-3 text-center font-black text-white" href="/checkout">Checkout</Link>
          <Link className="mt-3 block text-center text-sm font-black text-accent" href="/products">Continue shopping</Link>
        </aside>
      </div>
      <section className="mt-12"><h2 className="mb-4 text-2xl font-black">Recommended add-ons</h2><ProductGrid products={recommended} compact /></section>
    </div>
  );
}
