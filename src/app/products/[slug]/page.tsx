import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { locations } from "@/data/locations";
import { siteConfig } from "@/data/siteConfig";
import { ProductDetailActions } from "./product-detail-actions";
import { ProductVisual } from "@/components/cards/ProductVisual";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { ReviewCard } from "@/components/cards/ReviewCard";
import { reviews } from "@/data/reviews";
import { formatCurrency } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return {
    title: product?.name ?? "Product",
    description: product?.description,
    openGraph: { title: product?.name, description: product?.description }
  };
}

export default async function ProductDetailPage({ params }: Params) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = products.filter((item) => product.relatedProductIds.includes(item.id)).slice(0, 4);
  const together = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    brand: product.brand,
    description: product.description,
    offers: product.requiresQuote ? undefined : { "@type": "Offer", price: product.price, priceCurrency: siteConfig.currency }
  };

  return (
    <div className="container-shell py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="grid gap-4">
          <ProductVisual image={product.image} label={product.category} className="min-h-[420px]" />
          <div className="grid grid-cols-3 gap-3">{product.images.map((image, index) => <ProductVisual key={index} image={image} label={`${product.name} view ${index + 1}`} />)}</div>
        </div>
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-secondary">{product.brand} / {product.sku}</p>
          <h1 className="mt-2 text-4xl font-black text-ink">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm font-bold text-amber-600"><Star className="h-5 w-5 fill-current" /> {product.rating} ({product.reviewCount} reviews)</div>
          <p className="mt-5 text-4xl font-black text-primary">{product.requiresQuote ? "Request Price / Request Quote" : formatCurrency(product.price)}</p>
          <p className="mt-4 leading-7 text-muted">{product.description}</p>
          <ProductDetailActions product={product} />
          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="font-black">Availability by store</h2>
            <div className="mt-3 grid gap-2">
              {locations.map((location) => <p key={location.id} className="flex justify-between rounded bg-slate-50 px-3 py-2 text-sm"><span>{location.name}</span><strong>{product.stockByLocation[location.id] ?? 0} available</strong></p>)}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_.9fr]">
        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-2xl font-black">Product details</h2>
          <ul className="mt-4 grid gap-2">{product.keyFeatures.map((feature) => <li key={feature} className="rounded bg-slate-50 px-3 py-2 text-sm font-bold">{feature}</li>)}</ul>
          <h3 className="mt-6 font-black">Specifications</h3>
          <table className="mt-3 w-full text-sm">{Object.entries(product.specifications).map(([key, value]) => <tbody key={key}><tr className="border-t border-slate-100"><th className="py-2 text-left">{key}</th><td className="py-2 text-muted">{value}</td></tr></tbody>)}</table>
        </section>
        <section className="rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-2xl font-black">Delivery, warranty, and safety</h2>
          <div className="mt-4 grid gap-3 text-sm text-muted">
            <p><strong className="text-ink">Dimensions:</strong> {product.dimensions}</p>
            <p><strong className="text-ink">Weight:</strong> {product.weight}</p>
            <p><strong className="text-ink">Warranty:</strong> {product.warranty}</p>
            <p><strong className="text-ink">Returns:</strong> {siteConfig.returnPolicySummary}</p>
            <p><strong className="text-ink">Pickup:</strong> {siteConfig.deliveryOptions.join(", ")}</p>
            <p><strong className="text-ink">Safety:</strong> Follow product instructions and local code requirements.</p>
          </div>
          <h3 className="mt-6 font-black">Bulk pricing</h3>
          <div className="mt-3 grid grid-cols-3 gap-2 text-sm font-bold"><span className="rounded bg-slate-100 p-2">10+ items</span><span className="rounded bg-slate-100 p-2">25+ quote</span><span className="rounded bg-slate-100 p-2">50+ trade</span></div>
        </section>
      </div>
      <section className="mt-10"><h2 className="mb-4 text-2xl font-black">Frequently bought together</h2><ProductGrid products={together} compact /></section>
      <section className="mt-10"><h2 className="mb-4 text-2xl font-black">Related products</h2><ProductGrid products={related} compact /></section>
      <section className="mt-10 grid gap-4 md:grid-cols-3">{reviews.slice(0, 3).map((review) => <ReviewCard key={review.id} review={review} />)}</section>
      <section className="mt-10 rounded-lg border border-slate-200 bg-white p-5"><h2 className="text-2xl font-black">Q&A</h2><p className="mt-3 text-muted">Mock customer Q&A placeholder. Connect this area to a review or support platform for production.</p></section>
    </div>
  );
}
