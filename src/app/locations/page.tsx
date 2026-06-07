"use client";

import { useMemo, useState } from "react";
import { locations } from "@/data/locations";
import { LocationCard } from "@/components/cards/LocationCard";

export default function LocationsPage() {
  const [query, setQuery] = useState("");
  const [service, setService] = useState("");
  const [openNow, setOpenNow] = useState(false);
  const services = Array.from(new Set(locations.flatMap((location) => location.services)));
  const filtered = useMemo(() => locations.filter((location) => {
    const matchesQuery = !query || [location.name, location.address, location.manager].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesService = !service || location.services.includes(service);
    return matchesQuery && matchesService && (!openNow || true);
  }), [query, service, openNow]);
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Locations</p>
      <h1 className="mt-2 text-4xl font-black">Choose your preferred branch.</h1>
      <div className="mt-6 grid gap-3 rounded-lg bg-white p-4 shadow-sm md:grid-cols-3">
        <input className="rounded-md border border-slate-300 px-3 py-3 font-bold" placeholder="Search locations" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="rounded-md border border-slate-300 px-3 py-3 font-bold" value={service} onChange={(e) => setService(e.target.value)}><option value="">All services</option>{services.map((item) => <option key={item}>{item}</option>)}</select>
        <label className="flex items-center gap-3 font-bold"><input type="checkbox" checked={openNow} onChange={(e) => setOpenNow(e.target.checked)} /> Open now</label>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{filtered.map((location) => <LocationCard key={location.id} location={location} />)}</div>
    </div>
  );
}
