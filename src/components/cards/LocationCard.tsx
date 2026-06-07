"use client";

import { MapPin, Phone, Store } from "lucide-react";
import type { Location } from "@/types";
import { useApp } from "@/providers/AppProvider";

export function LocationCard({ location }: { location: Location }) {
  const { selectedStore, setSelectedStore } = useApp();
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <Store className="h-7 w-7 text-secondary" />
        <div>
          <h3 className="font-black text-ink">{location.name}</h3>
          <p className="mt-1 text-sm text-muted">{location.address}</p>
        </div>
      </div>
      <div className="mt-4 space-y-2 text-sm text-muted">
        <p className="flex gap-2"><Phone className="h-4 w-4" /> {location.phone}</p>
        <p className="flex gap-2"><MapPin className="h-4 w-4" /> {location.deliveryRadius} delivery radius</p>
        <p className="font-bold text-emerald-700">Open now demo status</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {location.services.slice(0, 4).map((service) => (
          <span key={service} className="rounded bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{service}</span>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm font-black">
        <a className="rounded-md border border-slate-300 px-2 py-2" href="#">Directions</a>
        <a className="rounded-md border border-slate-300 px-2 py-2" href={`tel:${location.phone}`}>Call</a>
        <button className="rounded-md bg-primary px-2 py-2 text-white" onClick={() => setSelectedStore(location.id)}>
          {selectedStore === location.id ? "Selected" : "Select"}
        </button>
      </div>
    </article>
  );
}
