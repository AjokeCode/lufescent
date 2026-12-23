"use client";

import { useState } from "react";
import { deleteProduct, restockProduct } from "@/lib/admin/api";
import { getStatus } from "@/lib/admin/stock";
import { StockProduct } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";
import StockBadge from "./StockBagde";
import { inputCls } from "./fields";

function RestockCell({ product, onChanged }: { product: StockProduct; onChanged: () => void }) {
  const [qty, setQty] = useState("");
  const [busy, setBusy] = useState(false);

  async function add() {
    const n = Number(qty);
    if (!(n > 0)) return;
    setBusy(true);
    try {
      await restockProduct(product.id, n);
      setQty("");
      onChanged();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        min="1"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        placeholder="Qty"
        aria-label={`Restock quantity for ${product.name}`}
        className={`${inputCls} !w-20 !py-1.5`}
      />
      <button
        onClick={add}
        disabled={busy || !qty}
        className="rounded-full bg-espresso px-3 py-1.5 text-xs text-cream hover:bg-gold disabled:opacity-40"
      >
        + Add
      </button>
    </div>
  );
}

export default function InventoryTable({
  products,
  onEdit,
  onChanged,
}: {
  products: StockProduct[];
  onEdit: (p: StockProduct) => void;
  onChanged: () => void;
}) {
  async function remove(p: StockProduct) {
    if (!window.confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    await deleteProduct(p.id);
    onChanged();
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-espresso/10 bg-white">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="border-b border-espresso/10 text-xs uppercase tracking-widest text-espresso/50">
          <tr>
            <th className="p-4">Product</th>
            <th className="p-4">Price</th>
            <th className="p-4">In store</th>
            <th className="p-4">Status</th>
            <th className="p-4">Restock</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-espresso/5">
          {products.map((p) => (
            <tr key={p.id}>
              <td className="p-4">
                <p className="font-medium">{p.name}</p>
                <p className="text-xs text-espresso/50">{p.category}</p>
              </td>
              <td className="p-4">{formatPrice(p.price)} / {p.unit}</td>
              <td className="p-4 font-semibold">{p.stock} {p.unit}{p.stock === 1 ? "" : "s"}</td>
              <td className="p-4"><StockBadge status={getStatus(p)} /></td>
              <td className="p-4"><RestockCell product={p} onChanged={onChanged} /></td>
              <td className="p-4 text-right">
                <button onClick={() => onEdit(p)} className="mr-3 text-gold hover:underline">Edit</button>
                <button onClick={() => remove(p)} className="text-red-700 hover:underline">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}