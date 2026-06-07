"use client";

import { useEffect, useState } from "react";
import { AdminTable } from "@/components/admin/AdminTable";
import { ExportButton } from "@/components/admin/ExportButton";
import { useApp } from "@/providers/AppProvider";

const keys = {
  orders: "bm_orders",
  quotes: "bm_quotes",
  rentals: "bm_rentals",
  contractors: "bm_contractors",
  contacts: "bm_contacts",
  newsletter: "bm_newsletter"
} as const;

export default function AdminPage() {
  const { clearDemoData } = useApp();
  const [data, setData] = useState<Record<string, Record<string, unknown>[]>>({});
  function load() {
    const next: Record<string, Record<string, unknown>[]> = {};
    Object.entries(keys).forEach(([name, key]) => {
      next[name] = JSON.parse(window.localStorage.getItem(key) || "[]");
    });
    next.cart = JSON.parse(window.localStorage.getItem("bm_cart") || "[]");
    next.quote = JSON.parse(window.localStorage.getItem("bm_quote") || "[]");
    next.selectedStore = [{ selectedStore: window.localStorage.getItem("bm_selected_store") || "" }];
    setData(next);
  }
  useEffect(() => load(), []);
  const metrics = [
    ["Demo orders", data.orders?.length ?? 0],
    ["Quote requests", data.quotes?.length ?? 0],
    ["Contractor applications", data.contractors?.length ?? 0],
    ["Rental requests", data.rentals?.length ?? 0],
    ["Contact messages", data.contacts?.length ?? 0],
    ["Newsletter signups", data.newsletter?.length ?? 0],
    ["Cart demo lines", data.cart?.length ?? 0],
    ["Selected store records", data.selectedStore?.length ?? 0]
  ];
  return (
    <div className="container-shell py-10">
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 font-bold text-amber-900">Demo Admin Panel - connect to Supabase, Firebase, or a real backend for production.</div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3"><h1 className="text-4xl font-black">Local demo admin</h1><div className="flex gap-3"><ExportButton data={data} /><button className="rounded-md border border-red-300 px-4 py-3 font-black text-red-700" onClick={() => { clearDemoData(); setTimeout(load, 50); }}>Clear demo data</button></div></div>
      <div className="mt-8 grid gap-4 md:grid-cols-4">{metrics.map(([label, value]) => <div key={label} className="rounded-lg bg-white p-5 shadow-sm"><p className="text-sm font-bold text-muted">{label}</p><p className="mt-2 text-3xl font-black text-primary">{value}</p></div>)}</div>
      <div className="mt-8 grid gap-6">
        <AdminTable title="Orders" rows={data.orders ?? []} />
        <AdminTable title="Quote requests" rows={data.quotes ?? []} />
        <AdminTable title="Rental requests" rows={data.rentals ?? []} />
        <AdminTable title="Contractor applications" rows={data.contractors ?? []} />
        <AdminTable title="Contact messages" rows={data.contacts ?? []} />
        <AdminTable title="Newsletter signups" rows={data.newsletter ?? []} />
      </div>
    </div>
  );
}
