import Link from "next/link";
import { Clock, Hammer, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function TopBar() {
  return (
    <div className="hidden bg-primary text-white md:block">
      <div className="container-shell flex items-center justify-between gap-4 py-2 text-xs font-bold">
        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> {siteConfig.phone}</span>
          <span className="inline-flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> {siteConfig.openingHours}</span>
          <span className="inline-flex items-center gap-2"><Hammer className="h-3.5 w-3.5" /> Contractor accounts available</span>
          <span className="inline-flex items-center gap-2"><Truck className="h-3.5 w-3.5" /> Same-day pickup on selected items</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/quote">Quote request</Link>
          <Link href="/locations">Locations</Link>
        </div>
      </div>
    </div>
  );
}
