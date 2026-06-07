"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useApp } from "@/providers/AppProvider";
import { getLineProduct } from "@/lib/utils";
import { QuantitySelector } from "./QuantitySelector";

export function QuoteDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { quote, updateQuoteQuantity, removeFromQuote } = useApp();
  return (
    <AnimatePresence>
      {open ? (
        <motion.aside className="fixed inset-0 z-[55] bg-slate-950/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="ml-auto h-full w-full max-w-md overflow-y-auto bg-white p-5 shadow-soft" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black">Quote list</h2>
              <button onClick={onClose} aria-label="Close quote list"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-5 space-y-4">
              {quote.map((line) => {
                const product = getLineProduct(line);
                if (!product) return null;
                return (
                  <div key={line.productId} className="rounded-lg border border-slate-200 p-3">
                    <div className="flex justify-between gap-3">
                      <p className="font-black">{product.name}</p>
                      <button className="text-sm font-bold text-red-600" onClick={() => removeFromQuote(product.id)}>Remove</button>
                    </div>
                    <div className="mt-3"><QuantitySelector value={line.quantity} onChange={(qty) => updateQuoteQuantity(product.id, qty)} /></div>
                  </div>
                );
              })}
            </div>
            <Link onClick={onClose} className="mt-6 block rounded-md bg-primary px-4 py-3 text-center font-black text-white" href="/quote">Complete quote request</Link>
          </motion.div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
