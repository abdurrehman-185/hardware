"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { products } from "@/data/products";

export function SearchBar({ large = false }: { large?: boolean }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products.filter((product) => [product.name, product.brand, product.category, product.department, product.sku].join(" ").toLowerCase().includes(q)).slice(0, 6);
  }, [query]);
  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 shadow-sm">
        <Search className="h-5 w-5 text-muted" />
        <input
          aria-label="Search products"
          className={`${large ? "h-14 text-base" : "h-11 text-sm"} w-full bg-transparent font-semibold outline-none`}
          placeholder="Search tools, paint, plumbing, electrical, cement..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {results.length ? (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 rounded-lg border border-slate-200 bg-white p-2 shadow-soft">
          {results.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`} className="block rounded-md px-3 py-2 text-sm font-bold hover:bg-slate-100" onClick={() => setQuery("")}>
              {product.name}
              <span className="block text-xs text-muted">{product.category} / {product.sku}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
