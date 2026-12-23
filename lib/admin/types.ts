export const UNITS = ["piece", "dozen", "carton"] as const;
export type Unit = (typeof UNITS)[number];

export type StockProduct = {
  id: string;
  name: string;
  category: string;
  unit: Unit;
  price: number; // price per unit
  stock: number; // quantity left, in `unit`
  lowStockThreshold: number; // at or below this = "running low"
  createdAt: string;
};

export type NewProductInput = Omit<StockProduct, "id" | "createdAt">;

export type Sale = {
  id: string;
  productId: string;
  productName: string;
  unit: Unit;
  quantity: number;
  unitPrice: number;
  total: number;
  customer?: string;
  note?: string;
  date: string; // YYYY-MM-DD, the day of the sale
  createdAt: string;
};

export type NewSaleInput = {
  productId: string;
  quantity: number;
  unitPrice: number;
  customer?: string;
  note?: string;
  date: string;
};

export type StockStatus = "in" | "low" | "out";