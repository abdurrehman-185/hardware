"use client";

import { MapPin } from "lucide-react";
import { locations } from "@/data/locations";
import { useApp } from "@/providers/AppProvider";

export function StoreSelector({ compact = false }: { compact?: boolean }) {
  const { selectedStore, setSelectedStore } = useApp();
  const current = locations.find((location) => location.id === selectedStore) ?? locations[0];
  return (
    <label className={`flex ${compact ? "items-center gap-2" : "flex-col gap-2"} text-sm font-bold text-ink`}>
      <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-secondary" /> Shopping from: {current.name}</span>
      <select className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm" value={selectedStore} onChange={(event) => setSelectedStore(event.target.value)}>
        {locations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}
      </select>
    </label>
  );
}
