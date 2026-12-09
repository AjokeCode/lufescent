import Link from "next/link";
import Container from "../ui/Container";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 bg-espresso text-cream/80">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl text-cream">Lufescent</p>
          <p className="mt-3 text-sm">{siteConfig.tagline}.</p>
          <div className="mt-5 flex gap-4 text-sm">
            <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
              Instagram
            </a>
            <a href={siteConfig.socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
              TikTok
            </a>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Explore</p>
          <ul className="space-y-2 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Contact</p>
          <address className="space-y-2 text-sm not-italic">
            <p>{siteConfig.location}</p>
            <p>
              <a href={`tel:${siteConfig.phoneTel}`} className="hover:text-gold">
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
                {siteConfig.email}
              </a>
            </p>
          </address>
        </div>
      </Container>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Lufescent. All rights reserved.
      </div>
    </footer>
  );
}