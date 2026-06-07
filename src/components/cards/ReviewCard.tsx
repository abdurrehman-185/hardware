import { Star } from "lucide-react";
import type { Review } from "@/types";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex gap-1 text-amber-500">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="mt-4 text-sm leading-6 text-muted">{review.text}</blockquote>
      <figcaption className="mt-4 font-black text-ink">{review.name}</figcaption>
      <p className="text-xs font-bold uppercase tracking-wide text-accent">{review.customerType}</p>
    </figure>
  );
}
