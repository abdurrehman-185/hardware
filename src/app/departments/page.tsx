import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { CategoryCard } from "@/components/cards/CategoryCard";

export const metadata: Metadata = { title: "Departments", description: "Browse BuildMate Hardware departments and buying guides." };

export default function DepartmentsPage() {
  return (
    <div className="container-shell py-10">
      <p className="text-sm font-black uppercase tracking-wide text-secondary">Departments</p>
      <h1 className="mt-2 text-4xl font-black">Everything your project needs, under one roof.</h1>
      <p className="mt-3 max-w-2xl text-muted">Browse tools, paint, plumbing, electrical, materials, safety, garden, cleaning, adhesives, and accessories.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div>
    </div>
  );
}
