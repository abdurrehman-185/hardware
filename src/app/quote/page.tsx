"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/providers/AppProvider";
import { QuantitySelector } from "@/components/commerce/QuantitySelector";
import { FormInput } from "@/components/forms/FormInput";
import { FormSelect } from "@/components/forms/FormSelect";
import { FormTextarea } from "@/components/forms/FormTextarea";
import { EmptyState } from "@/components/ui/EmptyState";
import { buildOrderNumber, getLineProduct, isValidEmail, isValidPhone } from "@/lib/utils";

export default function QuotePage() {
  const router = useRouter();
  const { quote, updateQuoteQuantity, removeFromQuote, clearQuote, saveSubmission, toast } = useApp();
  const [error, setError] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!quote.length) return setError("Add at least one item to your quote list.");
    if (!isValidEmail(String(formData.get("email") || ""))) return setError("Enter a valid email.");
    if (!isValidPhone(String(formData.get("phone") || ""))) return setError("Enter a valid phone.");
    const quoteId = buildOrderNumber("QUOTE");
    const data = { quoteId, items: quote, ...Object.fromEntries(formData.entries()) };
    saveSubmission("bm_quotes", data);
    window.localStorage.setItem("bm_last_quote", JSON.stringify(data));
    clearQuote();
    toast("Quote submitted");
    router.push("/quote-confirmation");
  }
  if (!quote.length) return <div className="container-shell py-10"><EmptyState title="Your quote list is empty" text="Add products that need pricing, bulk quantities, or project review." href="/products" /></div>;
  return (
    <div className="container-shell py-10">
      <h1 className="text-4xl font-black">Request a quote</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          {quote.map((line) => {
            const product = getLineProduct(line);
            return product ? (
              <div key={line.productId} className="rounded-lg border border-slate-200 bg-white p-4">
                <div className="flex justify-between gap-3"><div><h2 className="font-black">{product.name}</h2><p className="text-sm text-muted">{product.sku}</p></div><button className="font-bold text-red-600" onClick={() => removeFromQuote(product.id)}>Remove</button></div>
                <div className="mt-3"><QuantitySelector value={line.quantity} onChange={(qty) => updateQuoteQuantity(product.id, qty)} /></div>
              </div>
            ) : null;
          })}
        </div>
        <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm" onSubmit={submit}>
          {error ? <p className="rounded bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}
          <FormInput label="Name" name="name" required />
          <FormInput label="Email" name="email" type="email" required />
          <FormInput label="Phone" name="phone" required />
          <FormInput label="Company name" name="companyName" />
          <FormSelect label="Customer type" name="customerType"><option>Homeowner</option><option>Contractor</option><option>Electrician</option><option>Plumber</option><option>Builder</option></FormSelect>
          <FormSelect label="Project type" name="projectType"><option>Renovation</option><option>New build</option><option>Repair</option><option>Maintenance</option><option>Bulk stock</option></FormSelect>
          <FormInput label="Project location" name="projectLocation" />
          <FormInput label="Required delivery date" name="requiredDate" type="date" required />
          <FormSelect label="Urgency" name="urgency"><option>Normal</option><option>Urgent</option><option>Same-day if possible</option></FormSelect>
          <label className="grid gap-2 text-sm font-bold">Material list / drawing upload placeholder<input className="rounded-md border border-dashed border-slate-300 p-3" type="file" disabled /></label>
          <FormTextarea label="Notes" name="notes" required />
          <button className="rounded-md bg-primary px-5 py-3 font-black text-white" type="submit">Submit quote request</button>
        </form>
      </div>
    </div>
  );
}
