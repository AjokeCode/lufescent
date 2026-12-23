"use client";

import { FormEvent, useState } from "react";
import { recordSale } from "@/lib/admin/api";
import { todayKey } from "@/lib/admin/stock";
import { StockProduct } from "@/lib/admin/types";
import { formatPrice } from "@/lib/format";
import { inputCls, labelCls, primaryBtn } from "./fields";

export default function SaleForm({
  products,
  onSaved,
}: {
  products: StockProduct[];
  onSaved: () => void;
}) {
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unitPrice, setUnitPrice] = useState("");
  const [customer, setCustomer] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(todayKey());
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const product = products.find((p) => p.id === productId);
  const total = Number(quantity) * Number(unitPrice);

  function pickProduct(id: string) {
    setProductId(id);
    const p = products.find((x) => x.id === id);
    setUnitPrice(p ? String(p.price) : "");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!product) return setError("Choose a product.");
    if (!(Number(quantity) > 0)) return setError("Enter a quantity above zero.");
    if (!(Number(unitPrice) >= 0)) return setError("Enter the selling price.");

    setSaving(true);
    try {
      await recordSale({
        productId: product.id,
        quantity: Number(quantity),
        unitPrice: Number(unitPrice),
        customer: customer.trim() || undefined,
        note: note.trim() || undefined,
        date,
      });
      setSuccess(`Sale recorded: ${quantity} × ${product.name}.`);
      setQuantity("1");
      setCustomer("");
      setNote("");
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not record the sale.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-espresso/10 bg-white p-6">
      <h2 className="mb-4 font-serif text-xl font-semibold">Record a sale</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <label className={labelCls} htmlFor="s-product">Product</label>
          <select id="s-product" className={inputCls} value={productId} onChange={(e) => pickProduct(e.target.value)}>
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id} disabled={p.stock <= 0}>
                {p.name} {p.stock <= 0 ? "(out of stock)" : `(${p.stock} ${p.unit}s left)`}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="s-qty">Quantity {product && `(${product.unit}s)`}</label>
          <input id="s-qty" type="number" min="1" max={product?.stock} className={inputCls} value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="s-price">Selling price per {product?.unit ?? "unit"} (₦)</label>
          <input id="s-price" type="number" min="0" className={inputCls} value={unitPrice} onChange={(e) => setUnitPrice(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="s-date">Date of sale</label>
          <input id="s-date" type="date" max={todayKey()} className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="s-customer">Customer (optional)</label>
          <input id="s-customer" className={inputCls} value={customer} onChange={(e) => setCustomer(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="s-note">Note (optional)</label>
          <input id="s-note" className={inputCls} value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
      </div>

      {product && total > 0 && (
        <p className="mt-4 text-sm text-espresso/70">
          Total: <span className="font-semibold text-espresso">{formatPrice(total)}</span>
        </p>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
      {success && <p role="status" className="mt-3 text-sm text-emerald-700">{success}</p>}

      <button type="submit" disabled={saving} className={`${primaryBtn} mt-5`}>
        {saving ? "Saving..." : "Record sale"}
      </button>
    </form>
  );
}