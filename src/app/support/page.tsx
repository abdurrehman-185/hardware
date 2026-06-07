import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export const metadata: Metadata = { title: "Support and FAQ", description: "Delivery, pickup, returns, warranty, contractor, rental, and quote FAQs." };

export default function SupportPage() {
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Support</p>
      <h1 className="mt-2 text-4xl font-black">Frequently asked questions</h1>
      <div className="mt-8"><FAQAccordion faqs={faqs} /></div>
    </div>
  );
}
