"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { categories, products } from "@/lib/products";

export default function ProductGrid() {
  const params = useSearchParams();
  const initial = params.get("category") ?? "All";
  const [active, setActive] = useState(initial);

  const filtered = active === "All" ? products : products.filter((p) => p.category === active);
  const tabs = ["All", ...categories.map((c) => c.name)];

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by category">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={active === t}
            onClick={() => setActive(t)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              active === t
                ? "border-espresso bg-espresso text-cream"
                : "border-espresso/20 hover:border-gold hover:text-gold"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-espresso/60">No products in this category yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </>
  );
}