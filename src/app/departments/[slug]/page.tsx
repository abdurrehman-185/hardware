import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

type Params = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  return { title: category?.name ?? "Department", description: category?.description };
}

export default async function DepartmentPage({ params }: Params) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const popular = products.filter((product) => product.category === category.name).slice(0, 8);
  return (
    <div className="container-shell py-10">
      <section className="rounded-lg bg-primary p-8 text-white">
        <p className="text-sm font-black uppercase tracking-wide text-secondary">{category.department}</p>
        <h1 className="mt-2 text-4xl font-black">{category.name}</h1>
        <p className="mt-3 max-w-2xl text-white/75">{category.description}</p>
      </section>
      <section className="mt-10"><h2 className="mb-4 text-2xl font-black">Popular products</h2><ProductGrid products={popular} compact /></section>
      <section className="mt-10 grid gap-6 md:grid-cols-[1fr_.9fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-2xl font-black">Buying guide</h2>
          <p className="mt-3 leading-7 text-muted">Choose by project type, required finish, warranty needs, and selected-store availability. For bulk quantities or job specs, add products to quote and include your material list.</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-2xl font-black">Department FAQ</h2>
          <div className="mt-4"><FAQAccordion faqs={faqs.slice(0, 4)} /></div>
        </div>
      </section>
      <section className="mt-10"><h2 className="mb-4 text-2xl font-black">Related services</h2><div className="grid gap-4 md:grid-cols-3">{services.slice(0, 3).map((service) => <ServiceCard key={service.id} service={service} />)}</div></section>
    </div>
  );
}
