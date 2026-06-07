"use client";

import { Minus, Plus } from "lucide-react";

export function QuantitySelector({ value, onChange, min = 1 }: { value: number; onChange: (value: number) => void; min?: number }) {
  return (
    <div className="inline-grid grid-cols-[40px_48px_40px] overflow-hidden rounded-md border border-slate-300 bg-white">
      <button className="grid h-10 place-items-center hover:bg-slate-100" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease quantity">
        <Minus className="h-4 w-4" />
      </button>
      <input className="h-10 border-x border-slate-300 text-center font-black outline-none" min={min} type="number" value={value} onChange={(event) => onChange(Math.max(min, Number(event.target.value) || min))} aria-label="Quantity" />
      <button className="grid h-10 place-items-center hover:bg-slate-100" onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
