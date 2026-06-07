"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, Info, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import type { CartLine } from "@/types";

type Toast = { id: string; message: string; type?: "success" | "info" };
type SubmissionKey =
  | "bm_orders"
  | "bm_quotes"
  | "bm_rentals"
  | "bm_contractors"
  | "bm_contacts"
  | "bm_newsletter";

type AppContextValue = {
  cart: CartLine[];
  quote: CartLine[];
  wishlist: string[];
  compare: string[];
  recentlyViewed: string[];
  selectedStore: string;
  setSelectedStore: (storeId: string) => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  addToQuote: (productId: string, quantity?: number) => void;
  updateQuoteQuantity: (productId: string, quantity: number) => void;
  removeFromQuote: (productId: string) => void;
  clearQuote: () => void;
  toggleWishlist: (productId: string) => void;
  addToCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  addRecentlyViewed: (productId: string) => void;
  saveSubmission: (key: SubmissionKey, payload: Record<string, unknown>) => void;
  getSubmissions: (key: SubmissionKey) => Record<string, unknown>[];
  clearDemoData: () => void;
  toast: (message: string, type?: Toast["type"]) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}

function mergeLine(lines: CartLine[], productId: string, quantity: number) {
  const existing = lines.find((line) => line.productId === productId);
  if (existing) {
    return lines.map((line) => (line.productId === productId ? { ...line, quantity: line.quantity + quantity } : line));
  }
  return [...lines, { productId, quantity }];
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [quote, setQuote] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [selectedStore, setSelectedStoreState] = useState(siteConfig.selectedDefaultStore);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    setCart(readStorage("bm_cart", []));
    setQuote(readStorage("bm_quote", []));
    setWishlist(readStorage("bm_wishlist", []));
    setCompare(readStorage("bm_compare", []));
    setRecentlyViewed(readStorage("bm_recently_viewed", []));
    setSelectedStoreState(readStorage("bm_selected_store", siteConfig.selectedDefaultStore));
  }, []);

  useEffect(() => writeStorage("bm_cart", cart), [cart]);
  useEffect(() => writeStorage("bm_quote", quote), [quote]);
  useEffect(() => writeStorage("bm_wishlist", wishlist), [wishlist]);
  useEffect(() => writeStorage("bm_compare", compare), [compare]);
  useEffect(() => writeStorage("bm_recently_viewed", recentlyViewed), [recentlyViewed]);
  useEffect(() => writeStorage("bm_selected_store", selectedStore), [selectedStore]);

  const toast = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 3200);
  }, []);

  const setSelectedStore = useCallback(
    (storeId: string) => {
      setSelectedStoreState(storeId);
      toast("Selected store updated");
    },
    [toast]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      cart,
      quote,
      wishlist,
      compare,
      recentlyViewed,
      selectedStore,
      setSelectedStore,
      addToCart: (productId, quantity = 1) => {
        setCart((lines) => mergeLine(lines, productId, Math.max(1, quantity)));
        toast("Added to cart");
      },
      updateCartQuantity: (productId, quantity) => {
        setCart((lines) => (quantity < 1 ? lines.filter((line) => line.productId !== productId) : lines.map((line) => (line.productId === productId ? { ...line, quantity } : line))));
      },
      removeFromCart: (productId) => {
        setCart((lines) => lines.filter((line) => line.productId !== productId));
        toast("Product removed", "info");
      },
      clearCart: () => setCart([]),
      addToQuote: (productId, quantity = 1) => {
        setQuote((lines) => mergeLine(lines, productId, Math.max(1, quantity)));
        toast("Added to quote list");
      },
      updateQuoteQuantity: (productId, quantity) => {
        setQuote((lines) => (quantity < 1 ? lines.filter((line) => line.productId !== productId) : lines.map((line) => (line.productId === productId ? { ...line, quantity } : line))));
      },
      removeFromQuote: (productId) => {
        setQuote((lines) => lines.filter((line) => line.productId !== productId));
        toast("Product removed", "info");
      },
      clearQuote: () => setQuote([]),
      toggleWishlist: (productId) => {
        setWishlist((ids) => (ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId]));
        toast("Wishlist updated");
      },
      addToCompare: (productId) => {
        setCompare((ids) => {
          if (ids.includes(productId)) return ids;
          if (ids.length >= 4) {
            toast("Compare is limited to 4 products", "info");
            return ids;
          }
          toast("Added to compare");
          return [...ids, productId];
        });
      },
      removeFromCompare: (productId) => setCompare((ids) => ids.filter((id) => id !== productId)),
      addRecentlyViewed: (productId) => setRecentlyViewed((ids) => [productId, ...ids.filter((id) => id !== productId)].slice(0, 8)),
      saveSubmission: (key, payload) => {
        const next = [...readStorage<Record<string, unknown>[]>(key, []), { ...payload, createdAt: new Date().toISOString() }];
        writeStorage(key, next);
      },
      getSubmissions: (key) => readStorage<Record<string, unknown>[]>(key, []),
      clearDemoData: () => {
        ["bm_cart", "bm_quote", "bm_wishlist", "bm_compare", "bm_recently_viewed", "bm_orders", "bm_quotes", "bm_rentals", "bm_contractors", "bm_contacts", "bm_newsletter"].forEach((key) =>
          window.localStorage.removeItem(key)
        );
        setCart([]);
        setQuote([]);
        setWishlist([]);
        setCompare([]);
        setRecentlyViewed([]);
        toast("Demo data cleared", "info");
      },
      toast
    }),
    [cart, quote, wishlist, compare, recentlyViewed, selectedStore, setSelectedStore, toast]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[70] flex w-[min(92vw,360px)] flex-col gap-3">
        <AnimatePresence>
          {toasts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-ink shadow-soft"
            >
              {item.type === "info" ? <Info className="h-5 w-5 text-accent" /> : <CheckCircle className="h-5 w-5 text-emerald-600" />}
              <span className="flex-1">{item.message}</span>
              <button aria-label="Dismiss toast" onClick={() => setToasts((current) => current.filter((toastItem) => toastItem.id !== item.id))}>
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}
