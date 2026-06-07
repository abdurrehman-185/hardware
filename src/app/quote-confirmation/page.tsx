"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function QuoteConfirmationPage() {
  const [quote, setQuote] = useState<Record<string, unknown> | null>(null);
  useEffect(() => {
    const saved = window.localStorage.getItem("bm_last_quote");
    setQuote(saved ? JSON.parse(saved) : null);
  }, []);
  return (
    <div className="container-shell py-10">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-black uppercase tracking-wide text-secondary">Quote confirmation</p>
        <h1 className="mt-2 text-4xl font-black">Your quote request has been saved.</h1>
        <p className="mt-3 text-muted">Quote request ID: <strong>{String(quote?.quoteId ?? "No recent quote")}</strong></p>
        <Link className="mt-6 inline-flex rounded-md bg-primary px-4 py-3 font-black text-white" href="/products">Continue shopping</Link>
      </div>
    </div>
  );
}
