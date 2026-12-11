export function formatPrice(price?: number | string) {
  if (price === undefined || price === null || price === "") return null;
  if (typeof price === "string") return price;

  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}