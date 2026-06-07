"use client";

import { useMemo, useState } from "react";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { useApp } from "@/providers/AppProvider";
import { ProductFilters, type ProductFilterState } from "@/components/commerce/ProductFilters";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { ProductCard } from "@/components/cards/ProductCard";

const initialFilters: ProductFilterState = {
  query: "",
  category: "",
  brand: "",
  maxPrice: 250,
  rating: 0,
  inStock: false,
  productType: "",
  sort: "featured"
};

export default function ProductsPage() {
  const [filters, setFilters] = useState(initialFilters);
  const { selectedStore, recentlyViewed } = useApp();
  const filteredProducts = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesQuery = !q || [product.name, product.brand, product.category, product.department, product.sku].join(" ").toLowerCase().includes(q);
      const matchesCategory = !filters.category || product.category === filters.category;
      const matchesBrand = !filters.brand || product.brand === filters.brand;
      const matchesPrice = product.requiresQuote || product.price <= filters.maxPrice;
      const matchesRating = product.rating >= filters.rating;
      const matchesStock = !filters.inStock || (product.stockByLocation[selectedStore] ?? 0) > 0;
      const matchesType =
        !filters.productType ||
        (filters.productType === "featured" && product.isFeatured) ||
        (filters.productType === "best" && product.isBestSeller) ||
        (filters.productType === "new" && product.isNew) ||
        (filters.productType === "bulk" && product.isBulkDeal) ||
        (filters.productType === "quote" && product.requiresQuote);
      return matchesQuery && matchesCategory && matchesBrand && matchesPrice && matchesRating && matchesStock && matchesType;
    });
    return filtered.sort((a, b) => {
      if (filters.sort === "price-asc") return a.price - b.price;
      if (filters.sort === "price-desc") return b.price - a.price;
      if (filters.sort === "rating") return b.rating - a.rating;
      if (filters.sort === "newest") return Number(b.isNew) - Number(a.isNew);
      if (filters.sort === "best") return Number(b.isBestSeller) - Number(a.isBestSeller);
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [filters, selectedStore]);
  const recentProducts = recentlyViewed.map((id) => products.find((product) => product.id === id)).filter(Boolean).slice(0, 4);

  return (
    <div className="container-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-wide text-secondary">Products</p>
        <h1 className="text-4xl font-black text-ink">Shop hardware, tools, and building supplies</h1>
        <p className="mt-3 max-w-2xl text-muted">Search, filter, compare, and add products to cart or quote list with selected-store inventory.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <ProductFilters value={filters} onChange={setFilters} />
        <div>
          <div className="mb-4 flex items-center justify-between rounded-lg bg-white p-4 text-sm font-bold shadow-sm">
            <span>{filteredProducts.length} products found</span>
            <button className="text-accent" onClick={() => setFilters(initialFilters)}>Reset filters</button>
          </div>
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
      {recentProducts.length ? (
        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-black">Recently viewed</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recentProducts.map((product) => product ? <ProductCard key={product.id} product={product} compact /> : null)}
          </div>
        </section>
      ) : null}
    </div>
  );
}
