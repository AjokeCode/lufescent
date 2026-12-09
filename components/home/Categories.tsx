import Link from "next/link";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { categories } from "@/lib/products";

export default function Categories() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Collections"
          title="Shop by category"
          text="Everything you need to stock a perfume business, in one place."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={`/shop?category=${encodeURIComponent(c.name)}`}
              className="group rounded-2xl border border-espresso/10 bg-white p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-lg"
            >
              <h3 className="font-serif text-xl font-semibold group-hover:text-gold">{c.name}</h3>
              <p className="mt-2 text-sm text-espresso/60">{c.blurb}</p>
              <span className="mt-4 inline-block text-sm text-gold">Shop now →</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}