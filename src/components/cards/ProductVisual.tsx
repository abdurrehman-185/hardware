import { cn } from "@/lib/utils";

export function ProductVisual({ image, label, className }: { image: string; label: string; className?: string }) {
  const isAsset = image.startsWith("/") || image.startsWith("http");

  if (isAsset) {
    return (
      <div className={cn("relative aspect-[4/3] overflow-hidden rounded-md bg-slate-100", className)}>
        <img className="h-full w-full object-cover transition duration-300 group-hover:scale-105" src={image} alt={label} loading="lazy" />
        <span className="absolute bottom-3 left-3 rounded bg-white/92 px-2 py-1 text-xs font-black text-ink shadow-sm">{label}</span>
      </div>
    );
  }

  return (
    <div className={cn("product-visual flex aspect-[4/3] items-end rounded-md bg-gradient-to-br p-4", image, className)} role="img" aria-label={label}>
      <span className="relative z-10 rounded bg-white/90 px-2 py-1 text-xs font-black text-ink">{label}</span>
    </div>
  );
}
