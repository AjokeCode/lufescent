"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { categories, products } from "@/lib/products";

const PAGE_SIZE = 8;
const tabs = ["All", ...categories.map((c) => c.name)];

function ArrowButton({
  direction,
  disabled,
  onClick,
  className = "",
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "prev" ? "Previous page" : "Next page"}
      className={`grid h-12 w-12 place-items-center rounded-full border border-espresso/20 bg-white shadow-sm transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-espresso/20 disabled:hover:text-inherit ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {direction === "prev" ? <path d="M15 5l-7 7 7 7" /> : <path d="M9 5l7 7-7 7" />}
      </svg>
    </button>
  );
}

export default function ProductGrid() {
  const params = useSearchParams();
  const [category, setCategory] = useState(params.get("category") ?? "All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const topRef = useRef<HTMLDivElement>(null);

  // Search and filter run on ALL products, before pagination
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  function goTo(next: number) {
    setPage(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function changeCategory(next: string) {
    setCategory(next);
    setPage(1);
  }

  function changeQuery(next: string) {
    setQuery(next);
    setPage(1);
  }

  function clearAll() {
    setCategory("All");
    setQuery("");
    setPage(1);
  }

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <div ref={topRef} className="scroll-mt-24">
      {/* Search */}
      <div className="mx-auto mb-6 max-w-md">
        <label htmlFor="product-search" className="sr-only">Search products</label>
        <div className="relative">
          <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso/40" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => changeQuery(e.target.value)}
            placeholder="Search perfumes, oils, sprays..."
            className="w-full rounded-full border border-espresso/20 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-gold"
          />
        </div>
      </div>

      {/* Category filter */}
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter by category">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={category === t}
            onClick={() => changeCategory(t)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              category === t
                ? "border-espresso bg-espresso text-cream"
                : "border-espresso/20 hover:border-gold hover:text-gold"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-espresso/60">No products match your search.</p>
          <button onClick={clearAll} className="mt-4 text-sm text-gold underline underline-offset-4">
            Clear search and filters
          </button>
        </div>
      ) : (
        <>
          <div className="relative md:px-16">
            {/* Back arrow: left side (desktop and tablet) */}
            <ArrowButton
              direction="prev"
              disabled={!hasPrev}
              onClick={() => goTo(currentPage - 1)}
              className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 md:grid"
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {/* Next arrow: right side (desktop and tablet) */}
            <ArrowButton
              direction="next"
              disabled={!hasNext}
              onClick={() => goTo(currentPage + 1)}
              className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 md:grid"
            />
          </div>

          {/* Page info, plus arrows on mobile where there's no room at the sides */}
          <div className="mt-10 flex items-center justify-center gap-5">
            <ArrowButton direction="prev" disabled={!hasPrev} onClick={() => goTo(currentPage - 1)} className="md:hidden" />
            <p className="text-sm text-espresso/60" aria-live="polite">
              Page {currentPage} of {totalPages} · {filtered.length} product{filtered.length === 1 ? "" : "s"}
            </p>
            <ArrowButton direction="next" disabled={!hasNext} onClick={() => goTo(currentPage + 1)} className="md:hidden" />
          </div>
        </>
      )}
    </div>
  );
}