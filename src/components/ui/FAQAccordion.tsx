"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQAccordion({ faqs }: { faqs: { question: string; answer: string; category?: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => (
        <div key={faq.question} className="rounded-lg border border-slate-200 bg-white">
          <button className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left font-black" onClick={() => setOpen(open === index ? -1 : index)}>
            <span>{faq.question}</span>
            <ChevronDown className={cn("h-5 w-5 transition", open === index && "rotate-180")} />
          </button>
          {open === index ? <p className="border-t border-slate-100 px-4 py-4 text-sm text-muted">{faq.answer}</p> : null}
        </div>
      ))}
    </div>
  );
}
