export default function StatCard({
  label,
  value,
  hint,
  tone = "default",
}: {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "default" | "warn" | "danger";
}) {
  const color = tone === "danger" ? "text-red-700" : tone === "warn" ? "text-amber-700" : "text-espresso";
  return (
    <div className="rounded-2xl border border-espresso/10 bg-white p-5">
      <p className="text-xs uppercase tracking-widest text-espresso/50">{label}</p>
      <p className={`mt-2 font-serif text-3xl font-semibold ${color}`}>{value}</p>
      {hint && <p className="mt-1 text-xs text-espresso/50">{hint}</p>}
    </div>
  );
}