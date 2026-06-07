import Link from "next/link";
import { ArrowRight, Wrench } from "lucide-react";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <Wrench className="h-8 w-8 text-secondary" />
      <h3 className="mt-4 text-lg font-black text-ink">{service.name}</h3>
      <p className="mt-2 text-sm text-muted">{service.description}</p>
      <p className="mt-3 text-xs font-black uppercase tracking-wide text-accent">{service.price}</p>
      <Link className="mt-4 inline-flex items-center gap-2 text-sm font-black text-primary" href="/contact">
        Request service <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
