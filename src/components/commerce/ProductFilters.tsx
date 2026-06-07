"use client";

import { categories } from "@/data/categories";
import { brands } from "@/data/brands";

export type ProductFilterState = {
  query: string;
  category: string;
  brand: string;
  maxPrice: number;
  rating: number;
  inStock: boolean;
  productType: string;
  sort: string;
};

export function ProductFilters({ value, onChange }: { value: ProductFilterState; onChange: (value: ProductFilterState) => void }) {
  const update = (patch: Partial<ProductFilterState>) => onChange({ ...value, ...patch });
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-black text-ink">Filters</h2>
      <div className="mt-4 grid gap-4">
        <label className="grid gap-2 text-sm font-bold">Search
          <input className="rounded-md border border-slate-300 px-3 py-3" value={value.query} onChange={(e) => update({ query: e.target.value })} placeholder="Search products" />
        </label>
        <label className="grid gap-2 text-sm font-bold">Category
          <select className="rounded-md border border-slate-300 px-3 py-3" value={value.category} onChange={(e) => update({ category: e.target.value })}>
            <option value="">All categories</option>
            {categories.map((category) => <option key={category.id} value={category.name}>{category.name}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold">Brand
          <select className="rounded-md border border-slate-300 px-3 py-3" value={value.brand} onChange={(e) => update({ brand: e.target.value })}>
            <option value="">All brands</option>
            {brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold">Max price: ${value.maxPrice}
          <input type="range" min="10" max="250" value={value.maxPrice} onChange={(e) => update({ maxPrice: Number(e.target.value) })} />
        </label>
        <label className="grid gap-2 text-sm font-bold">Rating
          <select className="rounded-md border border-slate-300 px-3 py-3" value={value.rating} onChange={(e) => update({ rating: Number(e.target.value) })}>
            <option value={0}>Any rating</option>
            <option value={4}>4+ stars</option>
            <option value={4.5}>4.5+ stars</option>
          </select>
        </label>
        <label className="flex items-center gap-3 text-sm font-bold">
          <input type="checkbox" checked={value.inStock} onChange={(e) => update({ inStock: e.target.checked })} />
          In stock at selected store
        </label>
        <label className="grid gap-2 text-sm font-bold">Product type
          <select className="rounded-md border border-slate-300 px-3 py-3" value={value.productType} onChange={(e) => update({ productType: e.target.value })}>
            <option value="">All products</option>
            <option value="featured">Featured</option>
            <option value="best">Best sellers</option>
            <option value="new">New arrivals</option>
            <option value="bulk">Bulk deals</option>
            <option value="quote">Quote required</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold">Sort
          <select className="rounded-md border border-slate-300 px-3 py-3" value={value.sort} onChange={(e) => update({ sort: e.target.value })}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price low to high</option>
            <option value="price-desc">Price high to low</option>
            <option value="rating">Rating</option>
            <option value="newest">Newest</option>
            <option value="best">Best sellers</option>
          </select>
        </label>
      </div>
    </aside>
  );
}
