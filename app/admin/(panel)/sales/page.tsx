"use client";

import { useState } from "react";
import SaleForm from "@/components/admin/SaleForm";
import { inputCls } from "@/components/admin/fields";
import { useInventory } from "@/app/hooks/useInventory";
import { useToday } from "@/app/hooks/useToday";
import { voidSale } from "@/lib/admin/api";
import { prettyDate, salesByDay } from "@/lib/admin/stock";
import { formatPrice } from "@/lib/format";

export default function SalesPage() {
  const { products, sales, loading, error, reload } = useInventory();
  const today = useToday();
  const [picked, setPicked] = useState("");
  const date = picked || today; // defaults to today until you choose another day

  const days = salesByDay(sales).slice(0, 14);
  const daySales = sales.filter((s) => s.date === date);
  const dayRevenue = daySales.reduce((sum, s) => sum + s.total, 0);

  async function undo(id: string) {
    if (!window.confirm("Undo this sale? The quantity goes back into stock.")) return;
    await voidSale(id);
    reload();
  }

  if (loading) return <p className="text-espresso/60">Loading...</p>;
  if (error) return <p role="alert" className="text-red-700">{error}</p>;

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl font-semibold">Sales</h1>

      {products.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-espresso/20 p-10 text-center text-espresso/50">
          Add products in Inventory first, then you can record sales here.
        </p>
      ) : (
        <SaleForm products={products} onSaved={reload} />
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-espresso/10 bg-white p-6">
          <h2 className="mb-4 font-serif text-xl font-semibold">Daily totals</h2>
          {days.length === 0 ? (
            <p className="text-sm text-espresso/50">No sales yet.</p>
          ) : (
            <ul className="divide-y divide-espresso/5">
              {days.map((d) => (
                <li key={d.date}>
                  <button
                    onClick={() => setPicked(d.date)}
                    className={`flex w-full items-center justify-between gap-3 py-3 text-left text-sm hover:text-gold ${d.date === date ? "text-gold" : ""}`}
                  >
                    <span>
                      {prettyDate(d.date)}
                      <span className="block text-xs text-espresso/50">{d.units} units · {d.count} sales</span>
                    </span>
                    <span className="font-medium">{formatPrice(d.revenue)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-espresso/10 bg-white p-6 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-semibold">
                Sales on {date ? prettyDate(date) : "..."}
              </h2>
              <p className="text-sm text-espresso/60">Total: {formatPrice(dayRevenue)}</p>
            </div>
            <input
              type="date"
              value={date}
              max={today}
              onChange={(e) => setPicked(e.target.value)}
              aria-label="Choose date"
              className={`${inputCls} !w-auto`}
            />
          </div>

          {daySales.length === 0 ? (
            <p className="text-sm text-espresso/50">No sales on this day.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="text-xs uppercase tracking-widest text-espresso/50">
                  <tr>
                    <th className="pb-3">Product</th>
                    <th className="pb-3">Qty</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-espresso/5">
                  {daySales.map((s) => (
                    <tr key={s.id}>
                      <td className="py-3">{s.productName}</td>
                      <td className="py-3">{s.quantity} {s.unit}{s.quantity === 1 ? "" : "s"}</td>
                      <td className="py-3 font-medium">{formatPrice(s.total)}</td>
                      <td className="py-3 text-espresso/60">{s.customer ?? "—"}</td>
                      <td className="py-3 text-right">
                        <button onClick={() => undo(s.id)} className="text-red-700 hover:underline">Undo</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}