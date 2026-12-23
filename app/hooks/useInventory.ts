"use client";

import { useCallback, useEffect, useState } from "react";
import { listProducts, listSales } from "@/lib/admin/api";
import type { Sale, StockProduct } from "@/lib/admin/types";

export function useInventory() {
  const [products, setProducts] = useState<StockProduct[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      const [p, s] = await Promise.all([listProducts(), listSales()]);
      setProducts(p);
      setSales(s);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { products, sales, loading, error, reload };
}