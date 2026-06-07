import Link from "next/link";
import { PackageSearch } from "lucide-react";

export function EmptyState({ title, text, href = "/products", action = "Shop products" }: { title: string; text: string; href?: string; action?: string }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
      <PackageSearch className="mx-auto mb-3 h-10 w-10 text-accent" />
      <h2 className="text-xl font-black text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">{text}</p>
      <Link className="mt-5 inline-flex rounded-md bg-primary px-4 py-3 text-sm font-black text-white" href={href}>
        {action}
      </Link>
    </div>
  );
}
