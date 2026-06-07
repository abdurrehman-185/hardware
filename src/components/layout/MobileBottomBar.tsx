import Link from "next/link";
import { ClipboardList, MapPinned, Phone, ShoppingBag } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function MobileBottomBar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-slate-200 bg-white text-xs font-black shadow-soft md:hidden">
      <Link className="grid place-items-center gap-1 py-2" href="/products"><ShoppingBag className="h-5 w-5" /> Shop</Link>
      <Link className="grid place-items-center gap-1 py-2" href="/quote"><ClipboardList className="h-5 w-5" /> Quote</Link>
      <a className="grid place-items-center gap-1 py-2" href={`tel:${siteConfig.phone}`}><Phone className="h-5 w-5" /> Call</a>
      <Link className="grid place-items-center gap-1 py-2" href="/locations"><MapPinned className="h-5 w-5" /> Directions</Link>
    </nav>
  );
}
