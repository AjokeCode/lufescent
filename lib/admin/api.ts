import type { NewProductInput, NewSaleInput, Sale, StockProduct } from "./types";

/**
 * ==========================================================
 *  BACKEND HANDOVER: replace the body of each function below
 *  with a fetch() call to the real API. Keep the signatures.
 *  Right now data is stored in this browser's localStorage,
 *  which is for TESTING ONLY.
 * ==========================================================
 */

const PRODUCTS_KEY = "lufescent_admin_products";
const SALES_KEY = "lufescent_admin_sales";
export const SESSION_COOKIE = "lufescent_admin";

function read<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]") as T[];
  } catch {
    return [];
  }
}

function write<T>(key: string, value: T[]) {
  localStorage.setItem(key, JSON.stringify(value));
}

const uid = () => crypto.randomUUID();

/* ---------- Auth ---------- */

export async function login(email: string, password: string): Promise<void> {
  // REAL: POST /api/admin/login → server sets an HttpOnly session cookie
  if (process.env.NODE_ENV !== "development") {
    throw new Error("Admin login is not connected to the backend yet.");
  }
  if (!email || !password) throw new Error("Enter your email and password.");
  document.cookie = `${SESSION_COOKIE}=dev; path=/; SameSite=Lax`;
}

export async function logout(): Promise<void> {
  // REAL: POST /api/admin/logout → server clears the cookie
  document.cookie = `${SESSION_COOKIE}=; path=/; max-age=0`;
}

/* ---------- Products ---------- */

export async function listProducts(): Promise<StockProduct[]> {
  // REAL: GET /api/admin/products
  return read<StockProduct>(PRODUCTS_KEY);
}

export async function createProduct(input: NewProductInput): Promise<StockProduct> {
  // REAL: POST /api/admin/products
  const product: StockProduct = { ...input, id: uid(), createdAt: new Date().toISOString() };
  write(PRODUCTS_KEY, [product, ...read<StockProduct>(PRODUCTS_KEY)]);
  return product;
}

export async function updateProduct(
  id: string,
  patch: Partial<Omit<StockProduct, "id" | "createdAt" | "stock">>
): Promise<void> {
  // REAL: PATCH /api/admin/products/:id
  const products = read<StockProduct>(PRODUCTS_KEY).map((p) => (p.id === id ? { ...p, ...patch } : p));
  write(PRODUCTS_KEY, products);
}

export async function restockProduct(id: string, quantity: number): Promise<void> {
  // REAL: POST /api/admin/products/:id/restock  { quantity }
  if (quantity <= 0) throw new Error("Enter a quantity above zero.");
  const products = read<StockProduct>(PRODUCTS_KEY).map((p) =>
    p.id === id ? { ...p, stock: p.stock + quantity } : p
  );
  write(PRODUCTS_KEY, products);
}

export async function deleteProduct(id: string): Promise<void> {
  // REAL: DELETE /api/admin/products/:id
  write(PRODUCTS_KEY, read<StockProduct>(PRODUCTS_KEY).filter((p) => p.id !== id));
}

/* ---------- Sales ---------- */

export async function listSales(): Promise<Sale[]> {
  // REAL: GET /api/admin/sales
  return read<Sale>(SALES_KEY);
}

export async function recordSale(input: NewSaleInput): Promise<Sale> {
  // REAL: POST /api/admin/sales
  // The server must check stock and reduce it in ONE database transaction.
  const products = read<StockProduct>(PRODUCTS_KEY);
  const product = products.find((p) => p.id === input.productId);
  if (!product) throw new Error("Product not found.");
  if (input.quantity <= 0) throw new Error("Enter a quantity above zero.");
  if (input.quantity > product.stock) {
    throw new Error(`Only ${product.stock} ${product.unit}(s) left in store.`);
  }

  product.stock -= input.quantity;
  const sale: Sale = {
    id: uid(),
    productId: product.id,
    productName: product.name,
    unit: product.unit,
    quantity: input.quantity,
    unitPrice: input.unitPrice,
    total: input.quantity * input.unitPrice,
    customer: input.customer,
    note: input.note,
    date: input.date,
    createdAt: new Date().toISOString(),
  };

  write(PRODUCTS_KEY, products);
  write(SALES_KEY, [sale, ...read<Sale>(SALES_KEY)]);
  return sale;
}

export async function voidSale(id: string): Promise<void> {
  // REAL: DELETE /api/admin/sales/:id  (server puts the quantity back in stock)
  const sales = read<Sale>(SALES_KEY);
  const sale = sales.find((s) => s.id === id);
  if (!sale) return;
  const products = read<StockProduct>(PRODUCTS_KEY).map((p) =>
    p.id === sale.productId ? { ...p, stock: p.stock + sale.quantity } : p
  );
  write(PRODUCTS_KEY, products);
  write(SALES_KEY, sales.filter((s) => s.id !== id));
}