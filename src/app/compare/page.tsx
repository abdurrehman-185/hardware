"use client";

import { products } from "@/data/products";
import { useApp } from "@/providers/AppProvider";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, getStockStatus } from "@/lib/utils";

export default function ComparePage() {
  const { compare, selectedStore, removeFromCompare } = useApp();
  const items = products.filter((product) => compare.includes(product.id)).slice(0, 4);
  if (!items.length) return <div className="container-shell py-10"><EmptyState title="No products selected for compare" text="Add up to 4 products from product cards or product pages." href="/products" /></div>;
  const rows = [
    ["Name", (id: string) => products.find((p) => p.id === id)?.name],
    ["Brand", (id: string) => products.find((p) => p.id === id)?.brand],
    ["Price", (id: string) => formatCurrency(products.find((p) => p.id === id)?.price ?? 0)],
    ["Rating", (id: string) => products.find((p) => p.id === id)?.rating],
    ["Stock", (id: string) => {
      const product = products.find((p) => p.id === id);
      return product ? getStockStatus(product, selectedStore) : "";
    }],
    ["Key specs", (id: string) => Object.values(products.find((p) => p.id === id)?.specifications ?? {}).slice(0, 2).join(", ")],
    ["Warranty", (id: string) => products.find((p) => p.id === id)?.warranty],
    ["Weight", (id: string) => products.find((p) => p.id === id)?.weight],
    ["Category", (id: string) => products.find((p) => p.id === id)?.category]
  ] as const;
  return (
    <div className="container-shell py-10">
      <h1 className="text-4xl font-black">Compare products</h1>
      <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead><tr className="bg-slate-100"><th className="p-3">Feature</th>{items.map((item) => <th key={item.id} className="p-3">{item.name}<button className="block text-xs font-black text-red-600" onClick={() => removeFromCompare(item.id)}>Remove</button></th>)}</tr></thead>
          <tbody>{rows.map(([label, getter]) => <tr key={label} className="border-t border-slate-100"><th className="p-3">{label}</th>{items.map((item) => <td key={item.id} className="p-3 text-muted">{String(getter(item.id) ?? "")}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
