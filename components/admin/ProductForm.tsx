"use client";

import { FormEvent, useState } from "react";
import { createProduct, updateProduct } from "@/lib/admin/api";
import { categories } from "@/lib/products";
import { StockProduct, UNITS, Unit } from "@/lib/admin/types";
import { ghostBtn, inputCls, labelCls, primaryBtn } from "./fields";

export default function ProductForm({
  product,
  onDone,
  onCancel,
}: {
  product?: StockProduct;
  onDone: () => void;
  onCancel: () => void;
}) {
  const editing = Boolean(product);
  const [name, setName] = useState(product?.name ?? "");
  const [category, setCategory] = useState(product?.category ?? categories[0].name);
  const [unit, setUnit] = useState<Unit>(product?.unit ?? "dozen");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [stock, setStock] = useState("");
  const [threshold, setThreshold] = useState(String(product?.lowStockThreshold ?? 5));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const priceNum = Number(price);
    const thresholdNum = Number(threshold);
    const stockNum = Number(stock);

    if (!name.trim()) return setError("Enter the product name.");
    if (!(priceNum > 0)) return setError("Enter a price above zero.");
    if (thresholdNum < 0) return setError("Low-stock level can't be negative.");
    if (!editing && !(stockNum >= 0)) return setError("Enter the opening stock (0 or more).");

    setSaving(true);
    try {
      if (product) {
        await updateProduct(product.id, {
          name: name.trim(),
          category,
          unit,
          price: priceNum,
          lowStockThreshold: thresholdNum,
        });
      } else {
        await createProduct({
          name: name.trim(),
          category,
          unit,
          price: priceNum,
          stock: stockNum,
          lowStockThreshold: thresholdNum,
        });
      }
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the product.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-espresso/10 bg-white p-6">
      <h2 className="mb-4 font-serif text-xl font-semibold">{editing ? "Edit product" : "Add new product"}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-1">
          <label className={labelCls} htmlFor="p-name">Product name</label>
          <input id="p-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-cat">Category</label>
          <select id="p-cat" className={inputCls} value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="p-unit">Sold per</label>
          <select id="p-unit" className={inputCls} value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
            {UNITS.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="p-price">Price per {unit} (₦)</label>
          <input id="p-price" type="number" min="0" className={inputCls} value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        {!editing && (
          <div>
            <label className={labelCls} htmlFor="p-stock">Opening stock ({unit}s)</label>
            <input id="p-stock" type="number" min="0" className={inputCls} value={stock} onChange={(e) => setStock(e.target.value)} />
          </div>
        )}
        <div>
          <label className={labelCls} htmlFor="p-low">Warn me when stock is at or below</label>
          <input id="p-low" type="number" min="0" className={inputCls} value={threshold} onChange={(e) => setThreshold(e.target.value)} />
        </div>
      </div>

      {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}

      <div className="mt-6 flex gap-3">
        <button type="submit" disabled={saving} className={primaryBtn}>
          {saving ? "Saving..." : editing ? "Save changes" : "Add product"}
        </button>
        <button type="button" onClick={onCancel} className={ghostBtn}>Cancel</button>
      </div>
    </form>
  );
}