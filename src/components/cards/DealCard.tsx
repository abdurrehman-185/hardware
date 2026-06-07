"use client";

import Link from "next/link";
import { Copy, Tag } from "lucide-react";
import { Deal } from "@/types";
import { useApp } from "@/providers/AppProvider";

export function DealCard({ deal }: { deal: Deal }) {
  const { toast } = useApp();
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <Tag className="h-7 w-7 text-secondary" />
        <span className="rounded bg-orange-100 px-2 py-1 text-xs font-black text-orange-800">{deal.discountLabel}</span>
      </div>
      <h3 className="mt-4 text-lg font-black text-ink">{deal.title}</h3>
      <p className="mt-2 text-sm text-muted">{deal.description}</p>
      <p className="mt-3 text-xs font-bold text-muted">Expires {deal.expiryDate}</p>
      <div className="mt-4 flex gap-2">
        <button
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-black"
          onClick={() => {
            navigator.clipboard?.writeText(deal.promoCode);
            toast("Promo code copied");
          }}
        >
          <Copy className="h-4 w-4" />
          {deal.promoCode}
        </button>
        <Link href="/products" className="rounded-md bg-primary px-3 py-2 text-sm font-black text-white">
          View
        </Link>
      </div>
    </div>
  );
}
