import { cn } from "@/lib/utils";

export function ProductVisual({ image, label, className }: { image: string; label: string; className?: string }) {
  return (
    <div className={cn("product-visual flex aspect-[4/3] items-end rounded-md bg-gradient-to-br p-4", image, className)} role="img" aria-label={label}>
      <span className="relative z-10 rounded bg-white/90 px-2 py-1 text-xs font-black text-ink">{label}</span>
    </div>
  );
}
