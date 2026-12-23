"use client";

import Link from "next/link";
import StatCard from "@/components/admin/StatCard";
import { useInventory } from "@/app/hooks/useInventory";
import { summarize, todayKey, prettyDate } from "@/lib/admin/stock";
import { StockProduct } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";

function StockList({ title, items, empty, tone }: { title: string; items: StockProduct[]; empty: string; tone: "warn" | "danger" }) {
  const dot = tone === "danger" ? "bg-red-500" : "bg-amber-500";
  return (
    <section className="rounded-2xl border border-espresso/10 bg-white p-6">
      <h2 className="mb-4 font-serif text-xl font-semibold">{title}</h2>
      {items.length === 0 ? (
        <p className="text-sm text-espresso/50">{empty}</p>
      ) : (
        <ul className="divide-y divide-espresso/5">
          {items.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className="flex items-center gap-3">
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} aria-hidden />
                {p.name}
              </span>
              <span className="whitespace-nowrap text-espresso/60">
                {p.stock <= 0 ? "0 left" : `${p.stock} ${p.unit}${p.stock === 1 ? "" : "s"} left`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function DashboardPage() {
  const { products, sales, loading, error } = useInventory();

  if (loading) return <p className="text-espresso/60">Loading...</p>;
  if (error) return <p role="alert" className="text-red-700">{error}</p>;

  const s = summarize(products);
  const today = todayKey();
  const todaySales = sales.filter((x) => x.date === today);
  const todayRevenue = todaySales.reduce((sum, x) => sum + x.total, 0);
  const todayUnits = todaySales.reduce((sum, x) => sum + x.quantity, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold">Dashboard</h1>
          <p className="text-sm text-espresso/60">{prettyDate(today)}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/sales" className="rounded-full bg-espresso px-5 py-2.5 text-sm text-cream hover:bg-gold">Record a sale</Link>
          <Link href="/admin/inventory" className="rounded-full border border-espresso/25 px-5 py-2.5 text-sm hover:border-gold hover:text-gold">Manage stock</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Products" value={s.totalProducts} />
        <StatCard label="Units in store" value={s.totalUnits} hint={`Worth ${formatPrice(s.stockValue)}`} />
        <StatCard label="Sold today" value={formatPrice(todayRevenue) ?? "₦0"} hint={`${todayUnits} unit${todayUnits === 1 ? "" : "s"} in ${todaySales.length} sale${todaySales.length === 1 ? "" : "s"}`} />
        <StatCard label="Needs attention" value={s.out.length + s.low.length} tone={s.out.length ? "danger" : s.low.length ? "warn" : "default"} hint={`${s.out.length} out · ${s.low.length} running low`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <StockList title="Out of stock" items={s.out} empty="Nothing is out of stock. 🎉" tone="danger" />
        <StockList title="Running low" items={[...s.low].sort((a, b) => a.stock - b.stock)} empty="No product is running low." tone="warn" />
      </div>

      <section className="rounded-2xl border border-espresso/10 bg-white p-6">
        <h2 className="mb-4 font-serif text-xl font-semibold">Recent sales</h2>
        {sales.length === 0 ? (
          <p className="text-sm text-espresso/50">No sales recorded yet.</p>
        ) : (
          <ul className="divide-y divide-espresso/5">
            {sales.slice(0, 6).map((x) => (
              <li key={x.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                <span>{x.quantity} {x.unit}{x.quantity === 1 ? "" : "s"} · {x.productName}</span>
                <span className="whitespace-nowrap text-espresso/60">{formatPrice(x.total)} · {x.date}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}