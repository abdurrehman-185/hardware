"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLineProduct, formatCurrency } from "@/lib/utils";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    const saved = window.localStorage.getItem("bm_last_order");
    setOrder(saved ? JSON.parse(saved) : null);
  }, []);
  const items = (order?.items ?? []) as { productId: string; quantity: number }[];
  return (
    <div className="container-shell py-10">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-black uppercase tracking-wide text-secondary">Order confirmation</p>
        <h1 className="mt-2 text-4xl font-black">Thank you. Your mock order is saved.</h1>
        <p className="mt-3 text-muted">Order number: <strong>{String(order?.orderNumber ?? "No recent order")}</strong></p>
        <div className="mt-6 grid gap-3">
          {items.map((line) => {
            const product = getLineProduct(line);
            return product ? <p key={line.productId} className="flex justify-between rounded bg-slate-50 px-3 py-2"><span>{product.name} x {line.quantity}</span><strong>{formatCurrency(product.price * line.quantity)}</strong></p> : null;
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => window.print()}>Print receipt</button>
          <Link className="rounded-md bg-primary px-4 py-3 font-black text-white" href="/products">Start new order</Link>
        </div>
      </div>
    </div>
  );
}
