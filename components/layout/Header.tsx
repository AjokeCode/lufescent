"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import logo from "@/public/images/04_LufescentMonogram.png";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src={logo} alt="Lufescent logo" width={40} height={40} className="rounded-full" priority />
          <span className="font-serif text-xl font-semibold tracking-wide">Lufescent</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm transition-colors hover:text-gold ${
                pathname === item.href ? "text-gold" : "text-espresso/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Hello Lufescent, I'd like to see your wholesale price list.")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-espresso px-5 py-2 text-sm text-cream transition-colors hover:bg-gold"
          >
            WhatsApp Us
          </a>
        </nav>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-espresso/10 bg-cream px-5 pb-5 md:hidden" aria-label="Mobile">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block border-b border-espresso/5 py-3 text-espresso/80"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}