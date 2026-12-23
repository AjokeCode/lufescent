import { StockStatus } from "@/lib/admin/types";

const styles: Record<StockStatus, string> = {
  in: "bg-emerald-100 text-emerald-800",
  low: "bg-amber-100 text-amber-800",
  out: "bg-red-100 text-red-700",
};
const labels: Record<StockStatus, string> = {
  in: "In stock",
  low: "Running low",
  out: "Out of stock",
};

export default function StockBadge({ status }: { status: StockStatus }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}