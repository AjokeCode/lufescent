"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/lib/admin/api";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/sales", label: "Sales" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function onLogout() {
    await logout();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="border-b border-espresso/10 bg-cream">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-8">
        <p className="font-serif text-xl font-semibold">
          Lufescent <span className="text-sm font-normal text-gold">Admin</span>
        </p>
        <nav className="flex items-center gap-1 overflow-x-auto" aria-label="Admin">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                pathname === l.href ? "bg-espresso text-cream" : "hover:text-gold"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <button onClick={onLogout} className="ml-2 rounded-full px-4 py-2 text-sm text-espresso/60 hover:text-red-700">
            Log out
          </button>
        </nav>
      </div>
    </header>
  );
}