"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Menu, Search, ShoppingCart, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { useApp } from "@/providers/AppProvider";
import { SearchBar } from "@/components/commerce/SearchBar";
import { StoreSelector } from "@/components/commerce/StoreSelector";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { QuoteDrawer } from "@/components/commerce/QuoteDrawer";
import { TopBar } from "./TopBar";

const nav = [
  ["Products", "/products"],
  ["Departments", "/departments"],
  ["Deals", "/deals"],
  ["Services", "/services"],
  ["Rentals", "/rentals"],
  ["Contractors", "/contractors"],
  ["Locations", "/locations"],
  ["About", "/about"],
  ["Contact", "/contact"]
];

export function Header() {
  const { cart, quote } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container-shell grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3 lg:grid-cols-[auto_1fr_auto_auto]">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-primary text-lg font-black text-white">BM</span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-black text-ink">{siteConfig.businessName}</span>
              <span className="block text-xs font-bold text-muted">{siteConfig.tagline}</span>
            </span>
          </Link>
          <nav className="hidden items-center justify-center gap-4 text-sm font-black lg:flex">
            {nav.map(([label, href]) => <Link key={href} className="hover:text-accent" href={href}>{label}</Link>)}
          </nav>
          <div className="hidden max-w-sm lg:block"><SearchBar /></div>
          <div className="flex items-center justify-end gap-2">
            <button className="rounded-md border border-slate-300 p-2 lg:hidden" aria-label="Search"><Search className="h-5 w-5" /></button>
            <button className="relative rounded-md border border-slate-300 p-2" onClick={() => setCartOpen(true)} aria-label="Open cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-secondary px-1 text-xs font-black text-white">{cart.length}</span>
            </button>
            <button className="relative rounded-md border border-slate-300 p-2" onClick={() => setQuoteOpen(true)} aria-label="Open quote list">
              <ClipboardList className="h-5 w-5" />
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs font-black text-white">{quote.length}</span>
            </button>
            <Link className="hidden rounded-md bg-secondary px-4 py-2 text-sm font-black text-white md:inline-flex" href="/products">Shop Products</Link>
            <button className="rounded-md border border-slate-300 p-2 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
          </div>
        </div>
        <div className="container-shell pb-3 lg:hidden"><SearchBar /></div>
        <div className="border-t border-slate-100 bg-slate-50 py-2"><div className="container-shell"><StoreSelector compact /></div></div>
      </header>
      <AnimatePresence>
        {menuOpen ? (
          <motion.div className="fixed inset-0 z-[60] bg-slate-950/45 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="ml-auto h-full w-80 bg-white p-5" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
              <div className="flex items-center justify-between">
                <strong>{siteConfig.businessName}</strong>
                <button onClick={() => setMenuOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
              </div>
              <nav className="mt-6 grid gap-2">
                {nav.map(([label, href]) => (
                  <Link key={href} onClick={() => setMenuOpen(false)} className="rounded-md px-3 py-3 font-black hover:bg-slate-100" href={href}>{label}</Link>
                ))}
                <Link onClick={() => setMenuOpen(false)} className="rounded-md bg-primary px-3 py-3 text-center font-black text-white" href="/quote">Request a Quote</Link>
              </nav>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <QuoteDrawer open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </>
  );
}
