"use client";

import { CalendarPlus } from "lucide-react";
import type { RentalItem } from "@/types";
import { ProductVisual } from "./ProductVisual";
import { formatCurrency } from "@/lib/utils";
import { useApp } from "@/providers/AppProvider";

export function RentalCard({ rental, selectable = false, selected = false, onToggle }: { rental: RentalItem; selectable?: boolean; selected?: boolean; onToggle?: () => void }) {
  const { toast } = useApp();
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <ProductVisual image={rental.image} label={rental.category} />
      <h3 className="mt-4 font-black text-ink">{rental.name}</h3>
      <p className="mt-1 text-sm text-muted">{rental.availability}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <span className="rounded bg-slate-100 p-2 font-bold">Daily {formatCurrency(rental.dailyRate)}</span>
        <span className="rounded bg-slate-100 p-2 font-bold">Weekly {formatCurrency(rental.weeklyRate)}</span>
      </div>
      <p className="mt-3 text-xs font-bold text-muted">Deposit: {formatCurrency(rental.deposit)}</p>
      <button
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-3 py-3 text-sm font-black text-white"
        onClick={() => {
          onToggle?.();
          toast(selectable ? "Rental selection updated" : "Rental request started");
        }}
      >
        <CalendarPlus className="h-4 w-4" />
        {selectable ? (selected ? "Selected" : "Add rental") : "Request rental"}
      </button>
    </div>
  );
}
