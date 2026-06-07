import Link from "next/link";
import { ArrowRight, Boxes } from "lucide-react";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/departments/${category.slug}`} className="group rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="mb-4 flex h-28 items-end rounded-md bg-gradient-to-br from-slate-800 via-slate-600 to-orange-500 p-3 text-white">
        <Boxes className="h-8 w-8" />
      </div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-black text-ink">{category.name}</h3>
          <p className="mt-1 text-sm text-muted">{category.description}</p>
        </div>
        <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-secondary transition group-hover:translate-x-1" />
      </div>
      <p className="mt-4 text-xs font-black uppercase tracking-wide text-accent">{category.productCount}+ products</p>
    </Link>
  );
}
