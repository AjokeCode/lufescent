import type { Sale, StockProduct, StockStatus } from "./types";

export function getStatus(p: StockProduct): StockStatus {
  if (p.stock <= 0) return "out";
  if (p.stock <= p.lowStockThreshold) return "low";
  return "in";
}

export function summarize(products: StockProduct[]) {
  const out = products.filter((p) => getStatus(p) === "out");
  const low = products.filter((p) => getStatus(p) === "low");
  return {
    totalProducts: products.length,
    totalUnits: products.reduce((sum, p) => sum + p.stock, 0),
    stockValue: products.reduce((sum, p) => sum + p.stock * p.price, 0),
    out,
    low,
  };
}

// YYYY-MM-DD in the user's local time

export const todayKey = () => new Date().toLocaleDateString("en-CA");

export function salesByDay(sales: Sale[]) {
  const map = new Map<string, { date: string; count: number; units: number; revenue: number }>();
  for (const s of sales) {
    const row = map.get(s.date) ?? { date: s.date, count: 0, units: 0, revenue: 0 };
    row.count += 1;
    row.units += s.quantity;
    row.revenue += s.total;
    map.set(s.date, row);
  }
  return [...map.values()].sort((a, b) => b.date.localeCompare(a.date));
}

export function prettyDate(key: string) {
  return new Date(`${key}T00:00:00`).toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}