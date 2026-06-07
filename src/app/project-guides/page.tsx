"use client";

import { projectGuides } from "@/data/projectGuides";
import { useApp } from "@/providers/AppProvider";

export default function ProjectGuidesPage() {
  const { addToCart, addToQuote } = useApp();
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Project guides</p>
      <h1 className="mt-2 text-4xl font-black">Project checklists for common repairs and upgrades.</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projectGuides.map((guide) => (
          <article key={guide.slug} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-2xl font-black">{guide.title}</h2>
            <p className="mt-2 text-sm font-bold text-accent">{guide.difficulty} / {guide.estimatedTime}</p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div><h3 className="font-black">Tools needed</h3><ul className="mt-2 list-inside list-disc text-sm text-muted">{guide.toolsNeeded.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h3 className="font-black">Materials needed</h3><ul className="mt-2 list-inside list-disc text-sm text-muted">{guide.materialsNeeded.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
            <h3 className="mt-4 font-black">Checklist</h3>
            <ol className="mt-2 list-inside list-decimal text-sm text-muted">{guide.checklist.map((item) => <li key={item}>{item}</li>)}</ol>
            <p className="mt-4 rounded bg-amber-50 p-3 text-sm font-bold text-amber-900">{guide.safetyNotes.join(" ")}</p>
            <div className="mt-4 flex flex-wrap gap-3"><button className="rounded-md bg-primary px-4 py-3 font-black text-white" onClick={() => guide.productIds.forEach((id) => addToCart(id))}>Add materials to cart</button><button className="rounded-md border border-slate-300 px-4 py-3 font-black" onClick={() => guide.productIds.forEach((id) => addToQuote(id))}>Add to quote</button></div>
          </article>
        ))}
      </div>
    </div>
  );
}
