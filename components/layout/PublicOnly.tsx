"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

// Hides the public header, footer and WhatsApp button inside /admin
export default function PublicOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return <>{children}</>;
}