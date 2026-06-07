"use client";

import { useMemo, useState } from "react";
import { deals } from "@/data/deals";
import { DealCard } from "@/components/cards/DealCard";

export default function DealsPage() {
  const [category, setCategory] = useState("");
  const categories = Array.from(new Set(deals.map((deal) => deal.category)));
  const filtered = useMemo(() => category ? deals.filter((deal) => deal.category === category) : deals, [category]);
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Deals</p>
      <h1 className="mt-2 text-4xl font-black">Promotions, clearance, bulk buys, and contractor specials.</h1>
      <div className="mt-6 flex flex-wrap gap-2"><button className={`rounded-full px-4 py-2 text-sm font-black ${!category ? "bg-primary text-white" : "bg-white"}`} onClick={() => setCategory("")}>All deals</button>{categories.map((item) => <button key={item} className={`rounded-full px-4 py-2 text-sm font-black ${category === item ? "bg-primary text-white" : "bg-white"}`} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{filtered.map((deal) => <DealCard key={deal.id} deal={deal} />)}</div>
    </div>
  );
}
