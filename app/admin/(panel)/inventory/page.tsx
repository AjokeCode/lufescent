"use client";

import { useMemo, useState } from "react";
import InventoryTable from "@/components/admin/InventoryTable";
import ProductForm from "@/components/admin/ProductForm";
import { inputCls, primaryBtn } from "@/components/admin/fields";
import { useInventory } from "@/app/hooks/useInventory";
import { getStatus } from "@/lib/admin/stock";
import { StockProduct } from "@/lib/admin/types";

type Filter = "all" | "low" | "out";
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "low", label: "Running low" },
  { id: "out", label: "Out of stock" },
];

export default function InventoryPage() {
  const { products, loading, error, reload } = useInventory();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<StockProduct | undefined>();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const status = getStatus(p);
      const okFilter = filter === "all" || status === filter;
      const okQuery = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return okFilter && okQuery;
    });
  }, [products, filter, query]);

  function closeForm() {
    setShowForm(false);
    setEditing(undefined);
  }

  function done() {
    closeForm();
    reload();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif text-3xl font-semibold">Inventory</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className={primaryBtn}>+ Add product</button>
        )}
      </div>

      {showForm && <ProductForm key={editing?.id ?? "new"} product={editing} onDone={done} onCancel={closeForm} />}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === f.id ? "border-espresso bg-espresso text-cream" : "border-espresso/20 hover:border-gold hover:text-gold"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className={`${inputCls} !w-full sm:!w-64`}
        />
      </div>

      {loading ? (
        <p className="text-espresso/60">Loading...</p>
      ) : error ? (
        <p role="alert" className="text-red-700">{error}</p>
      ) : visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-espresso/20 p-10 text-center text-espresso/50">
          {products.length === 0 ? "No products yet. Click “Add product” to start." : "No products match."}
        </p>
      ) : (
        <InventoryTable
          products={visible}
          onChanged={reload}
          onEdit={(p) => {
            setEditing(p);
            setShowForm(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      )}
    </div>
  );
}