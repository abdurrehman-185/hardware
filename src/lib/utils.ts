import { siteConfig } from "@/data/siteConfig";
import { products } from "@/data/products";
import type { CartLine, Product } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: siteConfig.currency
  }).format(amount);
}

export function getLineProduct(line: CartLine) {
  return products.find((product) => product.id === line.productId);
}

export function getLinesTotal(lines: CartLine[]) {
  return lines.reduce((total, line) => {
    const product = getLineProduct(line);
    return total + (product?.price ?? 0) * line.quantity;
  }, 0);
}

export function getStockStatus(product: Product, storeId: string) {
  const stock = product.stockByLocation[storeId] ?? 0;
  if (stock <= 0) return "Out of stock";
  if (stock < 5) return "Low stock";
  return "In stock";
}

export function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function saveJsonFile(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function buildOrderNumber(prefix = "BM") {
  return `${prefix}-${Date.now().toString().slice(-8)}-${Math.floor(Math.random() * 900 + 100)}`;
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone: string) {
  return /^[+()\-\s0-9]{7,}$/.test(phone);
}
